import { prisma } from "@/lib/prisma";
import { StatusBadge } from "@/components/StatusBadge";
import Link from "next/link";
import { BarChart3, Inbox, UserRoundCheck, UsersRound } from "lucide-react";

export default async function DashboardPage() {
  const [tickets, customers, agents, openCount, urgentCount, resolvedCount] = await Promise.all([
    prisma.ticket.findMany({
      include: { customer: true, assignee: true, notes: true },
      orderBy: { updatedAt: "desc" },
      take: 8
    }),
    prisma.customer.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.agent.findMany({ include: { tickets: true }, orderBy: { createdAt: "desc" } }),
    prisma.ticket.count({ where: { status: { not: "RESOLVED" } } }),
    prisma.ticket.count({ where: { priority: "URGENT" } }),
    prisma.ticket.count({ where: { status: "RESOLVED" } })
  ]);

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <header className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <Link href="/" className="text-sm font-semibold text-slate-500">← Back to home</Link>
            <h1 className="mt-3 text-4xl font-black tracking-tight">SupportDesk Dashboard</h1>
            <p className="mt-2 text-slate-600">Monitor customer tickets, agent workload, and support operations.</p>
          </div>
          <div className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white">
            Demo user: demo@supportdesk.dev
          </div>
        </header>

        <section className="mt-8 grid gap-4 md:grid-cols-4">
          {[
            ["Open tickets", openCount, Inbox],
            ["Urgent tickets", urgentCount, BarChart3],
            ["Resolved", resolvedCount, UserRoundCheck],
            ["Customers", customers.length, UsersRound]
          ].map(([label, value, Icon]: any) => (
            <div key={label} className="card p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-500">{label}</p>
                <Icon size={18} />
              </div>
              <p className="mt-4 text-4xl font-black">{value}</p>
            </div>
          ))}
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_0.8fr]">
          <div className="card overflow-hidden">
            <div className="border-b border-slate-100 p-6">
              <h2 className="text-xl font-black">Recent tickets</h2>
              <p className="text-sm text-slate-500">Seeded from PostgreSQL through Prisma.</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-left">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Ticket</th>
                    <th className="px-6 py-4">Customer</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Priority</th>
                    <th className="px-6 py-4">Agent</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {tickets.map((ticket) => (
                    <tr key={ticket.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4">
                        <p className="font-bold">{ticket.subject}</p>
                        <p className="mt-1 max-w-md truncate text-sm text-slate-500">{ticket.description}</p>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <p className="font-semibold">{ticket.customer.name}</p>
                        <p className="text-slate-500">{ticket.customer.company ?? ticket.customer.email}</p>
                      </td>
                      <td className="px-6 py-4"><StatusBadge value={ticket.status} /></td>
                      <td className="px-6 py-4"><StatusBadge value={ticket.priority} /></td>
                      <td className="px-6 py-4 text-sm font-semibold">{ticket.assignee?.name ?? "Unassigned"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="card p-6">
              <h2 className="text-xl font-black">Agents</h2>
              <div className="mt-5 space-y-3">
                {agents.map((agent) => (
                  <div key={agent.id} className="rounded-2xl border border-slate-100 p-4">
                    <p className="font-bold">{agent.name}</p>
                    <p className="text-sm text-slate-500">{agent.role.replaceAll("_", " ")}</p>
                    <p className="mt-2 text-sm font-semibold">{agent.tickets.length} assigned tickets</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-6">
              <h2 className="text-xl font-black">Customers</h2>
              <div className="mt-5 space-y-3">
                {customers.map((customer) => (
                  <div key={customer.id} className="rounded-2xl bg-slate-50 p-4">
                    <p className="font-bold">{customer.name}</p>
                    <p className="text-sm text-slate-500">{customer.company ?? "Independent"} · {customer.plan}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
