import Todo from "./Todo.jsx";
export default function TodoList() {
  const todos = ["belajar react", "belajar rust", "Learn golang", "Learn docker"];
  return (
    <ul>
      {todos.map((todo, index) => (
        <Todo key={index} todo={todo} isCompleted={index % 2 === 0} />
      ))}
    </ul>
  );
}
