import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ code: string }> }
) {
  const { code } = await params;
  const batchCode = decodeURIComponent(code).toUpperCase();

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("batch_code", batchCode)
    .single();

  if (error || !data) {
    return NextResponse.json(
      { error: "Kode batch tidak ditemukan. Pastikan kode yang kamu masukkan sudah benar." },
      { status: 404 }
    );
  }

  return NextResponse.json(data);
}
