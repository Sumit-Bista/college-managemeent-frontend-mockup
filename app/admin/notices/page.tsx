"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { usePrefs } from "@/components/PortalPrefs";
import {
  nextId,
  notices as initialNotices,
  type NoticeItem,
  type NoticeStatus,
  type NoticeType,
} from "@/lib/mockData";

export default function AdminNoticesPage() {
  const { t } = usePrefs();

  const [list, setList] = useState<NoticeItem[]>(initialNotices);

  const [filterType, setFilterType] = useState<string>("all_filter");
  const [filterStatus, setFilterStatus] = useState<string>("all_filter");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<NoticeType>("all");
  const [status, setStatus] = useState<NoticeStatus>("enabled");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [fileInputKey, setFileInputKey] = useState(0);

  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  const [editing, setEditing] = useState<NoticeItem | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [editType, setEditType] = useState<NoticeType>("all");
  const [editStatus, setEditStatus] = useState<NoticeStatus>("enabled");

  const notices = list.filter((item) => {
    const matchType = filterType === "all_filter" || item.type === filterType;
    const matchStatus = filterStatus === "all_filter" || item.status === filterStatus;
    return matchType && matchStatus;
  });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");

    if (!imageFile) {
      setFormError(t("Please select a notice image.", "कृपया सूचनाको छवि छान्नुहोस्।"));
      return;
    }

    const now = new Date().toISOString();
    const item: NoticeItem = {
      id: nextId("ntc"),
      school_id: "sch-1",
      title: title.trim(),
      description: description.trim() || null,
      type,
      status,
      image_url: URL.createObjectURL(imageFile),
      created_at: now,
      updated_at: now,
    };

    setList((prev) => [item, ...prev]);
    setFormSuccess(t("Notice uploaded successfully.", "सूचना अपलोड भयो।"));
    setTitle("");
    setDescription("");
    setType("all");
    setStatus("enabled");
    setImageFile(null);
    setFileInputKey((k) => k + 1);
  }

  function startEdit(notice: NoticeItem) {
    setEditing(notice);
    setEditTitle(notice.title);
    setEditDesc(notice.description || "");
    setEditType(notice.type);
    setEditStatus(notice.status);
  }

  function onUpdateNotice(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!editing) return;
    setList((prev) =>
      prev.map((item) =>
        item.id === editing.id
          ? {
              ...item,
              title: editTitle.trim(),
              description: editDesc.trim() || null,
              type: editType,
              status: editStatus,
              updated_at: new Date().toISOString(),
            }
          : item
      )
    );
    setEditing(null);
  }

  function toggleStatus(notice: NoticeItem) {
    const nextStatus: NoticeStatus = notice.status === "enabled" ? "disabled" : "enabled";
    setList((prev) =>
      prev.map((item) =>
        item.id === notice.id ? { ...item, status: nextStatus } : item
      )
    );
  }

  function onDeleteNotice(notice: NoticeItem) {
    if (!window.confirm(t(`Delete "${notice.title}"?`, `"${notice.title}" हटाउने हो?`))) {
      return;
    }
    setList((prev) => prev.filter((item) => item.id !== notice.id));
    if (editing?.id === notice.id) setEditing(null);
  }

  return (
    <div className="grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-12">
      <section className="min-w-0 self-start rounded border border-slate-200 bg-white lg:col-span-5">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-base font-semibold text-slate-900">
            {t("Publish Notice", "सूचना प्रकाशन")}
          </h2>
        </div>

        <form onSubmit={onSubmit} className="grid gap-4 p-5">
          <Input
            id="notice_title"
            label={t("Title *", "शीर्षक *")}
            type="text"
            placeholder="e.g. Winter Vacation Notice"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <label htmlFor="notice_type" className="text-sm font-semibold text-slate-800">
                {t("Audience", "लक्षित समूह")}
              </label>
              <select
                id="notice_type"
                value={type}
                onChange={(e) => setType(e.target.value as NoticeType)}
                className="min-h-10 rounded border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-blue-700 focus:outline-none"
              >
                <option value="all">{t("All", "सबै")}</option>
                <option value="teachers">{t("Teachers", "शिक्षक")}</option>
                <option value="parents">{t("Parents", "अभिभावक")}</option>
                <option value="students">{t("Students", "विद्यार्थी")}</option>
              </select>
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="notice_status" className="text-sm font-semibold text-slate-800">
                {t("Status", "स्थिति")}
              </label>
              <select
                id="notice_status"
                value={status}
                onChange={(e) => setStatus(e.target.value as NoticeStatus)}
                className="min-h-10 rounded border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-blue-700 focus:outline-none"
              >
                <option value="enabled">{t("Enabled", "सक्रिय")}</option>
                <option value="disabled">{t("Disabled", "निष्क्रिय")}</option>
              </select>
            </div>
          </div>

          <div className="grid gap-1.5">
            <label htmlFor="notice_image" className="text-sm font-semibold text-slate-800">
              {t("Notice Image (JPEG/PNG/WebP/GIF) *", "सूचना छवि *")}
            </label>
            <input
              key={fileInputKey}
              id="notice_image"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
              required
              className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 file:mr-3 file:rounded file:border-0 file:bg-slate-100 file:px-3 file:py-1 file:text-sm file:font-semibold file:text-slate-800"
            />
          </div>

          <div className="grid gap-1.5">
            <label htmlFor="notice_desc" className="text-sm font-semibold text-slate-800">
              {t("Description (optional)", "विवरण (ऐच्छिक)")}
            </label>
            <textarea
              id="notice_desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t("School remains closed from Dec 25.", "सूचनाको विवरण लेख्नुहोस्...")}
              className="rounded border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>

          {formError && (
            <p className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {formError}
            </p>
          )}
          {formSuccess && (
            <p className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
              {formSuccess}
            </p>
          )}

          <Button type="submit" className="min-h-10 text-[15px] font-semibold">
            {t("Publish Notice", "सूचना प्रकाशन गर्नुहोस्")}
          </Button>
        </form>
      </section>

      <section className="min-w-0 grid content-start gap-4 lg:col-span-7">
        {editing && (
          <form onSubmit={onUpdateNotice} className="grid gap-4 rounded border border-slate-300 bg-white p-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h3 className="text-base font-semibold text-slate-900">
                {t("Edit Notice", "सूचना सम्पादन")}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="text-sm font-semibold text-slate-600 hover:text-slate-900"
              >
                {t("Cancel", "रद्द")}
              </button>
            </div>
            <Input
              id="edit_notice_title"
              label={t("Title *", "शीर्षक *")}
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              required
            />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="grid gap-1.5">
                <label htmlFor="edit_notice_type" className="text-sm font-semibold text-slate-800">
                  {t("Audience", "लक्षित समूह")}
                </label>
                <select
                  id="edit_notice_type"
                  value={editType}
                  onChange={(e) => setEditType(e.target.value as NoticeType)}
                  className="min-h-10 rounded border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
                >
                  <option value="all">{t("All", "सबै")}</option>
                  <option value="teachers">{t("Teachers", "शिक्षक")}</option>
                  <option value="parents">{t("Parents", "अभिभावक")}</option>
                  <option value="students">{t("Students", "विद्यार्थी")}</option>
                </select>
              </div>
              <div className="grid gap-1.5">
                <label htmlFor="edit_notice_status" className="text-sm font-semibold text-slate-800">
                  {t("Status", "स्थिति")}
                </label>
                <select
                  id="edit_notice_status"
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as NoticeStatus)}
                  className="min-h-10 rounded border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
                >
                  <option value="enabled">{t("Enabled", "सक्रिय")}</option>
                  <option value="disabled">{t("Disabled", "निष्क्रिय")}</option>
                </select>
              </div>
            </div>
            <textarea
              rows={3}
              value={editDesc}
              onChange={(e) => setEditDesc(e.target.value)}
              placeholder={t("Description...", "विवरण...")}
              className="rounded border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
            />
            <div className="flex justify-end">
              <Button type="submit" className="min-h-10 text-[15px] font-semibold">
                {t("Save Changes", "परिवर्तन सुरक्षित गर्नुहोस्")}
              </Button>
            </div>
          </form>
        )}

        <div className="rounded border border-slate-200 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-base font-semibold text-slate-900">
              {t("Published Notices", "प्रकाशित सूचनाहरू")}
            </h2>
            <div className="flex flex-wrap gap-2">
              <select
                aria-label={t("Filter by audience", "लक्षित समूह")}
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="min-h-9 rounded border border-slate-300 bg-white px-2.5 py-1 text-sm text-slate-800"
              >
                <option value="all_filter">{t("All Audiences", "सबै समूह")}</option>
                <option value="all">{t("All", "सबै")}</option>
                <option value="teachers">{t("Teachers", "शिक्षक")}</option>
                <option value="parents">{t("Parents", "अभिभावक")}</option>
                <option value="students">{t("Students", "विद्यार्थी")}</option>
              </select>
              <select
                aria-label={t("Filter by status", "स्थिति")}
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="min-h-9 rounded border border-slate-300 bg-white px-2.5 py-1 text-sm text-slate-800"
              >
                <option value="all_filter">{t("All Status", "सबै स्थिति")}</option>
                <option value="enabled">{t("Enabled", "सक्रिय")}</option>
                <option value="disabled">{t("Disabled", "निष्क्रिय")}</option>
              </select>
            </div>
          </div>

          <div className="divide-y divide-slate-200">
            {notices.length === 0 ? (
              <div className="px-5 py-8 text-center text-base text-slate-500">
                {t("No notices found.", "कुनै सूचना फेला परेन।")}
              </div>
            ) : (
              notices.map((item) => (
                <div key={item.id} className="grid gap-3 px-5 py-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="grid gap-1">
                      <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                      {item.description && (
                        <p className="text-sm text-slate-600">{item.description}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex min-h-7 items-center rounded bg-slate-100 px-2.5 py-0.5 text-sm font-semibold capitalize text-slate-700">
                        {item.type}
                      </span>
                      <span
                        className={`inline-flex min-h-7 items-center rounded px-2.5 py-0.5 text-sm font-semibold capitalize ${
                          item.status === "enabled"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>

                  {item.image_url && (
                    <div className="overflow-hidden rounded border border-slate-200 bg-slate-50">
                      <img
                        src={item.image_url}
                        alt={item.title}
                        className="max-h-64 w-full object-contain"
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span className="tabular-nums text-slate-500">
                      {new Date(item.created_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "2-digit",
                        year: "numeric",
                      })}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => toggleStatus(item)}
                        className="min-h-9 rounded border border-slate-300 bg-white px-3 py-1 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        {item.status === "enabled" ? t("Disable", "निष्क्रिय पार्नुहोस्") : t("Enable", "सक्रिय पार्नुहोस्")}
                      </button>
                      <button
                        type="button"
                        onClick={() => startEdit(item)}
                        className="min-h-9 rounded border border-slate-300 bg-white px-3 py-1 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        {t("Edit", "सम्पादन")}
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteNotice(item)}
                        className="min-h-9 rounded border border-slate-300 bg-white px-3 py-1 text-sm font-semibold text-red-700 hover:bg-red-50"
                      >
                        {t("Delete", "हटाउनुहोस्")}
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
