export default function Row({ id, text }) {
  return (
    <tr className="transition-colors hover:bg-stone-50">
      <td className="px-4 py-3 font-medium tabular-nums text-emerald-700">
        {id}
      </td>
      <td className="px-4 py-3 text-stone-900">{text}</td>
    </tr>
  );
}
