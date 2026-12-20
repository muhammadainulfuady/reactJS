export default function AlertButton({ message, text = "Default Button" }) {
  function handleClick() {
    alert(message);
  }

  return (
    <button
      className="cursor-pointer rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 sm:text-base"
      onClick={handleClick}
    >
      {text}
    </button>
  );
}
