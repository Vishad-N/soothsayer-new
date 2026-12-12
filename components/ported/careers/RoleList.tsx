"use client";

import Link from "next/link";
import { EMAIL } from "@/lib/data";
import { useRoleFilter } from "./RoleFilter";

const VIEW = "inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-[6px] border border-line bg-white px-5 text-[15px] font-medium text-ink transition-colors hover:border-brand hover:text-brand";

export function RoleList() {
  const { roles, group, matching } = useRoleFilter();
  const where = group === "all" ? "" : ` in ${group}`;
  return (
    <>
      <ul className="roles">
        {roles.map((r) => (
          <li key={r.slug} data-g={r.group} hidden={!matching.includes(r)}>
            <div><h3>{r.title}</h3><span>{r.city}</span><span>{r.experience}</span></div>
            <Link className={VIEW} href={`/careers/${r.slug}`} prefetch={false} aria-label={`View and apply: ${r.title}, ${r.city}`}>View and apply</Link>
          </li>
        ))}
      </ul>
      <p className="none" hidden={matching.length > 0}>
        There are no openings{where} right now. Choose another location, or <a href={`mailto:${EMAIL}?subject=Future%20openings`}>send us your resume</a> for later.
      </p>
    </>
  );
}
