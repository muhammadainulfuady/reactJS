export default function SearchForm() {
  return (
    <form className="rounded-xl border border-stone-200 bg-white p-5">
      <label
        htmlFor="search-input"
        className="mb-2 block text-sm font-medium text-stone-700"
      >
        Search
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="search-input"
          type="text"
          placeholder="Type keywords..."
          name="search"
          className="min-h-[44px] flex-1 rounded-lg border border-stone-500 bg-white px-3.5 py-2 text-sm text-stone-900 placeholder:text-stone-500 focus:border-emerald-700 focus:outline-2 focus:outline-offset-0 focus:outline-emerald-700 sm:text-base"
        />
        <button
          type="submit"
          onClick={(e) => {
            e.preventDefault();
            alert("You search");
          }}
          className="cursor-pointer min-h-[44px] rounded-lg bg-emerald-700 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 active:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:text-base"
        >
          Search
        </button>
      </div>
    </form>
  );
}
