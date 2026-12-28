import type { Env } from "./env";

/** The PDFs an application can carry: the form field, its size cap, and what the file is called. */
const KINDS = [
  { field: "resume", cap: 3 * 1024 * 1024, label: "Resume", object: "resume.pdf" },
  { field: "coverLetter", cap: 1024 * 1024, label: "Cover-Letter", object: "cover-letter.pdf" },
] as const;

export type ApplicationFile = { field: (typeof KINDS)[number]["field"]; key: string; filename: string; bytes: ArrayBuffer };

/** "Ada-Lovelace-Resume.pdf": plain letters only, so every mail reader and parser can open it. */
function filename(person: string, label: string) {
  const name = person.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
  return `${name || "Candidate"}-${label}.pdf`;
}

/** The PDFs in a form, or null when one of them is not a PDF or is too large. */
export async function readFiles(form: FormData, id: string, person: string): Promise<ApplicationFile[] | null> {
  const files: ApplicationFile[] = [];
  for (const { field, cap, label, object } of KINDS) {
    const value = form.get(field) as unknown;
    if (!(value instanceof File) || (!value.size && !value.name)) continue;
    if (value.size > cap) return null;
    const bytes = await value.arrayBuffer();
    // some programs write a few bytes before the header, and PDF readers allow it
    if (!new TextDecoder("latin1").decode(bytes.slice(0, 1024)).includes("%PDF-")) return null;
    files.push({ field, key: `applications/${id}/${object}`, filename: filename(person, label), bytes });
  }
  return files;
}

export async function storeFiles(env: Env, files: ApplicationFile[]) {
  await Promise.all(files.map((file) => env.APPLICATIONS.put(file.key, file.bytes, {
    httpMetadata: { contentType: "application/pdf", contentDisposition: `attachment; filename="${file.filename}"` },
  })));
}

export async function removeFiles(env: Env, files: ApplicationFile[]) {
  if (files.length) await env.APPLICATIONS.delete(files.map((file) => file.key));
}
