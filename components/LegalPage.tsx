import Link from "next/link";
import { site } from "@/lib/site";

export function Todo({ children }: { children: React.ReactNode }) {
  return <span className="todo">{children}</span>;
}

export function ContactEmail() {
  return site.contactEmail ? (
    <a href={`mailto:${site.contactEmail}`} dir="ltr">
      {site.contactEmail}
    </a>
  ) : (
    <Todo>[כתובת מייל ליצירת קשר]</Todo>
  );
}

export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="legal" lang="he" dir="rtl">
      <Link className="back" href="/">
        → חזרה לדף הבית
      </Link>
      <h1>{title}</h1>
      <p className="upd">עודכן לאחרונה: {site.updated}</p>
      {children}
    </main>
  );
}
