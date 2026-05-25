import { notifyAboutOrder } from "@/lib/notify";
import { createOrder } from "@/lib/repository";
import { OrderPayload } from "@/lib/types";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const payload = (await request.json()) as OrderPayload;

  if (!payload.name?.trim() || !payload.phone?.trim() || !payload.orderDetails?.trim()) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const order = await createOrder(payload);
  await notifyAboutOrder(order);

  return NextResponse.json(order, { status: 201 });
}
