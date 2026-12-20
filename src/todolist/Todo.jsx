export default function Todo({ todo, isCompleted }) {
  if (isCompleted) {
    return (
      <div>
        <li>
          <del>{todo}</del>
        </li>
      </div>
    );
  } else {
    return (
      <div>
        <li>{todo}</li>
      </div>
    );
  }
}
