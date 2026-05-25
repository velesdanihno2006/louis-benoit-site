import { updateOrderStatus } from "@/lib/repository";
import { OrderStatus } from "@/lib/types";
import { NextResponse } from "next/server";

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const { status } = (await request.json()) as { status: OrderStatus };
  const { id } = await context.params;
  const order = await updateOrderStatus(id, status);
  return NextResponse.json(order ?? { ok: true });
}
