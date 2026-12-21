export default function Toolbar({ onClick }) {
  return (
    <div className="bg-amber-100">
      <button onClick={onClick}>First</button>
      <button onClick={onClick}>Second</button>
    </div>
  );
}
