import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ticketSchema } from "@/lib/validators";

export async function GET() {
  const tickets = await prisma.ticket.findMany({
    include: { customer: true, assignee: true, notes: true },
    orderBy: { updatedAt: "desc" }
  });
  return NextResponse.json(tickets);
}

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = ticketSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const ticket = await prisma.ticket.create({
    data: {
      ...parsed.data,
      dueAt: parsed.data.dueAt ? new Date(parsed.data.dueAt) : null,
      assigneeId: parsed.data.assigneeId || null
    }
  });

  return NextResponse.json(ticket, { status: 201 });
}
