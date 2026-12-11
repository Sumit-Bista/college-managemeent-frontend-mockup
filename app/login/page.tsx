"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "@/components/Input";
import { Button } from "@/components/Button";

const routes: Record<string, string> = {
  Admin: "/admin/dashboard",
  Teacher: "/teacher/dashboard",
  Parents: "/parents/dashboard",
  Student: "/student/dashboard",
};

export default function LoginPage() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [role, setRole] = useState("Admin");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [note, setNote] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setNote("");
    const next = routes[role];
    if (!next) {
      setNote("Portal access is not configured for this role.");
      return;
    }
    router.push(next);
  }

  return (
    <div className="grid min-h-screen place-items-center bg-slate-50 px-4 py-12">
      <div className="grid w-full max-w-sm gap-6">
        <div className="grid gap-1">
          <Link href="/" className="text-sm font-semibold text-slate-900">
            Sagarmatha Vidya Sadan
          </Link>
          <div className="flex items-center justify-between gap-2">
            <h1 className="text-xl font-semibold tracking-tight text-slate-900">
              Portal Login
            </h1>
            <span className="rounded border border-amber-300 bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-900">
              Hami360 Beta
            </span>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="grid gap-4 rounded border border-slate-200 bg-white p-6"
        >
          <Input
            id="code"
            label="School Code"
            type="text"
            placeholder="e.g. SVS-2083"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />

          <div className="grid gap-1.5">
            <label htmlFor="role" className="text-sm font-medium text-slate-800">
              Designation
            </label>
            <select
              id="role"
              value={role}
              onChange={(e) => {
                setRole(e.target.value);
                setNote("");
              }}
              className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              <option value="Admin">Admin</option>
              <option value="Teacher">Teacher</option>
              <option value="Parents">Parents</option>
              <option value="Student">Student</option>
            </select>
          </div>

          <Input
            id="email"
            label="Email"
            type="email"
            placeholder="admin@sagarmathavidya.edu.np"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            id="pass"
            label="Password"
            type="password"
            placeholder="Enter password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            required
          />

          {note && (
            <p className="rounded border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {note}
            </p>
          )}

          <Button type="submit" className="mt-1 w-full">
            Continue
          </Button>
        </form>
      </div>
    </div>
  );
}
