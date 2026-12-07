import {
  Bell,
  Building2,
  ClipboardList,
  LayoutDashboard,
  MapPin,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";

const navItems = [
  { label: "Triage queue", icon: LayoutDashboard, active: true },
  { label: "Complaints", icon: ClipboardList },
  { label: "Hotspots", icon: MapPin },
  { label: "Wards", icon: Building2 },
  { label: "SLA breaches", icon: Bell, badge: "7" },
];

const priorities = [
  {
    id: "NS-4821",
    title: "Drain overflow near school",
    ward: "Ward 12 · Rajendra Nagar",
    reports: 14,
    severity: 3,
    sla: "6h left",
    tone: "bg-[#f0a1a1]",
  },
  {
    id: "NS-4818",
    title: "Streetlights out on main road",
    ward: "Ward 4 · Kankarbagh",
    reports: 9,
    severity: 2,
    sla: "19h left",
    tone: "bg-[#f2cf8a]",
  },
  {
    id: "NS-4809",
    title: "Garbage pile at market corner",
    ward: "Ward 7 · Patliputra",
    reports: 7,
    severity: 2,
    sla: "11h left",
    tone: "bg-[#f2cf8a]",
  },
];

const categories = [
  { label: "Drainage", value: 32 },
  { label: "Sanitation", value: 24 },
  { label: "Streetlights", value: 18 },
  { label: "Roads", value: 12 },
];

function Sparkline() {
  return (
    <svg
      viewBox="0 0 132 44"
      className="h-12 w-full"
      fill="none"
      aria-hidden
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-volt)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--color-volt)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M1 35c8-2 12-9 19-10s11 5 18 3 9-11 16-12 10 4 17 2 10-9 17-11 12 2 18 1 11-4 15-6v40H1Z"
        fill="url(#spark-fill)"
      />
      <path
        d="M1 35c8-2 12-9 19-10s11 5 18 3 9-11 16-12 10 4 17 2 10-9 17-11 12 2 18 1 11-4 15-6"
        stroke="var(--color-volt)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DashboardPreview() {
  return (
    <div className="relative mx-auto max-w-5xl">
      <div
        aria-hidden
        className="absolute -inset-x-8 -top-6 bottom-0 -z-10 rounded-[3rem] bg-volt/[0.07] blur-3xl"
      />

      {/* Floating cards */}
      <div
        aria-hidden
        className="absolute -left-16 top-36 z-20 hidden w-44 animate-float rounded-2xl border border-line bg-[#0d1014]/95 p-4 shadow-2xl backdrop-blur xl:block"
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
            SLA breaches
          </span>
          <span className="flex items-center gap-1 rounded-full bg-volt/10 px-1.5 py-0.5 text-[10px] font-medium text-volt">
            <TrendingUp className="size-2.5" /> 23%
          </span>
        </div>
        <p className="mt-2 text-lg font-semibold tracking-tight text-ink">↓ 7 open</p>
        <div className="mt-2 flex h-8 items-end gap-1">
          {[70, 58, 60, 42, 36, 28, 22, 16].map((height, index) => (
            <span
              key={index}
              className="flex-1 rounded-sm bg-volt/70"
              style={{ height: `${height}%`, opacity: 0.35 + index * 0.08 }}
            />
          ))}
        </div>
      </div>

      <div
        aria-hidden
        className="absolute -right-14 top-14 z-20 hidden w-48 animate-float-slow rounded-2xl border border-line bg-[#0d1014]/95 p-4 shadow-2xl backdrop-blur xl:block"
      >
        <div className="flex items-center gap-2">
          <span className="flex size-6 items-center justify-center rounded-full bg-lilac/15 text-lilac">
            <Sparkles className="size-3" />
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
            Duplicate merged
          </span>
        </div>
        <p className="mt-2.5 text-[13px] font-medium leading-snug text-ink">
          14 drain reports became one issue in Ward 12
        </p>
        <div className="mt-3 flex items-center gap-1.5">
          <span className="rounded-full border border-line px-2 py-0.5 text-[9px] text-muted">
            70 m radius
          </span>
          <span className="rounded-full border border-line px-2 py-0.5 text-[9px] text-muted">
            7 days
          </span>
          <span className="rounded-full border border-line px-2 py-0.5 text-[9px] text-muted">
            +12
          </span>
        </div>
      </div>

      <div
        role="img"
        aria-label="Preview of the NagarSetu officer dashboard showing a triage queue of drainage, streetlight, and sanitation complaints with severity, duplicate counts, and SLA deadlines"
        className="relative overflow-hidden rounded-2xl border border-line/90 bg-white/[0.04] p-1.5 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]"
      >
        <div className="overflow-hidden rounded-[13px] border border-line bg-[#090b0e]">
          {/* Browser bar */}
          <div className="flex h-10 items-center gap-3 border-b border-line/80 bg-white/[0.015] px-3.5">
            <div className="flex gap-1.5">
              <span className="size-2 rounded-full bg-white/15" />
              <span className="size-2 rounded-full bg-white/15" />
              <span className="size-2 rounded-full bg-white/15" />
            </div>
            <div className="mx-auto hidden items-center gap-2 rounded-md border border-line bg-black/40 px-3 py-1 font-mono text-[10px] text-faint sm:flex">
              <span className="size-1.5 rounded-full bg-volt" />
              dashboard.nagarsetu.in/triage
            </div>
            <span className="ml-auto flex items-center gap-1.5 rounded-full border border-volt/20 bg-volt/[0.07] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-volt">
              <span className="size-1 rounded-full bg-volt animate-blink" />
              Live
            </span>
          </div>

          <div className="flex">
            {/* Sidebar */}
            <aside className="hidden w-44 shrink-0 flex-col border-r border-line/80 p-3 md:flex">
              <div className="mb-5 flex items-center gap-2 rounded-lg border border-line/70 bg-white/[0.02] px-2.5 py-2">
                <span className="flex size-5 items-center justify-center rounded-md bg-volt text-[10px] font-bold text-volt-ink">
                  N
                </span>
                <span className="text-[11px] font-medium text-ink">
                  Patna Municipal
                </span>
                <span className="ml-auto text-[9px] text-faint">⌄</span>
              </div>
              <nav className="flex flex-col gap-0.5">
                {navItems.map((item) => (
                  <span
                    key={item.label}
                    className={
                      item.active
                        ? "flex items-center gap-2.5 rounded-lg bg-white/[0.06] px-2.5 py-2 text-[11.5px] font-medium text-ink"
                        : "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[11.5px] text-muted"
                    }
                  >
                    <item.icon className="size-3.5" />
                    {item.label}
                    {item.badge ? (
                      <span className="ml-auto rounded-full bg-[#f0a1a1]/15 px-1.5 text-[9px] font-medium text-[#f0a1a1]">
                        {item.badge}
                      </span>
                    ) : null}
                  </span>
                ))}
              </nav>

              <div className="mt-auto rounded-lg border border-line/70 p-2.5">
                <div className="flex items-center gap-2">
                  <span className="flex size-6 items-center justify-center rounded-full bg-gradient-to-br from-lilac/70 to-sky/60 text-[9px] font-semibold text-canvas">
                    RK
                  </span>
                  <div className="min-w-0 leading-tight">
                    <p className="truncate text-[10.5px] font-medium text-ink">
                      Rakesh Kumar
                    </p>
                    <p className="truncate text-[9px] text-faint">Ward officer</p>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main */}
            <div className="min-w-0 flex-1 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-[15px] font-semibold tracking-[-0.02em] text-ink">
                    Triage queue
                  </h3>
                  <p className="text-[10px] text-faint">
                    Patna · 10 wards · Updated 2 min ago
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="hidden -space-x-1.5 sm:flex">
                    {["RK", "AS", "MP"].map((initials, index) => (
                      <span
                        key={initials}
                        className="flex size-6 items-center justify-center rounded-full border-2 border-[#090b0e] text-[8px] font-semibold text-canvas"
                        style={{
                          background:
                            index === 0
                              ? "#c4b5fd"
                              : index === 1
                                ? "#8ad7ff"
                                : "#cdf76d",
                        }}
                      >
                        {initials}
                      </span>
                    ))}
                  </div>
                  <span className="rounded-full border border-line px-2 py-1 font-mono text-[9px] text-muted">
                    Severity 3
                  </span>
                </div>
              </div>

              {/* Filter box */}
              <div className="mt-4 rounded-xl border border-line bg-white/[0.02] p-2">
                <div className="flex items-center gap-2 rounded-lg px-2 py-1.5">
                  <Search className="size-3.5 shrink-0 text-volt" />
                  <span className="truncate text-[11.5px] text-ink">
                    Filter: overdue · drainage · Ward 12
                  </span>
                  <span className="ml-auto hidden rounded border border-line px-1.5 py-0.5 font-mono text-[9px] text-faint sm:inline">
                    ⌘ K
                  </span>
                  <span className="rounded-md bg-volt px-2 py-1 text-[9px] font-semibold text-volt-ink">
                    Apply
                  </span>
                </div>
              </div>

              {/* Priority queue */}
              <div className="mt-3 rounded-xl border border-line bg-gradient-to-b from-white/[0.035] to-transparent p-3 sm:p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="flex items-center gap-1 rounded-full bg-volt/10 px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-volt">
                    <Sparkles className="size-2.5" />
                    Priority
                  </span>
                  <span className="font-mono text-[9px] text-faint">
                    142 open · 7 overdue · 3 need attention
                  </span>
                </div>
                <p className="mt-2.5 text-[13px] font-medium leading-snug text-ink sm:text-sm">
                  14 duplicate drain reports are now one issue on the school
                  route.
                </p>
                <div className="mt-3 space-y-2.5">
                  {priorities.map((issue) => (
                    <div key={issue.id} className="flex items-center gap-2.5">
                      <span
                        className={`size-1.5 shrink-0 rounded-full ${issue.tone}`}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[10.5px] font-medium text-ink">
                          {issue.title}
                        </p>
                        <p className="truncate text-[9px] text-faint">
                          {issue.ward} · {issue.reports} reports
                        </p>
                      </div>
                      <span className="hidden shrink-0 font-mono text-[8.5px] text-faint sm:block">
                        Sev {issue.severity}
                      </span>
                      <span className="shrink-0 rounded-full border border-line px-1.5 py-0.5 font-mono text-[8.5px] text-muted">
                        {issue.sla}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {["Drainage (32)", "Sanitation (24)", "Streetlights (18)"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line bg-white/[0.02] px-2 py-0.5 text-[9px] text-muted"
                      >
                        {tag}
                      </span>
                    ),
                  )}
                </div>
              </div>

              {/* Bottom cards */}
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-line bg-white/[0.02] p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-faint">
                      SLA compliance
                    </span>
                    <span className="rounded-full bg-volt/10 px-1.5 py-0.5 text-[9px] font-medium text-volt">
                      +6 pts
                    </span>
                  </div>
                  <div className="mt-1 flex items-end justify-between gap-2">
                    <span className="text-2xl font-semibold tracking-tight text-ink">
                      86
                      <span className="text-[11px] font-normal text-faint">
                        /100
                      </span>
                    </span>
                    <span className="pb-1 font-mono text-[8px] text-faint">
                      vs. last week
                    </span>
                  </div>
                  <Sparkline />
                </div>

                <div className="rounded-xl border border-line bg-white/[0.02] p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-faint">
                      Top categories
                    </span>
                    <span className="text-[9px] text-muted">142 open</span>
                  </div>
                  <div className="mt-2.5 space-y-2">
                    {categories.map((category) => (
                      <div
                        key={category.label}
                        className="flex items-center gap-2"
                      >
                        <span className="w-24 shrink-0 truncate text-[9px] text-muted">
                          {category.label}
                        </span>
                        <span className="h-1 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                          <span
                            className="block h-full rounded-full bg-white/25"
                            style={{ width: `${category.value * 2.4}%` }}
                          />
                        </span>
                        <span className="w-6 text-right font-mono text-[8px] text-faint">
                          {category.value}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
