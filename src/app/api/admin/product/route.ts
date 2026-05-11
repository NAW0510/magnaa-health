import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  const secret = req.headers.get("x-admin-secret");
  if (secret !== process.env.ADMIN_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { batch_code, product_name, variant, production_date, batch_number, notes } = body;

  if (!batch_code || !production_date) {
    return NextResponse.json(
      { error: "batch_code dan production_date wajib diisi." },
      { status: 400 }
    );
  }

  // best_before = production_date + 6 months
  const prod = new Date(production_date);
  prod.setMonth(prod.getMonth() + 6);
  const best_before_date = prod.toISOString().split("T")[0];

  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("products")
    .insert({
      batch_code: batch_code.toUpperCase(),
      product_name: product_name ?? "Maagna Gummy Anti-Maag",
      variant: variant ?? "Original",
      production_date,
      best_before_date,
      batch_number: batch_number ?? null,
      notes: notes ?? null,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json(data, { status: 201 });
}
