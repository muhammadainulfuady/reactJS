import Todo from "./Todo.jsx";
export default function TodoList() {
  const condition = true;
  const todos = [
    "belajar react",
    "belajar rust",
    "Learn golang",
    "Learn docker",
  ];
  if (condition) {
    return (
      <ul className="space-y-3">
        {todos.map((todo, index) => (
          <Todo key={index} todo={todo} isCompleted={index % 2 === 0} />
        ))}
      </ul>
    );
  } else {
    return (
      <ul className="space-y-3">
        <Todo todo="belajar react" isCompleted={true} />
        <Todo todo="belajar rust" isCompleted={false} />
        <Todo todo="Learn golang" isCompleted={true} />
        <Todo todo="Learn docker" isCompleted={false} />
      </ul>
    );
  }
}
