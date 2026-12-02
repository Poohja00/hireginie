"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

// One form, three paths. name, email, company, phone and looking_for have their own columns in
// contact_messages; every other answer is written into "message" so it reads easily in Supabase.
// CVs go to the private "cvs" storage bucket. Database setup: supabase-setup.sql.

type Field = { name: string; label: string; type?: "email" | "tel" | "area" | "select"; need?: boolean; options?: string[] };

const NAME: Field = { name: "name", label: "Your name", need: true };
const PHONE: Field = { name: "phone", label: "Phone", type: "tel", need: true };
const EMAIL: Field = { name: "email", label: "Email", type: "email", need: true };

const PATHS = {
  hire: {
    tab: "I want to hire",
    hint: "Tell us about the role. It takes about a minute.",
    button: "Send my requirement",
    done: "Thank you. We have your requirement, and our team will contact you.",
    cv: false,
    fields: [
      NAME,
      { ...EMAIL, label: "Work email" },
      { name: "company", label: "Company", need: true },
      PHONE,
      { name: "looking_for", label: "Roles you need", need: true },
      { name: "people", label: "How many people", type: "select", options: ["1", "2 to 9", "10 or more"] },
      { name: "city", label: "City or remote" },
      { name: "when", label: "How soon", type: "select", options: ["Immediately", "Within a month", "In 1 to 3 months", "Just exploring"] },
      { name: "note", label: "Anything else?", type: "area" },
    ] as Field[],
  },
  job: {
    tab: "I want a job",
    hint: "Share your profile. We read every one that fits our openings.",
    button: "Share my profile",
    done: "We have received your CV. If your profile matches a role, someone from our team will contact you personally.",
    cv: true,
    fields: [
      NAME,
      EMAIL,
      PHONE,
      { name: "looking_for", label: "Role you want", need: true },
      { name: "current", label: "Current role" },
      { name: "experience", label: "Years of experience" },
      { name: "city", label: "Preferred city" },
      { name: "notice", label: "Notice period" },
      { name: "linkedin", label: "LinkedIn link" },
    ] as Field[],
  },
  join: {
    tab: "I want to join Hireginie",
    hint: "Want to work with us? Tell us a little about you.",
    button: "Apply to Hireginie",
    done: "We have received your application. If there is a fit, someone from our team will contact you personally.",
    cv: true,
    fields: [
      NAME,
      EMAIL,
      PHONE,
      { name: "looking_for", label: "Role you want here", need: true },
      { name: "current", label: "Current role" },
      { name: "experience", label: "Years of experience" },
      { name: "city", label: "Preferred city" },
      { name: "linkedin", label: "LinkedIn link" },
      { name: "why", label: "Why Hireginie?", type: "area" },
    ] as Field[],
  },
};

type Path = keyof typeof PATHS;
const COLUMNS = ["name", "email", "company", "phone", "looking_for"];
const MAX_CV = 5 * 1024 * 1024;
const field =
  "w-full px-4 py-3.5 bg-soft rounded-lg text-[14px] outline-none transition-all placeholder:text-warm-grey/70 focus:ring-2 focus:ring-accent/40";

export default function EnquiryForm() {
  const [path, setPath] = useState<Path>("hire");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const p = PATHS[path];
  const [role, setRole] = useState("");

  // /contact?for=job (or hire, join) opens that form, &role= fills in the role
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const want = query.get("for");
    const timer = setTimeout(() => {
      if (want && want in PATHS) setPath(want as Path);
      setRole((query.get("role") ?? "").slice(0, 200));
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const text = (k: string) => String(data.get(k) ?? "").trim();
    const fail = (msg: string) => { setError(msg); setStatus("idle"); };
    const generic = "Your details could not be sent. Please email contactus@hireginie.com.";
    setError("");

    // "website" is a hidden trap field: only bots fill it, so their message is dropped
    if (text("website")) { form.reset(); return setStatus("sent"); }

    const cv = data.get("cv") as File | null;
    if (p.cv) {
      if (!cv?.size) return fail("Please attach your CV.");
      if (!/\.(pdf|docx?)$/i.test(cv.name)) return fail("Please attach a PDF or Word file.");
      if (cv.size > MAX_CV) return fail("Your CV must be 5 MB or smaller.");
    }
    if (!supabase) return fail(generic);
    setStatus("sending");

    let cv_path: string | null = null;
    if (p.cv && cv) {
      cv_path = `${path}/${crypto.randomUUID()}${cv.name.slice(cv.name.lastIndexOf(".")).toLowerCase()}`;
      const up = await supabase.storage.from("cvs").upload(cv_path, cv);
      if (up.error) return fail(generic);
    }

    const extra = p.fields.filter((f) => !COLUMNS.includes(f.name) && text(f.name)).map((f) => `${f.label}: ${text(f.name)}`);
    const row = {
      enquiry_type: path,
      cv_path,
      ...Object.fromEntries(COLUMNS.map((c) => [c, text(c) || null])),
      message: [`Type: ${p.tab}`, ...extra].join("\n"),
    };
    const { error: saveError } = await supabase.from("contact_messages").insert(row);
    if (saveError) return fail(generic); // what they typed stays on screen
    form.reset();
    setStatus("sent");
  }

  return (
    <form onSubmit={submit} className="bg-white rounded-lg p-6 lg:p-7 shadow-[0_20px_60px_rgba(20,19,26,0.08)]">
      <h2 className="text-[26px] font-medium text-dark mb-4">What brings you here?</h2>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose what you need">
        {(Object.keys(PATHS) as Path[]).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={path === k}
            onClick={() => { setPath(k); setStatus("idle"); setError(""); }}
            className={`rounded-full border-[1.5px] border-accent px-4 py-2 text-[13px] font-bold transition-colors ${path === k ? "bg-accent text-white" : "text-accent hover:bg-soft"}`}
          >
            {PATHS[k].tab}
          </button>
        ))}
      </div>

      {status === "sent" ? (
        <p role="status" className="mt-6 rounded-lg bg-soft p-5 text-[15px] leading-relaxed text-dark">{p.done}</p>
      ) : (
        // keyed by path so each one starts with empty fields
        <div key={path + role}>
          <p className="mt-4 mb-3 text-[14px] text-warm-grey">{p.hint}</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {p.fields.map((f) =>
              f.type === "area" ? (
                <textarea key={f.name} name={f.name} rows={3} maxLength={2000} placeholder={f.label} aria-label={f.label} className={`${field} sm:col-span-2 resize-none`} />
              ) : f.type === "select" ? (
                <select key={f.name} name={f.name} aria-label={f.label} defaultValue="" className={field}>
                  <option value="">{f.label}</option>
                  {f.options!.map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : (
                <input key={f.name} name={f.name} defaultValue={f.name === "looking_for" ? role : undefined} type={f.type ?? "text"} required={f.need} maxLength={f.type === "tel" ? 40 : 200} placeholder={f.label} aria-label={f.label} className={field} />
              ),
            )}
          </div>

          {p.cv && (
            <label className="mt-3 block rounded-lg bg-soft px-4 py-3 text-[13px] text-warm-grey">
              Upload your CV (PDF or Word, up to 5 MB)
              <input name="cv" type="file" required accept=".pdf,.doc,.docx" className="mt-2 block w-full text-[13px] text-dark file:mr-3 file:rounded-full file:border-0 file:bg-accent file:px-4 file:py-1.5 file:font-bold file:text-white" />
            </label>
          )}
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

          <label className="flex items-start gap-2.5 mt-4 text-[13px] text-warm-grey cursor-pointer">
            <input type="checkbox" required className="mt-0.5 w-4 h-4 accent-accent rounded" />
            I agree that Hireginie may store these details to respond to me.
          </label>

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full mt-4 bg-accent text-white font-bold text-[14px] px-7 py-3 rounded-lg shadow-[0_10px_25px_rgba(185,55,67,0.3)] hover:-translate-y-0.5 transition-all disabled:opacity-60"
          >
            {status === "sending" ? "Sending..." : p.button}
          </button>
        </div>
      )}
      {error && <p role="alert" className="mt-3 text-[13px] text-accent">{error}</p>}
    </form>
  );
}
