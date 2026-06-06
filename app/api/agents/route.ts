import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { agentSchema } from "@/lib/validators";

export async function GET() {
  const agents = await prisma.agent.findMany({ include: { tickets: true }, orderBy: { createdAt: "desc" } });
  return NextResponse.json(agents);
}

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = agentSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const agent = await prisma.agent.create({ data: parsed.data });
  return NextResponse.json(agent, { status: 201 });
}
