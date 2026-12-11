"use client";

import { usePrefs } from "@/components/PortalPrefs";

const rows = [
  { name: "Aarav Sharma", group: "Grade 11 - A", type: "Mangsir Tuition", status: "Paid", bs: "2083-08-17", ad: "Dec 03" },
  { name: "Maya Patel", group: "Grade 12 - B", type: "Mangsir Tuition", status: "Pending", bs: "2083-08-16", ad: "Dec 02" },
  { name: "Liam Brooks", group: "Grade 11 - C", type: "Baisakh Admission", status: "Approved", bs: "2083-08-15", ad: "Dec 01" },
  { name: "Nora Chen", group: "Grade 12 - A", type: "Lab Fee", status: "Paid", bs: "2083-08-14", ad: "Nov 30" },
  { name: "Rohan Verma", group: "Grade 11 - B", type: "Admission", status: "Review", bs: "2083-08-13", ad: "Nov 29" },
];

const notices = [
  { title: "Second Terminal Exam Schedule", audience: "All Classes", bs: "2083-08-17", ad: "Dec 03" },
  { title: "Faculty Substitution Roster", audience: "Teachers", bs: "2083-08-16", ad: "Dec 02" },
  { title: "Mangsir Monthly Fee Due", audience: "Parents", bs: "2083-08-14", ad: "Nov 30" },
  { title: "IEMIS Data Verification", audience: "Office", bs: "2083-08-12", ad: "Nov 28" },
];

const pill = (status: string) => {
  if (status === "Paid" || status === "Approved") return "bg-emerald-50 text-emerald-700";
  if (status === "Pending" || status === "Review") return "bg-amber-50 text-amber-700";
  return "bg-slate-100 text-slate-700";
};

export default function AdminDashboardPage() {
  const { d, t } = usePrefs();

  const stats = [
    { label: t("Total Students", "कुल विद्यार्थी"), value: "1,240" },
    { label: t("Active Faculty", "सक्रिय शिक्षक"), value: "68" },
    { label: t("Today's Attendance %", "आजको उपस्थिति"), value: "94.2%" },
    { label: t("Pending Fee Dues", "बाँकी शुल्क"), value: "Rs. 1,48,000" },
  ];

  return (
    <div className="grid max-w-6xl gap-6">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded border border-slate-200 bg-slate-200 sm:grid-cols-4">
        {stats.map((item) => (
          <div key={item.label} className="grid gap-1 bg-white p-4">
            <span className="text-xs text-slate-500">{item.label}</span>
            <span className="text-xl font-semibold text-slate-900">{item.value}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="min-w-0 rounded border border-slate-200 bg-white lg:col-span-8">
          <div className="border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-900">
              {t("Recent Fee & Admission Records", "हालका शुल्क र भर्ना विवरण")}
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
                <tr>
                  <th className="px-5 py-2.5 font-medium">{t("Name", "नाम")}</th>
                  <th className="px-5 py-2.5 font-medium">{t("Class / Section", "कक्षा / सेक्सन")}</th>
                  <th className="px-5 py-2.5 font-medium">{t("Type", "प्रकार")}</th>
                  <th className="px-5 py-2.5 font-medium">{t("Status", "स्थिति")}</th>
                  <th className="px-5 py-2.5 font-medium text-right">{t("Date", "मिति")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {rows.map((row) => (
                  <tr key={`${row.name}-${row.bs}`}>
                    <td className="px-5 py-3 font-medium text-slate-900">{row.name}</td>
                    <td className="px-5 py-3 text-slate-600">{row.group}</td>
                    <td className="px-5 py-3 text-slate-600">{row.type}</td>
                    <td className="px-5 py-3">
                      <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${pill(row.status)}`}>
                        {t(row.status)}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right text-slate-500">{d(row.bs, row.ad)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="min-w-0 rounded border border-slate-200 bg-white lg:col-span-4">
          <div className="border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-900">
              {t("Recent Notices & Circulars", "सूचना र परिपत्र")}
            </h2>
          </div>
          <div className="divide-y divide-slate-200">
            {notices.map((item) => (
              <div key={item.title} className="grid gap-1 px-5 py-3.5">
                <span className="text-sm font-medium text-slate-900">{item.title}</span>
                <div className="grid grid-cols-[1fr_auto] text-xs text-slate-500">
                  <span>{item.audience}</span>
                  <span>{d(item.bs, item.ad)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
