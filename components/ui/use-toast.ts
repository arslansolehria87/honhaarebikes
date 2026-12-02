"use client";

import * as React from "react";

export interface ToastItem {
  id: string;
  title?: string;
  description?: string;
}

const listeners: Array<(toasts: ToastItem[]) => void> = [];
let memoryState: ToastItem[] = [];

function dispatch(next: ToastItem[]) {
  memoryState = next;
  listeners.forEach((listener) => listener(memoryState));
}

export function toast({
  title,
  description,
}: {
  title?: string;
  description?: string;
}) {
  const id = Math.random().toString(36).slice(2, 9);
  dispatch([...memoryState, { id, title, description }]);
  setTimeout(() => {
    dispatch(memoryState.filter((t) => t.id !== id));
  }, 4500);
}

export function useToast() {
  const [toasts, setToasts] = React.useState<ToastItem[]>(memoryState);

  React.useEffect(() => {
    listeners.push(setToasts);
    return () => {
      const idx = listeners.indexOf(setToasts);
      if (idx > -1) listeners.splice(idx, 1);
    };
  }, []);

  return {
    toasts,
    toast,
    dismiss: (id: string) => dispatch(memoryState.filter((t) => t.id !== id)),
  };
}
