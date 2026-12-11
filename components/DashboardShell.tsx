"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "./Icons";
import { DateBanner } from "./DateBanner";
import { PortalProvider, usePrefs } from "./PortalPrefs";
import { schools } from "@/lib/mockData";

export type NavItem = {
  label: string;
  labelNe?: string;
  href: string;
  icon: IconName;
};

type ShellProps = {
  role: string;
  roleNe?: string;
  nav: NavItem[];
  children: ReactNode;
};

function ShellInner({ role, roleNe, nav, children }: ShellProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [schoolName, setSchoolName] = useState<{ en: string; ne: string }>({
    en: schools[0]?.school_name || "Sagarmatha Vidya Sadan",
    ne: schools[0]?.school_name_nepali || "सगरमाथा विद्या सदन",
  });
  const { cal, setCal, lang, setLang, t } = usePrefs();

  useEffect(() => {
    function onUpdate(e: Event) {
      const detail = (e as CustomEvent<{ en?: string; ne?: string }>).detail;
      if (detail?.en) {
        setSchoolName({ en: detail.en, ne: detail.ne || detail.en });
      }
    }

    window.addEventListener("school-updated", onUpdate);
    return () => window.removeEventListener("school-updated", onUpdate);
  }, []);
  const current = nav.find((item) => item.href === pathname);
  const title = current ? t(current.label, current.labelNe ?? current.label) : t("Overview", "मुख्य पृष्ठ");

  return (
    <div className="min-h-screen bg-white md:pl-60">
      {open && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/20 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 grid w-60 grid-rows-[auto_1fr] border-r border-slate-200 bg-slate-50 transition-transform duration-200 md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="grid h-14 grid-cols-[1fr_auto] items-center border-b border-slate-200 px-5">
          <Link href="/" className="text-sm font-semibold tracking-tight text-slate-900">
            {t(schoolName.en, schoolName.ne)}
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded p-1 text-slate-500 hover:bg-slate-200/60 hover:text-slate-900 md:hidden"
          >
            <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 4l8 8M12 4l-8 8" />
            </svg>
          </button>
        </div>

        <nav className="grid content-start gap-1 overflow-y-auto p-3">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`grid grid-cols-[auto_1fr] items-center gap-2.5 rounded px-3 py-2 text-sm ${
                  active
                    ? "border border-slate-200 bg-white font-medium text-slate-900"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon name={item.icon} />
                <span>{t(item.label, item.labelNe ?? item.label)}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="grid min-h-screen min-w-0 grid-rows-[auto_auto_1fr]">
        <DateBanner />
        <header className="flex min-h-14 flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-2 sm:px-6">
          <div className="flex min-w-[140px] flex-1 items-center gap-2.5">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="shrink-0 rounded border border-slate-200 p-1.5 text-slate-700 hover:bg-slate-50 md:hidden"
            >
              <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2.5 4h11M2.5 8h11M2.5 12h11" />
              </svg>
            </button>

            <h1 className="truncate text-sm font-semibold text-slate-900">{title}</h1>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <div className="grid grid-flow-col overflow-hidden rounded border border-slate-200 text-xs">
              <button
                type="button"
                onClick={() => setCal("BS")}
                className={`px-2 py-1 font-medium ${cal === "BS" ? "bg-slate-900 text-white" : "bg-white text-slate-600"}`}
              >
                BS
              </button>
              <button
                type="button"
                onClick={() => setCal("AD")}
                className={`px-2 py-1 font-medium ${cal === "AD" ? "bg-slate-900 text-white" : "bg-white text-slate-600"}`}
              >
                AD
              </button>
            </div>

            <div className="grid grid-flow-col overflow-hidden rounded border border-slate-200 text-xs">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2 py-1 font-medium ${lang === "en" ? "bg-slate-900 text-white" : "bg-white text-slate-600"}`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("ne")}
                className={`px-2 py-1 font-medium ${lang === "ne" ? "bg-slate-900 text-white" : "bg-white text-slate-600"}`}
              >
                नेपाली
              </button>
            </div>

            <span className="hidden rounded bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 sm:inline-block">
              {t(role, roleNe ?? role)}
            </span>
            <Link
              href="/login"
              className="rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
            >
              {t("Logout", "लगआउट")}
            </Link>
          </div>
        </header>

        <main className="min-w-0 overflow-y-auto bg-white p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

export function DashboardShell(props: ShellProps) {
  return (
    <PortalProvider>
      <ShellInner {...props} />
    </PortalProvider>
  );
}
