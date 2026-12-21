export default function Toolbar({ onClick }) {
  return (
    <div
      onClick={onClick}
      className="flex flex-wrap items-center gap-3 rounded-xl border border-stone-200 bg-stone-100 p-4"
    >
      <button
        type="button"
        onClick={onClick}
        className="cursor-pointer min-h-[44px] rounded-lg border border-stone-500 bg-white px-4 py-2 text-sm font-medium text-stone-900 transition-colors hover:border-emerald-700 hover:bg-stone-50 active:bg-stone-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        First
      </button>
      <button
        type="button"
        onClick={onClick}
        className="cursor-pointer min-h-[44px] rounded-lg border border-stone-500 bg-white px-4 py-2 text-sm font-medium text-stone-900 transition-colors hover:border-emerald-700 hover:bg-stone-50 active:bg-stone-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        Second
      </button>
    </div>
  );
}
