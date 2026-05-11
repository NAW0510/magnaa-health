"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = code.trim().toUpperCase();
    if (!trimmed) {
      setError("Masukkan kode batch dari kemasan produk.");
      return;
    }
    setError("");
    router.push(`/cek/${encodeURIComponent(trimmed)}`);
  }

  return (
    <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
      {/* Hero */}
      <div className="text-center mb-10 max-w-lg">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-4">
          <span className="text-4xl">🍬</span>
        </div>
        <h1 className="text-3xl font-bold text-green-800 mb-2">Maagna</h1>
        <p className="text-green-600 font-medium text-lg mb-1">
          Gummy Anti-Maag · Aloe Vera & Pisang Kepok
        </p>
        <p className="text-gray-500 text-sm">
          Cek kapan produkmu paling baik dikonsumsi dengan memasukkan kode
          batch yang tertera pada kemasan.
        </p>
      </div>

      {/* Form */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md border border-green-100 p-8">
        <h2 className="text-lg font-semibold text-gray-800 mb-1">
          Cek Tanggal Konsumsi
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          Kode batch terdapat di bagian bawah atau samping kemasan (contoh:{" "}
          <span className="font-mono text-green-700">MGN-20260501-001</span>)
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="batch-code"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Kode Batch Produk
            </label>
            <input
              id="batch-code"
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="MGN-YYYYMMDD-NNN"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl font-mono text-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent uppercase placeholder:normal-case placeholder:text-gray-400 transition"
              autoComplete="off"
              spellCheck={false}
            />
            {error && (
              <p className="mt-1.5 text-xs text-red-500">{error}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3 px-6 bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-semibold rounded-xl transition-colors shadow-sm"
          >
            Cek Sekarang
          </button>
        </form>
      </div>

      {/* Info cards */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl">
        {[
          {
            icon: "🌿",
            title: "Bahan Alami",
            desc: "Kulit pisang kepok & Aloe vera pilihan",
          },
          {
            icon: "📦",
            title: "Shelf Life 6 Bulan",
            desc: "Simpan pada suhu ruang (±27°C) dalam kemasan tertutup",
          },
          {
            icon: "✅",
            title: "Target BPOM & Halal",
            desc: "Diproduksi dengan standar GMP sesuai regulasi",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 text-center"
          >
            <span className="text-2xl block mb-2">{item.icon}</span>
            <p className="font-semibold text-gray-800 text-sm">{item.title}</p>
            <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
          </div>
        ))}
      </div>

      <footer className="mt-12 text-xs text-gray-400 text-center">
        © 2026 Maagna · Healthy Stomach, Happier Life
      </footer>
    </main>
  );
}
