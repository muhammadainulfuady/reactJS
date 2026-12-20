export default function MyButton({ text, onSmash }) {
  return (
    <button
      className="cursor-pointer rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 sm:text-base"
      onClick={onSmash}
    >
      {text}
    </button>
  );
}
