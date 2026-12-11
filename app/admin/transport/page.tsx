"use client";

import { usePrefs } from "@/components/PortalPrefs";

const routes = [
  { route: "Route 1 — Kalanki / Swoyambhu", driver: "H. Tamang", phone: "9841-220114", students: "38 / 42", status: "On Route" },
  { route: "Route 2 — Baneshwor / Koteshwor", driver: "R. Magar", phone: "9841-339021", students: "41 / 42", status: "Parked" },
  { route: "Route 3 — Maharajgunj / Lazimpat", driver: "D. Lama", phone: "9841-445210", students: "34 / 40", status: "On Route" },
  { route: "Route 4 — Lalitpur / Jawalakhel", driver: "S. Thapa", phone: "9851-118902", students: "35 / 40", status: "On Route" },
  { route: "Route 5 — Bhaktapur / Thimi", driver: "K. Basnet", phone: "9841-552318", students: "39 / 42", status: "Parked" },
];

const rooms = [
  { block: "Boys Hostel A", room: "Room 102", warden: "B. Bhandari", occupancy: "4 / 4" },
  { block: "Boys Hostel A", room: "Room 105", warden: "B. Bhandari", occupancy: "3 / 4" },
  { block: "Boys Hostel A", room: "Room 108", warden: "B. Bhandari", occupancy: "4 / 4" },
  { block: "Girls Hostel B", room: "Room 201", warden: "K. Shrestha", occupancy: "4 / 4" },
  { block: "Girls Hostel B", room: "Room 204", warden: "K. Shrestha", occupancy: "3 / 4" },
];

export default function AdminTransportPage() {
  const { t } = usePrefs();

  return (
    <div className="grid max-w-6xl gap-6">
      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">{t("School Bus Routes & Drivers", "स्कुल बस रुट र चालक")}</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-5 py-2.5 font-medium">{t("Route")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Driver")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Phone")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Seats")}</th>
                <th className="px-5 py-2.5 font-medium text-right">{t("Status")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {routes.map((r) => (
                <tr key={r.route}>
                  <td className="px-5 py-3 font-medium text-slate-900">{r.route}</td>
                  <td className="px-5 py-3 text-slate-600">{r.driver}</td>
                  <td className="px-5 py-3 font-mono text-xs text-slate-600">{r.phone}</td>
                  <td className="px-5 py-3 text-slate-600">{r.students}</td>
                  <td className="px-5 py-3 text-right">
                    <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${r.status === "On Route" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-700"}`}>
                      {t(r.status)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="min-w-0 rounded border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold text-slate-900">{t("Hostel Room Allocation", "होस्टल कोठा विवरण")}</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-5 py-2.5 font-medium">{t("Block")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Room")}</th>
                <th className="px-5 py-2.5 font-medium">{t("Warden")}</th>
                <th className="px-5 py-2.5 font-medium text-right">{t("Occupancy")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {rooms.map((r) => (
                <tr key={r.room}>
                  <td className="px-5 py-3 font-medium text-slate-900">{r.block}</td>
                  <td className="px-5 py-3 text-slate-600">{r.room}</td>
                  <td className="px-5 py-3 text-slate-600">{r.warden}</td>
                  <td className="px-5 py-3 text-right font-medium text-slate-900">{r.occupancy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
