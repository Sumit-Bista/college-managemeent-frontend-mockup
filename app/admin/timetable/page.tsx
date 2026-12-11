"use client";

import { usePrefs } from "@/components/PortalPrefs";

const slots = [
  { time: "08:45 – 09:35", g11a: "Math (R108)", g11b: "English (R105)", g12a: "Physics (R204)", g12b: "Chemistry (Lab 1)" },
  { time: "09:45 – 10:35", g11a: "Physics (R204)", g11b: "Chemistry (Lab 1)", g12a: "Comp Sci (Lab 2)", g12b: "Math (R202)" },
  { time: "10:35 – 11:15", g11a: "Nepali (R102)", g11b: "Accountancy (R107)", g12a: "Chemistry (Lab 1)", g12b: "English (R105)" },
  { time: "11:15 – 12:05", g11a: "English (R105)", g11b: "Math (R108)", g12a: "Statistics (R108)", g12b: "Physics (R204)" },
  { time: "12:45 – 01:30", g11a: "Chemistry (Lab 1)", g11b: "Economics (R206)", g12a: "Math (R202)", g12b: "Nepali (R102)" },
  { time: "01:30 – 02:20", g11a: "Comp Sci (Lab 2)", g11b: "Biology (Lab 3)", g12a: "English (R105)", g12b: "Economics (R206)" },
];

export default function AdminTimetablePage() {
  const { t } = usePrefs();

  return (
    <div className="grid max-w-6xl gap-6">
      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">{t("Master Daily Class Timetable", "दैनिक कक्षा समय तालिका")}</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-5 py-2.5 font-medium">{t("Period / Time")}</th>
                <th className="px-5 py-2.5 font-medium">Grade 11 - A</th>
                <th className="px-5 py-2.5 font-medium">Grade 11 - B</th>
                <th className="px-5 py-2.5 font-medium">Grade 12 - A</th>
                <th className="px-5 py-2.5 font-medium">Grade 12 - B</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {slots.map((row) => (
                <tr key={row.time}>
                  <td className="px-5 py-3 font-medium text-slate-900">{row.time}</td>
                  <td className="px-5 py-3 text-slate-600">{row.g11a}</td>
                  <td className="px-5 py-3 text-slate-600">{row.g11b}</td>
                  <td className="px-5 py-3 text-slate-600">{row.g12a}</td>
                  <td className="px-5 py-3 text-slate-600">{row.g12b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
