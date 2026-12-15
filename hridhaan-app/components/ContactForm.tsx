"use client";

import { useState } from "react";

// Create a free form at https://formspree.io and paste its ID here (e.g. "xqkrjyzw")
const FORMSPREE_ID = "YOUR_FORM_ID";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="form-success">
        <h3>Thank you &mdash; we received your message.</h3>
        <p>We aim to respond within one week.</p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Name
          <input type="text" name="name" required autoComplete="name" />
        </label>
        <label>
          Work email
          <input type="email" name="email" required autoComplete="email" />
        </label>
      </div>
      <label>
        Organisation
        <input type="text" name="organisation" autoComplete="organization" />
      </label>
      <label>
        Which workflow would you like to accelerate?
        <textarea
          name="message"
          rows={5}
          required
          placeholder="A short description of the workflow, the documents involved and what you would like to improve. Please do not include confidential data."
        />
      </label>
      <button type="submit" className="btn lg" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "error" && (
        <p className="form-error">
          Something went wrong. Please email{" "}
          <a href="mailto:pooja@hridhaan.ai">pooja@hridhaan.ai</a> instead.
        </p>
      )}
    </form>
  );
}
