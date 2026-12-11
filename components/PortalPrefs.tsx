"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type Cal = "BS" | "AD";
type Lang = "en" | "ne";

const neDigits = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
export const toNe = (s: string) => s.replace(/\d/g, (d) => neDigits[Number(d)]);

const words: Record<string, string> = {
  Name: "नाम",
  Student: "विद्यार्थी",
  Teacher: "शिक्षक",
  Staff: "कर्मचारी",
  Dept: "विभाग",
  Department: "विभाग",
  Subject: "विषय",
  "Class / Section": "कक्षा / सेक्सन",
  Section: "सेक्सन",
  Stream: "संकाय",
  Type: "प्रकार",
  Status: "स्थिति",
  Date: "मिति",
  "Due Date": "अन्तिम मिति",
  "Due Date / Score": "अन्तिम मिति / अंक",
  "Intake Date": "भर्ना मिति",
  Time: "समय",
  "Period / Time": "घण्टी / समय",
  Day: "बार",
  Room: "कोठा",
  Hall: "हल",
  Roll: "रोल नं.",
  ID: "आईडी",
  "IEMIS Code": "IEMIS कोड",
  Action: "कार्य",
  Invoice: "बिल नं.",
  Description: "विवरण",
  Amount: "रकम",
  Balance: "बाँकी",
  Billed: "बिल रकम",
  Gateway: "भुक्तानी माध्यम",
  Month: "महिना",
  Scholarship: "छात्रवृत्ति",
  Attendance: "उपस्थिति",
  Guardian: "अभिभावक",
  Note: "टिप्पणी",
  Remarks: "टिप्पणी",
  "Teacher Remark": "शिक्षक टिप्पणी",
  "Teacher Feedback": "शिक्षक प्रतिक्रिया",
  Reason: "कारण",
  Applicant: "आवेदक",
  Entrance: "प्रवेश परीक्षा",
  Stage: "अवस्था",
  Today: "आज",
  Basic: "आधारभूत तलब",
  "PF/CIT/SSF": "PF/CIT/SSF",
  "TDS Tax": "कर (TDS)",
  "Net Pay": "खुद तलब",
  "Aggregate %": "कुल प्रतिशत",
  "NEB Grade": "NEB ग्रेड",
  GPA: "GPA",
  "Marksheet / Certificate": "लब्धाङ्क / प्रमाणपत्र",
  Route: "रुट",
  Driver: "चालक",
  Phone: "फोन",
  Seats: "सिट",
  Block: "ब्लक",
  Warden: "वार्डेन",
  Occupancy: "बसोबास",
  Title: "शीर्षक",
  Submissions: "पेश संख्या",
  Assignment: "गृहकार्य",
  "Credit Hrs": "क्रेडिट घण्टा",
  "CAS (40)": "CAS (४०)",
  "Terminal (60)": "परीक्षा (६०)",
  "Theory (60)": "सैद्धान्तिक (६०)",
  "Total (100)": "जम्मा (१००)",
  Total: "जम्मा",
  "Unit Test": "एकाइ परीक्षा",
  Code: "कोड",
  "Book Title": "किताबको नाम",
  Issued: "लिइएको मिति",
  Paid: "तिरेको",
  Pending: "बाँकी",
  Overdue: "म्याद नाघेको",
  Approved: "स्वीकृत",
  Rejected: "अस्वीकृत",
  Review: "समीक्षा",
  Present: "उपस्थित",
  Absent: "अनुपस्थित",
  Late: "ढिलो",
  Holiday: "बिदा",
  Active: "सक्रिय",
  "On Leave": "बिदामा",
  Synced: "मिलेको",
  "Pending IEMIS": "IEMIS बाँकी",
  Submitted: "पेश गरियो",
  Graded: "अंकित",
  Assigned: "दिइएको",
  Open: "खुला",
  Completed: "सम्पन्न",
  Arrived: "पुग्यो",
  "On Route": "बाटामा",
  Parked: "पार्क गरिएको",
  Sent: "पठाइयो",
  "Due Tomorrow": "भोलि अन्तिम",
  Selected: "छानिएको",
  Enrolled: "भर्ना भएको",
  "Follow-up": "फलो-अप",
  Mathematics: "गणित",
  Physics: "भौतिकशास्त्र",
  Chemistry: "रसायनशास्त्र",
  English: "अंग्रेजी",
  "Compulsory English": "अनिवार्य अंग्रेजी",
  "Computer Science": "कम्प्युटर विज्ञान",
  Statistics: "तथ्याङ्कशास्त्र",
  Algebra: "बीजगणित",
  Nepali: "नेपाली",
  Sunday: "आइतबार",
  Monday: "सोमबार",
  Tuesday: "मंगलबार",
  Wednesday: "बुधबार",
  Thursday: "बिहिबार",
  Friday: "शुक्रबार",
  Saturday: "शनिबार",
  Submit: "पेश गर्नुहोस्",
  Download: "डाउनलोड",
  "Download PDF": "PDF डाउनलोड",
  Close: "बन्द",
  Cancel: "रद्द",
  Done: "सम्पन्न",
  Receipt: "रसिद",
  Approve: "स्वीकृत",
  Reject: "अस्वीकृत",
  "Days Present": "उपस्थित दिन",
  "Days Absent": "अनुपस्थित दिन",
  "Attendance Rate": "उपस्थिति दर",
  "Issue Marksheet": "लब्धाङ्क जारी",
  "Certificate Issued": "प्रमाणपत्र जारी",
  "Request Leave": "बिदा माग",
  "Submit Request": "निवेदन पठाउनुहोस्",
  "Submit Leave": "बिदा पठाउनुहोस्",
};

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
  Baisakh: "वैशाख",
  Jestha: "जेठ",
  Asar: "असार",
  Shrawan: "साउन",
  Bhadra: "भदौ",
  Ashwin: "असोज",
  Kartik: "कार्तिक",
  Mangsir: "मंसिर",
  Poush: "पुस",
  Magh: "माघ",
  Falgun: "फागुन",
  Chaitra: "चैत",
  Due: "अन्तिम",
};

function fmtDate(val: string, lang: Lang) {
  if (lang === "en") return val;
  let out = val;
  for (const [en, ne] of Object.entries(monthsNe)) {
    out = out.replaceAll(en, ne);
  }
  return toNe(out);
}

type Prefs = {
  cal: Cal;
  lang: Lang;
  setCal: (c: Cal) => void;
  setLang: (l: Lang) => void;
  d: (bs: string, ad: string) => string;
  t: (en: string, ne?: string) => string;
};

const Ctx = createContext<Prefs>({
  cal: "BS",
  lang: "en",
  setCal: () => {},
  setLang: () => {},
  d: (bs) => bs,
  t: (en) => en,
});

export function PortalProvider({ children }: { children: ReactNode }) {
  const [cal, setCal] = useState<Cal>("BS");
  const [lang, setLang] = useState<Lang>("en");

  return (
    <Ctx.Provider
      value={{
        cal,
        lang,
        setCal,
        setLang,
        d: (bs, ad) => fmtDate(cal === "BS" ? bs : ad, lang),
        t: (en, ne) => (lang === "ne" ? (ne ?? words[en] ?? en) : en),
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function usePrefs() {
  return useContext(Ctx);
}

export function nebGrade(score: number): { grade: string; gpa: string } {
  if (score >= 90) return { grade: "A+", gpa: "4.0" };
  if (score >= 80) return { grade: "A", gpa: "3.6" };
  if (score >= 70) return { grade: "B+", gpa: "3.2" };
  if (score >= 60) return { grade: "B", gpa: "2.8" };
  if (score >= 50) return { grade: "C+", gpa: "2.4" };
  if (score >= 40) return { grade: "C", gpa: "2.0" };
  if (score >= 35) return { grade: "D", gpa: "1.6" };
  return { grade: "NG", gpa: "0.0" };
}
