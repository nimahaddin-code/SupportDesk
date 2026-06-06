import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { noteSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = noteSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const note = await prisma.ticketNote.create({ data: parsed.data });
  return NextResponse.json(note, { status: 201 });
}
