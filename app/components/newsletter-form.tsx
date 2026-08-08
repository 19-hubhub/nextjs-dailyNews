"use client";

import { useState } from "react";

type Status = "idle" | "submitting" | "submitted" | "error";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus("error");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value }),
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      setEmail("");
      setStatus("submitted");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-10 w-full max-w-md">
      <div className="flex items-center rounded-full border border-zinc-200 bg-white p-1.5 pl-5 transition-colors focus-within:border-zinc-400">
        <input
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setStatus("idle");
          }}
          placeholder="Enter your email"
          aria-label="Email address"
          className="min-w-0 flex-1 bg-transparent text-sm text-zinc-900 outline-none placeholder:text-zinc-400"
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="rounded-full bg-zinc-900 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Subscribing..." : "Subscribe"}
        </button>
      </div>
      {status === "submitting" ? (
        <p className="mt-3 text-sm text-zinc-500">Sending...</p>
      ) : null}
      {status === "submitted" ? (
        <p className="mt-3 text-sm text-zinc-600">
          Thanks! You&apos;re on the list. Your first briefing is on its way.
        </p>
      ) : null}
      {status === "error" ? (
        <p className="mt-3 text-sm text-red-500">
          Please enter a valid email address.
        </p>
      ) : null}
    </form>
  );
}
