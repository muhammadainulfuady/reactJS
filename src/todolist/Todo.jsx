import { Check } from "lucide-react";

export default function Todo({ todo, isCompleted, isDeleted = false }) {
  if (isDeleted) {
    return null;
  } else {
    return (
      <div className="rounded-lg bg-white border border-stone-200 px-4 py-3 transition-colors hover:border-emerald-700 my-4">
        <li className="list-none text-sm sm:text-base font-medium text-stone-900">
          {todo}
          {isCompleted && ( 
            <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
          )}
        </li>
      </div>
    );
  }
}
