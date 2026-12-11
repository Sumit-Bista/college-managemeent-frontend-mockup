// Lightweight AD <-> BS converter covering 2080 BS - 2089 BS (2023-2033 AD)
// Always sends AD YYYY-MM-DD to the backend while letting UI display/pick BS when BS mode is active.

const BS_MONTHS_EN = [
  "Baisakh",
  "Jestha",
  "Asar",
  "Shrawan",
  "Bhadra",
  "Ashwin",
  "Kartik",
  "Mangsir",
  "Poush",
  "Magh",
  "Falgun",
  "Chaitra",
] as const;

const BS_MONTHS_NE = [
  "वैशाख",
  "जेठ",
  "असार",
  "साउन",
  "भदौ",
  "असोज",
  "कार्तिक",
  "मंसिर",
  "पुस",
  "माघ",
  "फागुन",
  "चैत",
] as const;

// Days in each BS month from 2080 to 2089 BS
const BS_CALENDAR: Record<number, number[]> = {
  2080: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2081: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2082: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2083: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2084: [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2085: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2086: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2087: [31, 31, 32, 31, 31, 30, 30, 30, 29, 30, 30, 30],
  2088: [30, 31, 32, 32, 30, 31, 30, 29, 30, 29, 30, 30],
  2089: [31, 31, 32, 31, 31, 30, 30, 30, 29, 30, 30, 30],
};

// 2080-01-01 BS == 2023-04-14 AD
const BASE_AD_UTC = Date.UTC(2023, 3, 14);
const BASE_BS_YEAR = 2080;

export function adToBsParts(adIso: string): { year: number; month: number; day: number } | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(adIso.trim());
  if (!m) return null;
  const targetUtc = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  let diffDays = Math.round((targetUtc - BASE_AD_UTC) / 86400000);
  if (diffDays < 0) return null;

  let year = BASE_BS_YEAR;
  while (BS_CALENDAR[year]) {
    const months = BS_CALENDAR[year];
    const yearDays = months.reduce((sum, d) => sum + d, 0);
    if (diffDays < yearDays) {
      for (let i = 0; i < 12; i++) {
        if (diffDays < months[i]) {
          return { year, month: i + 1, day: diffDays + 1 };
        }
        diffDays -= months[i];
      }
    }
    diffDays -= yearDays;
    year += 1;
  }
  return null;
}

export function bsToAdIso(year: number, month: number, day: number): string | null {
  if (!BS_CALENDAR[year] || month < 1 || month > 12) return null;
  const maxDay = BS_CALENDAR[year][month - 1];
  if (day < 1 || day > maxDay) return null;

  let totalDays = 0;
  for (let y = BASE_BS_YEAR; y < year; y++) {
    const mList = BS_CALENDAR[y];
    if (!mList) return null;
    totalDays += mList.reduce((sum, d) => sum + d, 0);
  }
  for (let m = 0; m < month - 1; m++) {
    totalDays += BS_CALENDAR[year][m];
  }
  totalDays += day - 1;

  const adDate = new Date(BASE_AD_UTC + totalDays * 86400000);
  const y = adDate.getUTCFullYear();
  const mo = String(adDate.getUTCMonth() + 1).padStart(2, "0");
  const da = String(adDate.getUTCDate()).padStart(2, "0");
  return `${y}-${mo}-${da}`;
}

export function formatAdDateHuman(adIso: string, lang: "en" | "ne"): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(adIso.trim());
  if (!m) return adIso;
  const dt = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  const formatted = dt.toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
  if (lang === "en") return formatted;
  const monthsNe: Record<string, string> = {
    Jan: "जनवरी",
    Feb: "फेब्रुअरी",
    Mar: "मार्च",
    Apr: "अप्रिल",
    May: "मे",
    Jun: "जुन",
    Jul: "जुलाई",
    Aug: "अगस्ट",
    Sep: "सेप्टेम्बर",
    Oct: "अक्टोबर",
    Nov: "नोभेम्बर",
    Dec: "डिसेम्बर",
  };
  let out = formatted;
  for (const [en, ne] of Object.entries(monthsNe)) {
    out = out.replace(en, ne);
  }
  return out.replace(/\d/g, (d) => ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"][Number(d)]);
}

export function formatBsDateHuman(adIso: string, lang: "en" | "ne"): string {
  const parts = adToBsParts(adIso);
  if (!parts) return formatAdDateHuman(adIso, lang);
  const monthLabel =
    lang === "ne" ? BS_MONTHS_NE[parts.month - 1] : BS_MONTHS_EN[parts.month - 1];
  const raw = `${monthLabel} ${parts.day}, ${parts.year}`;
  if (lang === "en") return raw;
  return raw.replace(/\d/g, (d) => ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"][Number(d)]);
}

export function formatExamDate(adIso: string, cal: "BS" | "AD", lang: "en" | "ne"): string {
  return cal === "BS" ? formatBsDateHuman(adIso, lang) : formatAdDateHuman(adIso, lang);
}

export function bsYearOptions(): number[] {
  return Object.keys(BS_CALENDAR).map(Number);
}

export function bsMonthOptions(lang: "en" | "ne"): { value: number; label: string }[] {
  const names = lang === "ne" ? BS_MONTHS_NE : BS_MONTHS_EN;
  return names.map((label, idx) => ({ value: idx + 1, label }));
}

export function bsDaysInMonth(year: number, month: number): number {
  return BS_CALENDAR[year]?.[month - 1] ?? 30;
}
