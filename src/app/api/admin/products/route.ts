import { upsertProduct } from "@/lib/repository";
import { Product } from "@/lib/types";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const payload = (await request.json()) as Product;
  const product = await upsertProduct(payload);
  return NextResponse.json(product);
}
