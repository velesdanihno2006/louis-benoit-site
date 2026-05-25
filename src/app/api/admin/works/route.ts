import { upsertWork } from "@/lib/repository";
import { Work } from "@/lib/types";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const payload = (await request.json()) as Work;
  const work = await upsertWork(payload);
  return NextResponse.json(work);
}
