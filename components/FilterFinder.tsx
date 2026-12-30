export default function FilterFinder() {
  return (
    <section data-track-source="filter_finder" className="bg-[color:var(--fg)] py-12 md:py-16">
      <form action="/tools#report" method="get" className="mx-auto max-w-6xl px-6 grid gap-6 md:grid-cols-[1fr_auto_auto] md:items-end">
        <div>
          <h2 className="!text-white">Know your water</h2>
          <p className="mt-2 text-white/90">Your utility publishes a water report every year. Enter your ZIP to see what it measured, with the source and year.</p>
        </div>
        <label className="block">
          <span className="block text-sm font-semibold text-white mb-1">ZIP code</span>
          <input className="field md:w-56" name="zip" inputMode="numeric" maxLength={5} autoComplete="postal-code" placeholder="98402" pattern="\d{5}" required />
        </label>
        <button className="btn btn-cta">See my report</button>
      </form>
    </section>
  );
}
