export default function TasksPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-slate-500">Stay on top of what&apos;s next</p>
        <h1 className="text-3xl font-semibold text-slate-900">Tasks</h1>
      </div>

      <div className="rounded-3xl border border-dashed border-slate-200 bg-white/60 p-8 text-center text-slate-600">
        <p className="text-lg font-semibold text-slate-800">No tasks yet</p>
        <p className="text-sm text-slate-500">
          Add tasks to see them organized here.
        </p>
      </div>
    </div>
  );
}
