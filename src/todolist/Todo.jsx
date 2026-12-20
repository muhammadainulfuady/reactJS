export default function Todo({ todo, isCompleted, isDeleted = true }) {
  if (isDeleted) {
    return null;
  }
  if (isCompleted) {
    return (
      <div className="rounded-lg bg-stone-100 border border-stone-200 px-4 py-3">
        <li className="list-none text-sm sm:text-base text-stone-600">
          <del className="decoration-stone-500">{todo}</del>
        </li>
      </div>
    );
  } else {
    return (
      <div className="rounded-lg bg-white border border-stone-200 px-4 py-3 transition-colors hover:border-emerald-700">
        <li className="list-none text-sm sm:text-base font-medium text-stone-900">
          {todo}
        </li>
      </div>
    );
  }
}
