import { useState } from "react";
import Section from "./Section.jsx";
import { profile } from "../data.js";

const field = "rounded-md border border-line bg-surface px-3.5 py-2.5 text-[15px] font-normal focus:border-accent focus:outline-none";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      e.currentTarget.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <Section id="contact" title="Contact">
      <p className="text-muted">
        I'm open to internships, collaborations and interesting projects. Email me at{" "}
        <a className="border-b border-current text-accent" href={`mailto:${profile.email}`}>{profile.email}</a> or use the form below.
      </p>
      <form onSubmit={submit} className="mt-7 grid gap-4">
        <label className="grid gap-1.5 text-sm font-semibold">Name<input name="name" required maxLength={100} autoComplete="name" className={field} /></label>
        <label className="grid gap-1.5 text-sm font-semibold">Email<input name="email" type="email" required maxLength={150} autoComplete="email" className={field} /></label>
        <label className="grid gap-1.5 text-sm font-semibold">Message<textarea name="message" rows={4} required maxLength={2000} className={`${field} resize-y`} /></label>
        <div>
          <button type="submit" disabled={status === "sending"} className="cursor-pointer rounded-md bg-accent px-5 py-2.5 text-[15px] font-bold text-bg hover:opacity-90 disabled:opacity-60">
            {status === "sending" ? "Sending..." : "Send message"}
          </button>
        </div>
        <p role="status" className="text-sm text-muted">
          {status === "sent" && "Thanks, your message was sent. I'll reply soon."}
          {status === "error" && (<>Couldn't send the message. Please email me directly at <a className="text-accent underline" href={`mailto:${profile.email}`}>{profile.email}</a>.</>)}
        </p>
      </form>
    </Section>
  );
}
