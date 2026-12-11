"use client";

import { useState } from "react";
import { usePrefs } from "@/components/PortalPrefs";

const ledger = [
  { receipt: "INV-4091", name: "Aarav Sharma", month: "Mangsir", billed: 8500, discount: 0, paid: 8500, gateway: "eSewa", bs: "2083-08-17", ad: "Dec 03", status: "Paid" },
  { receipt: "INV-4092", name: "Maya Patel", month: "Mangsir", billed: 8500, discount: 2125, paid: 3000, gateway: "Khalti", bs: "2083-08-15", ad: "Dec 01", status: "Pending" },
  { receipt: "INV-4093", name: "Nora Chen", month: "Mangsir", billed: 8500, discount: 1000, paid: 7500, gateway: "ConnectIPS", bs: "2083-08-14", ad: "Nov 30", status: "Paid" },
  { receipt: "INV-4094", name: "Rohan Verma", month: "Kartik", billed: 8500, discount: 0, paid: 0, gateway: "—", bs: "2083-07-25", ad: "Nov 11", status: "Overdue" },
  { receipt: "INV-4095", name: "Liam Brooks", month: "Kartik", billed: 8500, discount: 0, paid: 8500, gateway: "Fonepay", bs: "2083-07-20", ad: "Nov 06", status: "Paid" },
  { receipt: "INV-4096", name: "Pratiksha Thapa", month: "Mangsir", billed: 9000, discount: 2250, paid: 6750, gateway: "Fonepay", bs: "2083-08-16", ad: "Dec 02", status: "Paid" },
  { receipt: "INV-4097", name: "Kritika Rai", month: "Kartik", billed: 8500, discount: 4250, paid: 4250, gateway: "eSewa", bs: "2083-07-18", ad: "Nov 04", status: "Paid" },
];

const pill = (status: string) => {
  if (status === "Paid") return "bg-emerald-50 text-emerald-700";
  if (status === "Pending") return "bg-amber-50 text-amber-700";
  return "bg-slate-100 text-slate-700";
};

export default function AdminFeesPage() {
  const { d, t } = usePrefs();
  const [month, setMonth] = useState("All");
  const [gw, setGw] = useState("All");

  const rows = ledger.filter((r) => (month === "All" || r.month === month) && (gw === "All" || r.gateway === gw));

  return (
    <div className="grid max-w-6xl gap-6">
      <div className="grid grid-cols-1 divide-y divide-slate-200 rounded border border-slate-200 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="grid gap-1 p-4">
          <span className="text-xs text-slate-500">{t("Billed (Mangsir 2083)", "कुल बिल (मंसिर २०८३)")}</span>
          <span className="text-xl font-semibold text-slate-900">Rs. 18,54,000</span>
        </div>
        <div className="grid gap-1 p-4">
          <span className="text-xs text-slate-500">{t("Digital & Counter Collected", "संकलित रकम")}</span>
          <span className="text-xl font-semibold text-slate-900">Rs. 17,06,000</span>
        </div>
        <div className="grid gap-1 p-4">
          <span className="text-xs text-slate-500">{t("Overdue & Pending", "बाँकी रकम")}</span>
          <span className="text-xl font-semibold text-slate-900">Rs. 1,48,000</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[180px_220px]">
        <select value={month} onChange={(e) => setMonth(e.target.value)} className="rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
          <option value="All">{t("All Months (BS)", "सबै महिना")}</option>
          <option value="Mangsir">Mangsir 2083</option>
          <option value="Kartik">Kartik 2083</option>
        </select>
        <select value={gw} onChange={(e) => setGw(e.target.value)} className="rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
          <option value="All">{t("All Gateways", "सबै भुक्तानी माध्यम")}</option>
          <option value="eSewa">eSewa</option>
          <option value="Khalti">Khalti</option>
          <option value="Fonepay">Fonepay</option>
          <option value="ConnectIPS">ConnectIPS</option>
        </select>
      </div>

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">{t("Monthly Fee Ledger & Gateway Reconciliation", "मासिक शुल्क र भुक्तानी मिलान")}</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-5 py-2.5 font-medium">{t("Invoice")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Student")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Month")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Scholarship")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Balance")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Gateway")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Date")}</th>
                <th className="px-5 py-2.5 font-medium text-right">{t("Status")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {rows.map((row) => (
                <tr key={row.receipt}>
                  <td className="px-5 py-3 font-mono text-xs text-slate-500">{row.receipt}</td>
                  <td className="px-5 py-3 font-medium text-slate-900">{row.name}</td>
                  <td className="px-5 py-3 text-slate-600">{row.month}</td>
                  <td className="px-5 py-3 text-slate-600">Rs. {row.discount}</td>
                  <td className="px-5 py-3 font-medium text-slate-900">Rs. {row.billed - row.discount - row.paid}</td>
                  <td className="px-5 py-3 text-slate-600">{row.gateway}</td>
                  <td className="px-5 py-3 text-slate-500">{d(row.bs, row.ad)}</td>
                  <td className="px-5 py-3 text-right">
                    <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${pill(row.status)}`}>{t(row.status)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
