import Link from "next/link";
import { ArrowRight, Headphones, ShieldCheck, Zap } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen gradient-bg">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white">
            <Headphones size={22} />
          </div>
          <div>
            <p className="text-lg font-black">SupportDesk</p>
            <p className="text-xs text-slate-500">Ticket operations platform</p>
          </div>
        </div>
        <Link className="button-primary" href="/dashboard">Open dashboard</Link>
      </nav>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <span className="badge bg-slate-100 text-slate-700">Built for modern support teams</span>
          <h1 className="mt-6 max-w-3xl text-5xl font-black tracking-tight text-slate-950 md:text-7xl">
            Resolve customer issues with a cleaner support workflow.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            SupportDesk helps teams manage tickets, customers, agents, priorities, and internal notes from one focused operations dashboard.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/dashboard" className="button-primary inline-flex items-center justify-center gap-2">
              Explore demo <ArrowRight size={18} />
            </Link>
            <a href="#features" className="button-secondary text-center">View features</a>
          </div>
        </div>

        <div className="card p-6">
          <div className="rounded-3xl bg-slate-950 p-6 text-white">
            <p className="text-sm text-slate-300">Today&apos;s queue</p>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {["Open", "Urgent", "Resolved"].map((label, index) => (
                <div key={label} className="rounded-2xl bg-white/10 p-4">
                  <p className="text-3xl font-black">{[12, 4, 28][index]}</p>
                  <p className="text-xs text-slate-300">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 space-y-3">
            {["Webhook orders are delayed", "Billing plan still shows Starter", "Need weekly report export"].map((item) => (
              <div key={item} className="rounded-2xl border border-slate-100 p-4">
                <p className="font-bold">{item}</p>
                <p className="mt-1 text-sm text-slate-500">Priority routing and agent assignment included.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto grid max-w-7xl gap-4 px-6 pb-16 md:grid-cols-3">
        {[
          ["Ticket triage", "Prioritize support issues by urgency, status, category, and customer impact.", Zap],
          ["Customer context", "Keep company, plan, and contact details connected to every support case.", ShieldCheck],
          ["Agent workflow", "Assign tickets, add internal notes, and monitor workload from one dashboard.", Headphones]
        ].map(([title, desc, Icon]: any) => (
          <div className="card p-6" key={title}>
            <Icon className="text-slate-900" />
            <h3 className="mt-5 text-xl font-black">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
