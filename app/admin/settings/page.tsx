"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { usePrefs } from "@/components/PortalPrefs";

const SUBSCRIPTION_TYPES = [
  { value: "one_To_five", label: "Grade 1 to 5 (one_To_five)" },
  { value: "one_to_eight", label: "Grade 1 to 8 (one_to_eight)" },
  { value: "one_to_ten", label: "Grade 1 to 10 (one_to_ten)" },
  { value: "eight_to_ten", label: "Grade 8 to 10 (eight_to_ten)" },
  { value: "plus_two_only", label: "+2 Only (plus_two_only)" },
  { value: "one_to_plus_two", label: "Grade 1 to +2 (one_to_plus_two)" },
] as const;

type SavedResult = {
  school: {
    id: string;
    school_name: string;
    school_name_nepali?: string | null;
    date_of_establishment?: string | null;
    status: string;
  };
  subscription: {
    id: string;
    type: string;
    status: string;
    renewal_date?: string | null;
  };
};

export default function AdminSettingsPage() {
  const { t } = usePrefs();

  const [schoolName, setSchoolName] = useState("Sagarmatha Vidya Sadan");
  const [schoolNameNepali, setSchoolNameNepali] = useState("सगरमाथा विद्या सदन");
  const [dateOfEstablishment, setDateOfEstablishment] = useState("1998-04-15");
  const [status, setStatus] = useState("active");

  const [subType, setSubType] = useState("one_to_plus_two");
  const [subStatus, setSubStatus] = useState("active");
  const [renewalDate, setRenewalDate] = useState("2027-04-13");

  const [saved, setSaved] = useState<SavedResult | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next: SavedResult = {
      school: {
        id: "sch-1",
        school_name: schoolName.trim(),
        school_name_nepali: schoolNameNepali.trim() || null,
        date_of_establishment: dateOfEstablishment || null,
        status,
      },
      subscription: {
        id: "sub-1",
        type: subType,
        status: subStatus,
        renewal_date: renewalDate ? `${renewalDate}T00:00:00.000Z` : null,
      },
    };
    setSaved(next);
    window.dispatchEvent(
      new CustomEvent("school-updated", {
        detail: {
          en: next.school.school_name,
          ne: next.school.school_name_nepali || next.school.school_name,
        },
      })
    );
  }

  return (
    <div className="grid max-w-3xl gap-6">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          {t("School & Subscription Settings", "विद्यालय र सदस्यता सेटिङ")}
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          {t(
            "Configure school profile details and subscription plan.",
            "विद्यालयको विवरण र सदस्यता योजना सेटअप गर्नुहोस्।"
          )}
        </p>
      </div>

      <form onSubmit={onSubmit} className="grid gap-6 rounded border border-slate-200 bg-white p-4 sm:p-6">
        <div className="grid gap-4">
          <h3 className="border-b border-slate-100 pb-2 text-sm font-semibold text-slate-900">
            {t("School Information", "विद्यालयको जानकारी")}
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              id="school_name"
              label={t("School Name *", "विद्यालयको नाम *")}
              type="text"
              placeholder="e.g. Everest Academy"
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
              required
            />

            <Input
              id="school_name_nepali"
              label={t("School Name (Nepali)", "विद्यालयको नाम (नेपाली)")}
              type="text"
              placeholder="e.g. एभरेस्ट एकेडेमी"
              value={schoolNameNepali}
              onChange={(e) => setSchoolNameNepali(e.target.value)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              id="date_of_establishment"
              label={t("Date of Establishment", "स्थापना मिति")}
              type="date"
              value={dateOfEstablishment}
              onChange={(e) => setDateOfEstablishment(e.target.value)}
            />

            <div className="grid gap-1.5">
              <label htmlFor="school_status" className="text-sm font-medium text-slate-800">
                {t("School Status", "विद्यालयको स्थिति")}
              </label>
              <select
                id="school_status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
              >
                <option value="active">{t("Active", "सक्रिय")}</option>
                <option value="inactive">{t("Inactive", "निष्क्रिय")}</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid gap-4">
          <h3 className="border-b border-slate-100 pb-2 text-sm font-semibold text-slate-900">
            {t("Subscription", "सदस्यता")}
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <label htmlFor="sub_type" className="text-sm font-medium text-slate-800">
                {t("Subscription Type *", "सदस्यता प्रकार *")}
              </label>
              <select
                id="sub_type"
                value={subType}
                onChange={(e) => setSubType(e.target.value)}
                className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                required
              >
                {SUBSCRIPTION_TYPES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="sub_status" className="text-sm font-medium text-slate-800">
                {t("Subscription Status", "सदस्यता स्थिति")}
              </label>
              <select
                id="sub_status"
                value={subStatus}
                onChange={(e) => setSubStatus(e.target.value)}
                className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
              >
                <option value="active">{t("Active", "सक्रिय")}</option>
                <option value="inactive">{t("Inactive", "निष्क्रिय")}</option>
                <option value="expired">{t("Expired", "म्याद सकिएको")}</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              id="renewal_date"
              label={t("Renewal Date", "नवीकरण मिति")}
              type="date"
              value={renewalDate}
              onChange={(e) => setRenewalDate(e.target.value)}
            />
          </div>
        </div>

        {saved && (
          <div className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
            {t("School and subscription saved:", "विद्यालय र सदस्यता सुरक्षित गरियो:")}{" "}
            <span className="font-semibold">{saved.school.school_name}</span> ({saved.subscription.type})
          </div>
        )}

        <div className="flex justify-end">
          <Button type="submit">
            {t("Save Settings", "सेटिङ सुरक्षित गर्नुहोस्")}
          </Button>
        </div>
      </form>
    </div>
  );
}
