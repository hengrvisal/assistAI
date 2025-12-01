export default function OnboardingPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="text-center">
        <p className="text-sm font-semibold text-purple-600">Onboarding</p>
        <h1 className="text-3xl font-semibold text-slate-900">
          Let&apos;s personalize your experience
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Tell us when you prefer to study or work so we can optimize your time.
        </p>
      </div>

      <form
        action="/dashboard"
        className="space-y-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
      >
        <div className="space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
            <span className="text-purple-600">◷</span> Study hours
          </h2>
          <p className="text-sm text-slate-500">
            When do you typically study or work?
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Start time
              <input
                type="time"
                defaultValue="09:00"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition hover:border-slate-300 focus:border-purple-500 focus:bg-white focus:ring-2 focus:ring-purple-100"
              />
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700">
              End time
              <input
                type="time"
                defaultValue="17:00"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition hover:border-slate-300 focus:border-purple-500 focus:bg-white focus:ring-2 focus:ring-purple-100"
              />
            </label>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
            <span className="text-purple-600">⌚</span> Timezone
          </h2>
          <p className="text-sm text-slate-500">
            Select your timezone for accurate scheduling.
          </p>
          <select
            defaultValue="America/New_York"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition hover:border-slate-300 focus:border-purple-500 focus:bg-white focus:ring-2 focus:ring-purple-100"
          >
            <option value="America/New_York">America/New_York</option>
            <option value="America/Chicago">America/Chicago</option>
            <option value="America/Los_Angeles">America/Los_Angeles</option>
            <option value="Europe/London">Europe/London</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full rounded-2xl bg-gradient-to-r from-[#a855f7] to-[#2563eb] px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-purple-200"
        >
          Complete setup
        </button>
      </form>
    </div>
  );
}
