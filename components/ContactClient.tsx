"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight, Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { SITE_CONFIG } from "@/data/schemes";

export function ContactClient() {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    toast({
      title: "Opening your email app",
      description: `Press Send in your email app to deliver the message to ${SITE_CONFIG.email}.`,
    });
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-8">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-sm text-gray-500"
      >
        <Link href="/" className="hover:text-gov-primary">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="font-medium text-gov-primary">Contact Us</span>
      </nav>

      <header className="space-y-2">
        <h1 className="font-heading text-[28px] md:text-[36px] font-bold text-black">
          Contact Us
        </h1>
        <p className="text-base text-gov-text">
          Have a question about Honhaar Scholarship 2026 or E-Bike Phase 3?
          Send us a message below. (Note: For official application issues,
          please contact the official government helpline{" "}
          {SITE_CONFIG.helplineReference}.)
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
        <div className="md:col-span-7">
          <Card>
            <CardHeader>
              <CardTitle>Send a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1 block text-sm font-semibold text-black"
                  >
                    Full Name
                  </label>
                  <Input
                    id="contact-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Muhammad Ali"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1 block text-sm font-semibold text-black"
                  >
                    Email Address
                  </label>
                  <Input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@example.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1 block text-sm font-semibold text-black"
                  >
                    Subject
                  </label>
                  <Input
                    id="contact-subject"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Honhaar Scholarship / E-Bike Question"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1 block text-sm font-semibold text-black"
                  >
                    Message (Do not share CNIC or passwords)
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your question here..."
                    className="w-full rounded-md border border-gov-border bg-white px-3.5 py-2 text-base text-black placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gov-primary"
                  />
                </div>
                <Button type="submit" className="w-full" size="lg">
                  <Send className="h-4 w-4" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-5 space-y-4">
          <Card>
            <CardContent className="p-6 space-y-4 text-sm text-gov-text">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-gov-primary shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-heading font-bold text-black">Location</h2>
                  <p>Sargodha, Punjab, Pakistan</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-gov-primary shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-heading font-bold text-black">Email</h2>
                  <p>{SITE_CONFIG.email}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
