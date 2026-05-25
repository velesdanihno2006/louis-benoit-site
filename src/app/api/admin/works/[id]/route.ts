import { deleteWork } from "@/lib/repository";
import { NextResponse } from "next/server";

export async function DELETE(_: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  await deleteWork(id);
  return NextResponse.json({ ok: true });
}
