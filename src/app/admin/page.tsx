"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";

type FormState = {
  batch_code: string;
  product_name: string;
  variant: string;
  production_date: string;
  batch_number: string;
  notes: string;
  admin_secret: string;
};

const INITIAL: FormState = {
  batch_code: "",
  product_name: "Maagna Gummy Anti-Maag",
  variant: "Original",
  production_date: "",
  batch_number: "",
  notes: "",
  admin_secret: "",
};

type ResultState =
  | { type: "success"; data: Record<string, unknown> }
  | { type: "error"; message: string }
  | null;

export default function AdminPage() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ResultState>(null);

  function set(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  // Auto-generate batch code from production date + batch number
  function autoGenCode() {
    if (!form.production_date) return;
    const dateStr = form.production_date.replace(/-/g, "");
    const seq = form.batch_number
      ? form.batch_number.replace(/\D/g, "").padStart(3, "0")
      : "001";
    set("batch_code", `MGN-${dateStr}-${seq}`);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/admin/product", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-secret": form.admin_secret,
        },
        body: JSON.stringify({
          batch_code: form.batch_code.toUpperCase(),
          product_name: form.product_name,
          variant: form.variant,
          production_date: form.production_date,
          batch_number: form.batch_number || undefined,
          notes: form.notes || undefined,
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        setResult({ type: "error", message: json.error ?? "Gagal menyimpan." });
      } else {
        setResult({ type: "success", data: json });
        setForm({ ...INITIAL, admin_secret: form.admin_secret });
      }
    } catch {
      setResult({ type: "error", message: "Terjadi kesalahan jaringan." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex-1 flex flex-col items-center justify-start px-4 py-12">
      <div className="w-full max-w-lg">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-green-700 hover:text-green-900 mb-6 transition-colors"
        >
          ← Kembali ke halaman utama
        </Link>

        <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
          <div className="bg-green-700 px-6 py-5">
            <h1 className="text-xl font-bold text-white">Admin Panel</h1>
            <p className="text-green-200 text-sm mt-0.5">
              Tambah data batch produk Maagna
            </p>
          </div>

          <form onSubmit={handleSubmit} className="px-6 py-6 space-y-5">
            {/* Admin secret */}
            <Field label="Password Admin" required>
              <input
                type="password"
                value={form.admin_secret}
                onChange={(e) => set("admin_secret", e.target.value)}
                placeholder="Password admin"
                className={inputCls}
                required
              />
            </Field>

            <hr className="border-gray-100" />

            {/* Product name */}
            <Field label="Nama Produk">
              <input
                type="text"
                value={form.product_name}
                onChange={(e) => set("product_name", e.target.value)}
                className={inputCls}
              />
            </Field>

            {/* Variant */}
            <Field label="Varian">
              <select
                value={form.variant}
                onChange={(e) => set("variant", e.target.value)}
                className={inputCls}
              >
                <option>Original</option>
                <option>Mint</option>
                <option>Lemon</option>
              </select>
            </Field>

            {/* Production date */}
            <Field label="Tanggal Produksi" required>
              <input
                type="date"
                value={form.production_date}
                onChange={(e) => set("production_date", e.target.value)}
                className={inputCls}
                required
              />
              {form.production_date && (
                <p className="text-xs text-gray-400 mt-1">
                  Terbaik dikonsumsi sebelum:{" "}
                  <span className="text-green-700 font-medium">
                    {new Date(
                      new Date(form.production_date).setMonth(
                        new Date(form.production_date).getMonth() + 6
                      )
                    ).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                </p>
              )}
            </Field>

            {/* Batch number */}
            <Field label="Nomor Urut Batch">
              <input
                type="text"
                value={form.batch_number}
                onChange={(e) => set("batch_number", e.target.value)}
                placeholder="contoh: 001"
                className={inputCls}
              />
            </Field>

            {/* Batch code */}
            <Field label="Kode Batch" required>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={form.batch_code}
                  onChange={(e) => set("batch_code", e.target.value)}
                  placeholder="MGN-YYYYMMDD-NNN"
                  className={`${inputCls} flex-1 font-mono`}
                  required
                />
                <button
                  type="button"
                  onClick={autoGenCode}
                  className="px-3 py-2 text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition whitespace-nowrap"
                  title="Generate otomatis dari tanggal produksi & nomor batch"
                >
                  Auto
                </button>
              </div>
              <p className="text-xs text-gray-400 mt-1">
                Klik &quot;Auto&quot; untuk generate dari tanggal produksi & nomor batch
              </p>
            </Field>

            {/* Notes */}
            <Field label="Catatan (opsional)">
              <textarea
                value={form.notes}
                onChange={(e) => set("notes", e.target.value)}
                rows={2}
                placeholder="Catatan tambahan..."
                className={`${inputCls} resize-none`}
              />
            </Field>

            {/* Result */}
            {result && (
              <div
                className={`rounded-xl p-4 text-sm ${
                  result.type === "success"
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : "bg-red-50 text-red-700 border border-red-200"
                }`}
              >
                {result.type === "success" ? (
                  <>
                    <p className="font-semibold mb-1">✅ Berhasil disimpan!</p>
                    <p className="font-mono text-xs break-all">
                      {JSON.stringify(result.data, null, 2)}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-semibold">❌ Gagal</p>
                    <p>{result.message}</p>
                  </>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white font-semibold rounded-xl transition-colors"
            >
              {loading ? "Menyimpan..." : "Simpan Batch"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputCls =
  "w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition";
