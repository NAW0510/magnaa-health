import { Metadata } from "next";
import Link from "next/link";
import { supabase, Product } from "@/lib/supabase";
import { getExpiryStatus, formatDate } from "@/lib/utils";

type Props = { params: Promise<{ code: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = await params;
  return {
    title: `Kode ${decodeURIComponent(code)} — Maagna`,
  };
}

async function getProduct(code: string): Promise<Product | null> {
  const { data } = await supabase
    .from("products")
    .select("*")
    .eq("batch_code", code.toUpperCase())
    .single();
  return data ?? null;
}

export default async function CekPage({ params }: Props) {
  const { code } = await params;
  const batchCode = decodeURIComponent(code).toUpperCase();
  const product = await getProduct(batchCode);

  return (
    <main className="flex-1 flex flex-col items-center justify-start px-4 py-12">
      <div className="w-full max-w-md">
        {/* Back */}
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-green-700 hover:text-green-900 mb-6 transition-colors"
        >
          ← Cek kode lain
        </Link>

        {product ? (
          <>
            <ProductCard product={product} />
            <ScheduleCard />
          </>
        ) : (
          <NotFoundCard code={batchCode} />
        )}
      </div>
    </main>
  );
}

function ProductCard({ product }: { product: Product }) {
  const status = getExpiryStatus(product.best_before_date);

  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
      {/* Status banner */}
      <div
        className={`${status.bgColor} ${status.borderColor} border-b px-6 py-4 flex items-center gap-3`}
      >
        <span className="text-2xl">
          {status.daysLeft < 0 ? "⛔" : status.daysLeft <= 30 ? "⚠️" : "✅"}
        </span>
        <div>
          <p className={`font-bold text-base ${status.color}`}>{status.label}</p>
          <p className={`text-sm ${status.color}`}>
            {status.daysLeft < 0
              ? `Sudah kedaluwarsa ${Math.abs(status.daysLeft)} hari yang lalu`
              : status.daysLeft === 0
              ? "Habis hari ini — segera konsumsi"
              : `${status.daysLeft} hari lagi hingga tanggal konsumsi terbaik`}
          </p>
        </div>
      </div>

      {/* Product info */}
      <div className="px-6 py-5 space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">
              Nama Produk
            </p>
            <p className="font-bold text-gray-900">{product.product_name}</p>
            <p className="text-sm text-gray-500">{product.variant}</p>
          </div>
          <span className="text-3xl">🍬</span>
        </div>

        <hr className="border-gray-100" />

        <InfoRow label="Kode Batch" value={product.batch_code} mono />
        {product.batch_number && (
          <InfoRow label="Nomor Batch" value={product.batch_number} mono />
        )}
        <InfoRow
          label="Tanggal Produksi"
          value={formatDate(product.production_date)}
        />
        <InfoRow
          label="Baik Dikonsumsi Sebelum"
          value={formatDate(product.best_before_date)}
          highlight
        />

        {product.notes && (
          <div className="bg-gray-50 rounded-lg px-4 py-3 text-sm text-gray-600">
            <span className="font-medium">Catatan: </span>
            {product.notes}
          </div>
        )}
      </div>

    </div>
  );
}

function InfoRow({
  label,
  value,
  mono,
  highlight,
}: {
  label: string;
  value: string;
  mono?: boolean;
  highlight?: boolean;
}) {
  return (
    <div className="flex justify-between items-center gap-4">
      <p className="text-sm text-gray-500 shrink-0">{label}</p>
      <p
        className={`text-sm text-right ${
          mono ? "font-mono" : ""
        } ${highlight ? "font-semibold text-green-700" : "text-gray-800"}`}
      >
        {value}
      </p>
    </div>
  );
}

const SCHEDULE = [
  {
    time: "06.30 – 07.00",
    label: "Pagi",
    desc: "Sebelum sarapan",
    icon: "🌅",
    bg: "bg-amber-50",
    border: "border-amber-200",
    text: "text-amber-700",
  },
  {
    time: "18.30 – 19.00",
    label: "Malam",
    desc: "Sebelum makan malam",
    icon: "🌙",
    bg: "bg-indigo-50",
    border: "border-indigo-200",
    text: "text-indigo-700",
  },
];

function ScheduleCard() {
  return (
    <div className="mt-4 bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-100">
        <h2 className="font-bold text-gray-800">Jadwal Konsumsi</h2>
        <p className="text-xs text-gray-500 mt-0.5">
          Konsumsi rutin untuk hasil optimal menjaga kesehatan lambung
        </p>
      </div>

      {/* Schedule slots */}
      <div className="px-6 py-4 space-y-3">
        {SCHEDULE.map((slot) => (
          <div
            key={slot.label}
            className={`flex items-center gap-4 rounded-xl border ${slot.border} ${slot.bg} px-4 py-3`}
          >
            <span className="text-2xl">{slot.icon}</span>
            <div className="flex-1">
              <p className={`font-semibold text-sm ${slot.text}`}>
                {slot.label} · {slot.time}
              </p>
              <p className="text-xs text-gray-500">{slot.desc}</p>
            </div>
            <div className="text-right shrink-0">
              <p className={`font-bold text-lg ${slot.text}`}>2</p>
              <p className="text-xs text-gray-400">pcs</p>
            </div>
          </div>
        ))}
      </div>

      {/* Dosage summary */}
      <div className="px-6 pb-4 grid grid-cols-3 gap-3">
        {[
          { label: "Per konsumsi", value: "2 pcs" },
          { label: "Per hari", value: "4 pcs" },
          { label: "1 kemasan", value: "±2,5 hari" },
        ].map((item) => (
          <div
            key={item.label}
            className="bg-green-50 rounded-xl p-3 text-center border border-green-100"
          >
            <p className="font-bold text-green-700 text-sm">{item.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Tips */}
      <div className="bg-gray-50 border-t border-gray-100 px-6 py-4 space-y-2">
        <p className="text-xs font-semibold text-gray-700">Tips Penyimpanan</p>
        {[
          "🌡️ Simpan pada suhu ruang (±27°C)",
          "🔒 Tutup kemasan rapat setelah dibuka",
          "☀️ Hindari paparan sinar matahari langsung",
          "💧 Jauhkan dari tempat lembap",
        ].map((tip) => (
          <p key={tip} className="text-xs text-gray-500">
            {tip}
          </p>
        ))}
      </div>
    </div>
  );
}

function NotFoundCard({ code }: { code: string }) {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-red-100 overflow-hidden">
      <div className="bg-red-50 border-b border-red-100 px-6 py-4 flex items-center gap-3">
        <span className="text-2xl">❌</span>
        <div>
          <p className="font-bold text-red-700">Kode Tidak Ditemukan</p>
          <p className="text-sm text-red-600">
            Kode batch ini tidak ada dalam database kami.
          </p>
        </div>
      </div>
      <div className="px-6 py-5 space-y-3">
        <p className="text-sm text-gray-600">
          Kode yang dicari:{" "}
          <span className="font-mono font-semibold text-gray-800">{code}</span>
        </p>
        <p className="text-sm text-gray-500">Pastikan kamu sudah:</p>
        <ul className="text-sm text-gray-500 space-y-1 list-disc list-inside">
          <li>Memasukkan kode dengan benar (case tidak berpengaruh)</li>
          <li>Menyalin kode persis dari kemasan produk</li>
          <li>
            Menggunakan format yang benar (contoh:{" "}
            <span className="font-mono text-gray-700">MGN-20260501-001</span>)
          </li>
        </ul>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-block text-sm font-medium text-green-700 hover:text-green-900 underline"
          >
            Coba kode lain
          </Link>
        </div>
      </div>
    </div>
  );
}
