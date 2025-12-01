export default function SchedulePage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-slate-500">Plan your day</p>
        <h1 className="text-3xl font-semibold text-slate-900">Schedule</h1>
      </div>

      <div className="rounded-3xl border border-dashed border-slate-200 bg-white/60 p-8 text-center text-slate-600">
        <p className="text-lg font-semibold text-slate-800">
          Today&apos;s schedule is empty
        </p>
        <p className="text-sm text-slate-500">
          Create tasks and time blocks to fill your day.
        </p>
      </div>
    </div>
  );
}
