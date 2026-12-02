import Link from "next/link";
import { Home, SearchCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center space-y-6">
      <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-gov-primary/10 text-gov-primary font-heading text-2xl font-bold">
        404
      </div>
      <h1 className="font-heading text-3xl font-bold text-black">
        Page Not Found
      </h1>
      <p className="text-base text-gray-600">
        Maaf kijiye, aap jis page ko talash kar rahe hain wo move ho chuka hai
        ya mojood nahi hai. Neeche diye gaye official guides par jayein:
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Button asChild>
          <Link href="/">
            <Home className="h-4 w-4" />
            Back to Home
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/all-schemes">
            <SearchCheck className="h-4 w-4" />
            Browse All Schemes
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
