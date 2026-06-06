import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ticketSchema } from "@/lib/validators";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const ticket = await prisma.ticket.findUnique({
    where: { id: params.id },
    include: { customer: true, assignee: true, notes: { include: { agent: true } } }
  });

  if (!ticket) {
    return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
  }

  return NextResponse.json(ticket);
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const body = await request.json();
  const parsed = ticketSchema.partial().safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const ticket = await prisma.ticket.update({
    where: { id: params.id },
    data: {
      ...parsed.data,
      dueAt: parsed.data.dueAt ? new Date(parsed.data.dueAt) : undefined,
      assigneeId: parsed.data.assigneeId === "" ? null : parsed.data.assigneeId
    }
  });

  return NextResponse.json(ticket);
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  await prisma.ticket.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}
