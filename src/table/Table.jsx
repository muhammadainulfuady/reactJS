import Row from "./Row";

export default function Table() {
  return (
    <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
      <table className="w-full border-collapse text-left text-sm sm:text-base">
        <thead className="border-b border-stone-200 bg-stone-100 text-xs font-semibold text-stone-700">
          <tr>
            <th scope="col" className="w-20 px-4 py-3">
              ID
            </th>
            <th scope="col" className="px-4 py-3">
              Text
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-200">
          <Row id="1" text="Row 1" />
          <Row id="2" text="Row 2" />
          <Row id="3" text="Row 3" />
        </tbody>
      </table>
    </div>
  );
}
