import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Military Money Toolkits",
  description:
    "Life-stage financial toolkits for service members — just commissioned, junior enlisted, just married, first PCS, deployment, TSP, and student loans, plus budget calculators.",
};

const lifeStage = [
  {
    href: "/toolkits/just-commissioned",
    title: "Just Commissioned",
    desc: "Prepare for your first duty station, check your LES, and set up saving habits.",
  },
  {
    href: "/toolkits/junior-enlisted",
    title: "Your First Duty Station",
    desc: "For junior enlisted members: confirm housing, plan your paycheck, and build a cash buffer.",
  },
  {
    href: "/toolkits/just-married",
    title: "Getting Married",
    desc: "Before and after the wedding: household money, DEERS, TRICARE, pay, and beneficiaries.",
  },
  {
    href: "/toolkits/first-pcs",
    title: "First PCS",
    desc: "Work from orders to reimbursement, with moving costs and housing planned along the way.",
  },
  {
    href: "/toolkits/deployment",
    title: "Deployment",
    desc: "Prepare bills and account access, check benefits, and plan for your return.",
  },
];

const tools = [
  {
    href: "/toolkits/budget-planner",
    title: "Budget Planner",
    desc: "Turn your LES and household expenses into a monthly plan you can use and export.",
  },
  {
    href: "/toolkits/retirement-tsp",
    title: "TSP & Retirement",
    desc: "Set payroll contributions, choose investments, and check matching and beneficiaries.",
  },
  {
    href: "/toolkits/wealth-projector",
    title: "Wealth Projector",
    desc: "Project TSP, investments, and savings across your service commitment — with user-entered investment scenarios.",
  },
  {
    href: "/toolkits/promotion-timeline",
    title: "Career Milestone Planner",
    desc: "Calculate service milestones and compare published pay at your entered grade.",
  },
  {
    href: "/toolkits/student-loans",
    title: "Student Loans",
    desc: "Identify loans, check military benefits and PSLF, then compare repayment options.",
  },
];

export default function ToolkitsPage() {
  return (
    <main className="space-y-10">
      <header className="rounded-3xl border bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold tracking-tight">ActivePayOS Toolkits</h1>
        <p className="mt-2 text-sm text-gray-600">
          Start with what is changing in your life. Follow the steps in order, use the official
          resources when you need them, and build a plan with our calculators.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-2xl border bg-gray-50 px-4 py-2 text-sm font-medium hover:bg-gray-100 transition"
          >
            Pay Calculator
          </Link>
          <Link
            href="/toolkits/promotion-timeline"
            className="rounded-2xl border bg-gray-50 px-4 py-2 text-sm font-medium hover:bg-gray-100 transition"
          >
            Career Milestones
          </Link>
          <Link
            href="/resources"
            className="rounded-2xl border bg-gray-50 px-4 py-2 text-sm font-medium hover:bg-gray-100 transition"
          >
            Resources & Links
          </Link>
        </div>
      </header>

      <section>
        <h2 className="text-lg font-semibold">What is changing?</h2>
        <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {lifeStage.map((x) => (
            <Link
              key={x.href}
              href={x.href}
              className="group block rounded-3xl border bg-white p-6 shadow-sm transition hover:shadow-md focus:outline-none focus:ring-2 focus:ring-black/20"
            >
              <div className="text-xl font-semibold">{x.title}</div>
              <div className="mt-2 text-sm text-gray-600">{x.desc}</div>
              <div className="mt-4 text-sm font-medium text-gray-900 group-hover:underline">
                Open toolkit
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold">Build your financial plan</h2>
        <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tools.map((x) => (
            <Link
              key={x.href}
              href={x.href}
              className="group block rounded-3xl border bg-white p-6 shadow-sm transition hover:shadow-md focus:outline-none focus:ring-2 focus:ring-black/20"
            >
              <div className="text-xl font-semibold">{x.title}</div>
              <div className="mt-2 text-sm text-gray-600">{x.desc}</div>
              <div className="mt-4 text-sm font-medium text-gray-900 group-hover:underline">
                Open tool
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
