const stats = [
  { label: "Tasks Completed", value: "24 this week", change: "+12%" },
  { label: "Focus Time", value: "32 hours", change: "-5%" },
  { label: "Productivity Score", value: "87%", change: "+8%" },
];

const tasks = [
  { title: "Math Assignment", when: "Today, 5:00 PM", priority: "high" },
  { title: "Read Chapter 5", when: "Tomorrow, 2:00 PM", priority: "medium" },
  { title: "Team Project Meeting", when: "Dec 2, 3:00 PM", priority: "low" },
];

const schedule = [
  { time: "9:00 AM", title: "Study Session: Calculus", duration: "2h" },
  { time: "1:00 PM", title: "Lunch Break", duration: "1h" },
  { time: "2:00 PM", title: "Work on Project", duration: "3h" },
];

const priorityColors: Record<string, string> = {
  high: "bg-rose-100 text-rose-700",
  medium: "bg-amber-100 text-amber-700",
  low: "bg-emerald-100 text-emerald-700",
};

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500">Today</p>
          <h1 className="text-3xl font-semibold text-slate-900">Dashboard</h1>
        </div>
        <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-600">
          Preview
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-3xl border border-slate-200 bg-white px-5 py-4 shadow-sm"
          >
            <p className="text-sm text-slate-500">{stat.label}</p>
            <div className="mt-2 flex items-center justify-between">
              <p className="text-xl font-semibold text-slate-900">
                {stat.value}
              </p>
              <span
                className={`text-xs font-semibold ${
                  stat.change.startsWith("-")
                    ? "text-rose-500"
                    : "text-emerald-600"
                }`}
              >
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">
              Upcoming Tasks
            </h2>
            <button className="text-sm font-semibold text-purple-600 hover:text-purple-500">
              View all
            </button>
          </div>
          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.title}
                className="flex items-center justify-between rounded-2xl border border-slate-100 px-4 py-3"
              >
                <div>
                  <p className="font-semibold text-slate-900">{task.title}</p>
                  <p className="text-sm text-slate-500">{task.when}</p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityColors[task.priority]}`}
                >
                  {task.priority}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">
              Today&apos;s Schedule
            </h2>
            <button className="text-sm font-semibold text-purple-600 hover:text-purple-500">
              View all
            </button>
          </div>
          <div className="space-y-3">
            {schedule.map((item) => (
              <div
                key={item.title}
                className="relative rounded-2xl border border-slate-100 px-4 py-3"
              >
                <span className="absolute left-0 top-4 h-8 w-1 rounded-full bg-gradient-to-b from-[#a855f7] to-[#2563eb]" />
                <div className="pl-4">
                  <p className="text-xs font-semibold text-purple-600">
                    {item.time}
                  </p>
                  <p className="font-semibold text-slate-900">{item.title}</p>
                  <p className="text-sm text-slate-500">{item.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-3xl bg-gradient-to-r from-[#a855f7] to-[#2563eb] px-6 py-5 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold">AI Insight</p>
            <p className="text-sm text-white/90">
              You&apos;re most productive between 9 AM - 12 PM. Try scheduling
              your hardest tasks then.
            </p>
          </div>
          <button className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/25">
            Refresh
          </button>
        </div>
      </div>
    </div>
  );
}
