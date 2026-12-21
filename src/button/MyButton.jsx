export default function MyButton({ text, onSmash }) {
  return (
    <button
      type="button"
      className="cursor-pointer min-h-[44px] rounded-lg border border-stone-500 bg-white px-4 py-2 text-sm font-semibold text-stone-900 transition-colors hover:bg-stone-100 active:bg-stone-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:text-base"
      onClick={onSmash}
    >
      {text}
    </button>
  );
}
