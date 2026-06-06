import { PrismaClient, TicketPriority, TicketStatus, AgentRole } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.ticketNote.deleteMany();
  await prisma.ticket.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.agent.deleteMany();

  const agentA = await prisma.agent.create({
    data: { name: "Nimah Addin", email: "demo@supportdesk.dev", role: AgentRole.ADMIN }
  });

  const agentB = await prisma.agent.create({
    data: { name: "Maya Chen", email: "maya@supportdesk.dev", role: AgentRole.SUPPORT_AGENT }
  });

  const customers = await Promise.all([
    prisma.customer.create({ data: { name: "Olivia Hart", email: "olivia@brightcart.co", company: "BrightCart", plan: "Growth" } }),
    prisma.customer.create({ data: { name: "Rafi Pratama", email: "rafi@foodpilot.id", company: "FoodPilot", plan: "Business" } }),
    prisma.customer.create({ data: { name: "Sarah Lin", email: "sarah@northwind.app", company: "Northwind Labs", plan: "Starter" } })
  ]);

  const tickets = await Promise.all([
    prisma.ticket.create({
      data: {
        subject: "Webhook orders are delayed",
        description: "Orders from the ecommerce channel are arriving 15 minutes late in our dashboard.",
        status: TicketStatus.IN_PROGRESS,
        priority: TicketPriority.URGENT,
        category: "Integration",
        dueAt: new Date(Date.now() + 1000 * 60 * 60 * 6),
        customerId: customers[0].id,
        assigneeId: agentA.id
      }
    }),
    prisma.ticket.create({
      data: {
        subject: "Need help exporting weekly report",
        description: "I cannot find the export button for last week's SLA performance report.",
        status: TicketStatus.OPEN,
        priority: TicketPriority.MEDIUM,
        category: "Reporting",
        dueAt: new Date(Date.now() + 1000 * 60 * 60 * 24),
        customerId: customers[1].id,
        assigneeId: agentB.id
      }
    }),
    prisma.ticket.create({
      data: {
        subject: "Billing plan still shows Starter",
        description: "We upgraded yesterday but our account still displays the Starter plan.",
        status: TicketStatus.WAITING_CUSTOMER,
        priority: TicketPriority.HIGH,
        category: "Billing",
        dueAt: new Date(Date.now() + 1000 * 60 * 60 * 12),
        customerId: customers[2].id,
        assigneeId: agentA.id
      }
    }),
    prisma.ticket.create({
      data: {
        subject: "Feature request: saved response templates",
        description: "Our agents want reusable response templates for common issues.",
        status: TicketStatus.RESOLVED,
        priority: TicketPriority.LOW,
        category: "Feature Request",
        customerId: customers[0].id,
        assigneeId: agentB.id
      }
    })
  ]);

  await prisma.ticketNote.createMany({
    data: [
      { body: "Checked integration logs. Queue worker is processing but retry count is high.", ticketId: tickets[0].id, agentId: agentA.id },
      { body: "Sent customer a guide for the reporting page and asked if export permission is enabled.", ticketId: tickets[1].id, agentId: agentB.id },
      { body: "Billing event received. Waiting for customer confirmation after cache refresh.", ticketId: tickets[2].id, agentId: agentA.id }
    ]
  });
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
