"use client";

import { useState } from "react";
import { usePrefs } from "@/components/PortalPrefs";

const initial = [
  { id: "INV-4092", title: "Mangsir Tuition + Bus Fee", bs: "2083-08-25", ad: "Dec 11", amount: 8500, status: "Pending", method: "—" },
  { id: "INV-3980", title: "Science Lab Fee", bs: "2083-07-28", ad: "Nov 14", amount: 1500, status: "Paid", method: "eSewa" },
  { id: "INV-3812", title: "Kartik Tuition + Bus Fee", bs: "2083-07-10", ad: "Oct 27", amount: 8500, status: "Paid", method: "Khalti" },
];

const breakdown = [
  { item: "Monthly Tuition (Grade 11 Science)", amount: "Rs. 6,500" },
  { item: "School Bus (Route 4 — Lalitpur)", amount: "Rs. 2,500" },
  { item: "Merit Scholarship Discount", amount: "- Rs. 500" },
  { item: "Net Monthly Bill", amount: "Rs. 8,500" },
];

export default function ParentsFeesPage() {
  const { d, t } = usePrefs();
  const [invoices, setInvoices] = useState(initial);
  const [method, setMethod] = useState("eSewa");
  const [receipt, setReceipt] = useState<string | null>(null);

  const pending = invoices.filter((i) => i.status === "Pending").reduce((sum, i) => sum + i.amount, 0);

  function pay(id: string) {
    setInvoices((prev) => prev.map((inv) => (inv.id === id ? { ...inv, status: "Paid", method } : inv)));
    setReceipt(id);
  }

  return (
    <div className="grid max-w-6xl gap-6">
      <div className="grid grid-cols-1 divide-y divide-slate-200 rounded border border-slate-200 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="grid gap-1 p-4">
          <span className="text-xs text-slate-500">{t("Total Paid (2083)", "तिरेको रकम")}</span>
          <span className="text-xl font-semibold text-slate-900">Rs. {18500 - pending}</span>
        </div>
        <div className="grid gap-1 p-4">
          <span className="text-xs text-slate-500">{t("Pending Balance", "बाँकी रकम")}</span>
          <span className="text-xl font-semibold text-slate-900">Rs. {pending}</span>
        </div>
        <div className="grid gap-1 p-4">
          <span className="text-xs text-slate-500">{t("Payment Gateway", "भुक्तानी माध्यम")}</span>
          <select value={method} onChange={(e) => setMethod(e.target.value)} className="mt-0.5 rounded border border-slate-300 bg-white px-2.5 py-1 text-sm text-slate-900">
            <option>eSewa</option>
            <option>Khalti</option>
            <option>Mobile Banking (Fonepay)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="min-w-0 rounded border border-slate-200 bg-white lg:col-span-4">
          <div className="border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-900">{t("Mangsir Bill Breakdown", "मासिक बिल विवरण")}</h2>
          </div>
          <div className="divide-y divide-slate-200 text-sm">
            {breakdown.map((b) => (
              <div key={b.item} className="grid grid-cols-[1fr_auto] gap-3 px-5 py-3">
                <span className="text-slate-600">{b.item}</span>
                <span className="font-medium text-slate-900">{b.amount}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="min-w-0 rounded border border-slate-200 bg-white lg:col-span-8">
          <div className="border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-900">{t("Fee Invoices & Online Payment", "बिल र अनलाइन भुक्तानी")}</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
                <tr>
                  <th className="px-5 py-2.5 font-medium">{t("Invoice")}</th>
                  <th className="px-5 py-2.5 font-medium">{t("Description")}</th>
                  <th className="px-5 py-2.5 font-medium">{t("Due Date")}</th>
                  <th className="px-5 py-2.5 font-medium">{t("Amount")}</th>
                  <th className="px-5 py-2.5 font-medium">{t("Status")}</th>
                  <th className="px-5 py-2.5 font-medium text-right">{t("Action")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {invoices.map((row) => (
                  <tr key={row.id}>
                    <td className="px-5 py-3 font-mono text-xs text-slate-500">{row.id}</td>
                    <td className="px-5 py-3 font-medium text-slate-900">{row.title}</td>
                    <td className="px-5 py-3 text-slate-600">{d(row.bs, row.ad)}</td>
                    <td className="px-5 py-3 font-medium text-slate-900">Rs. {row.amount}</td>
                    <td className="px-5 py-3">
                      <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${row.status === "Paid" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                        {t(row.status)}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right">
                      {row.status === "Pending" ? (
                        <button type="button" onClick={() => pay(row.id)} className="rounded bg-blue-700 px-3 py-1 text-xs font-medium text-white hover:bg-blue-800">
                          {t("Pay", "तिर्नुहोस्")} ({method.split(" ")[0]})
                        </button>
                      ) : (
                        <button type="button" onClick={() => setReceipt(row.id)} className="text-xs font-medium text-blue-700 hover:underline">
                          {t("Receipt")}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {receipt && (
        <section className="rounded border border-slate-200 bg-slate-50 p-5 text-sm">
          <div className="grid grid-cols-[1fr_auto] items-center">
            <span className="font-semibold text-slate-900">Payment Receipt — {receipt}</span>
            <button type="button" onClick={() => setReceipt(null)} className="text-xs text-slate-600 hover:underline">
              Close
            </button>
          </div>
          <p className="mt-1 text-xs text-slate-600">
            Sagarmatha Vidya Sadan · Student: Aarav Sharma (Grade 11 - A) · Paid via {invoices.find((i) => i.id === receipt)?.method} · Date: {d("2083-08-17", "Dec 03, 2026")}
          </p>
        </section>
      )}
    </div>
  );
}
