export default function SayHelloForm() {
  function handleClick(e) {
    e.preventDefault();
    const name = document.getElementById("input_name").value;
    document.getElementById("text_hello").innerText = `Hello ${name}`;
  }
  return (
    <div className="space-y-4 rounded-xl border border-stone-200 bg-white p-5">
      <form>
        <label
          htmlFor="input_name"
          className="mb-2 block text-sm font-medium text-stone-700"
        >
          Name
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id="input_name"
            type="text"
            placeholder="Your Name"
            className="min-h-[44px] flex-1 rounded-lg border border-stone-500 bg-white px-3.5 py-2 text-sm text-stone-900 placeholder:text-stone-500 focus:border-emerald-700 focus:outline-2 focus:outline-offset-0 focus:outline-emerald-700 sm:text-base"
          />
          <button
            type="submit"
            onClick={handleClick}
            className="cursor-pointer min-h-[44px] rounded-lg bg-emerald-700 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 active:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:text-base"
          >
            Say Hello
          </button>
        </div>
      </form>
      <h1
        id="text_hello"
        className="border-t border-stone-200 pt-3 text-xl font-semibold tracking-tight text-emerald-700"
      >
        Hello World
      </h1>
    </div>
  );
}
