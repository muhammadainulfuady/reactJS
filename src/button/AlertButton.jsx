export default function AlertButton({ message, text = "Default Button" }) {
  function handleClick() {
    alert(message);
  }

  return (
    <button
      type="button"
      className="cursor-pointer min-h-[44px] rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 active:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:text-base"
      onClick={handleClick}
    >
      {text}
    </button>
  );
}
