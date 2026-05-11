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
    <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Back */}
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-green-700 hover:text-green-900 mb-6 transition-colors"
        >
          ← Cek kode lain
        </Link>

        {product ? (
          <ProductCard product={product} />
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

      {/* Usage tip */}
      <div className="bg-green-50 border-t border-green-100 px-6 py-4">
        <p className="text-xs text-green-700 font-medium mb-1">
          Aturan Pakai Maagna
        </p>
        <p className="text-xs text-green-600">
          2 pcs sebelum makan, 2× sehari (pagi & malam). Simpan pada suhu
          ruang (±27°C) dalam kemasan tertutup.
        </p>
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
