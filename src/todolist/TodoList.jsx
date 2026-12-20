import Todo from "./Todo.jsx";
export default function TodoList() {
  const todos = [
    {
      todo: "Learn React Basics",
      isCompleted: true,
    },
    {
      todo: "Practice JSX & Props",
      isCompleted: true,
    },
    {
      todo: "Build TodoList Component",
      isCompleted: false,
    },
    {
      todo: "Style UI with Tailwind CSS",
      isCompleted: true,
    },
    {
      todo: "Explore Conditional Rendering",
      isCompleted: false,
    },
    {
      todo: "Learn React Hooks (useState)",
      isCompleted: false,
    },
  ];
  return (
    <>
      <ul>
        {todos.map((todo, index) => (
          <Todo key={index} {...todo} />
        ))}
      </ul>
    </>
  );
}
