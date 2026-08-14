import { useState } from "react";
import { profile } from "../data/portfolioData";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const initialForm = { name: "", email: "", subject: "", message: "" };

function validate(form) {
  const errors = {};

  if (!form.name.trim()) {
    errors.name = "Please enter your name.";
  } else if (form.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  if (!form.email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!form.subject.trim()) {
    errors.subject = "Please add a subject.";
  }

  if (!form.message.trim()) {
    errors.message = "Please write a message.";
  } else if (form.message.trim().length < 10) {
    errors.message = "Message should be at least 10 characters.";
  }

  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [serverMessage, setServerMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (touched[name]) {
      setErrors(validate({ ...form, [name]: value }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validate(form));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    setTouched({ name: true, email: true, subject: true, message: true });

    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");
    setServerMessage("");

    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data?.message || "Something went wrong. Please try again.");
      }

      setStatus("success");
      setForm(initialForm);
      setTouched({});
    } catch (err) {
      setStatus("error");
      const isNetworkError = err instanceof TypeError; // fetch throws TypeError on network failure
      setServerMessage(
        isNetworkError
          ? "Couldn't reach the server. Please check your connection and try again."
          : err.message || "Something went wrong. Please try again."
      );
    }
  };

  const fieldClasses = (field) =>
    `w-full rounded-md border bg-[var(--color-surface)] px-4 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-dim)] focus:outline-none focus:ring-2 ${
      errors[field] && touched[field]
        ? "border-red-500/60 focus:border-red-500/60 focus:ring-red-500/20"
        : "border-[var(--color-border)] focus:border-[var(--color-accent)] focus:ring-[var(--color-accent)]/25"
    }`;

  return (
    <section id="contact" className="bg-[var(--color-bg-alt)] py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--color-accent)]">
            <span className="text-[var(--color-ink-dim)]">// </span>contact
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--color-ink)] sm:text-4xl">
            Let's build something together
          </h2>
          <p className="mt-3 text-base text-[var(--color-ink-soft)] sm:text-lg">
            Have an opportunity, a project, or just want to say hi? Send a message below or reach
            me directly.
          </p>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-5">
          <div className="md:col-span-2">
            <ul className="space-y-4 font-mono text-sm">
              <li>
                <p className="font-semibold text-[var(--color-ink)]">email</p>
                <a href={`mailto:${profile.email}`} className="text-[var(--color-accent)] hover:underline">
                  {profile.email}
                </a>
              </li>
              <li>
                <p className="font-semibold text-[var(--color-ink)]">phone</p>
                <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="text-[var(--color-accent)] hover:underline">
                  {profile.phone}
                </a>
              </li>
              <li>
                <p className="font-semibold text-[var(--color-ink)]">linkedin</p>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-[var(--color-accent)] hover:underline">
                  linkedin.com/in/prateek-bansal
                </a>
              </li>
              <li>
                <p className="font-semibold text-[var(--color-ink)]">location</p>
                <p className="text-[var(--color-ink-soft)]">{profile.location}</p>
              </li>
            </ul>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4 md:col-span-3">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1 block font-mono text-sm font-medium text-[var(--color-ink-soft)]">
                  name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={fieldClasses("name")}
                  placeholder="Your name"
                />
                {errors.name && touched.name && (
                  <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="mb-1 block font-mono text-sm font-medium text-[var(--color-ink-soft)]">
                  email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={fieldClasses("email")}
                  placeholder="you@example.com"
                />
                {errors.email && touched.email && (
                  <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="mb-1 block font-mono text-sm font-medium text-[var(--color-ink-soft)]">
                subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                onBlur={handleBlur}
                className={fieldClasses("subject")}
                placeholder="What's this about?"
              />
              {errors.subject && touched.subject && (
                <p className="mt-1 text-xs text-red-400">{errors.subject}</p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="mb-1 block font-mono text-sm font-medium text-[var(--color-ink-soft)]">
                message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                onBlur={handleBlur}
                className={fieldClasses("message")}
                placeholder="Tell me a bit about what you need..."
              />
              {errors.message && touched.message && (
                <p className="mt-1 text-xs text-red-400">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full rounded-md bg-[var(--color-accent)] px-6 py-3 font-mono text-sm font-semibold text-[#06141c] transition-all hover:bg-[var(--color-accent-dark)] hover:shadow-[0_0_24px_2px_rgba(45,212,238,0.3)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {status === "submitting" ? "sending..." : "send message →"}
            </button>

            {status === "success" && (
              <p className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-400">
                Thanks! Your message has been sent — I'll get back to you soon.
              </p>
            )}
            {status === "error" && (
              <p className="rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-400">
                {serverMessage}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
