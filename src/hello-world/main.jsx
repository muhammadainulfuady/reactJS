import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../App.css";
import HelloWorld from "./HelloWorld.jsx";
import Container from "./Container.jsx";
import TodoList from "../todolist/TodoList.jsx";
import Table from "../table/Table.jsx";
import AlertButton from "../button/AlertButton.jsx";
import MyButton from "../button/MyButton.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Container>
      <HelloWorld />
      <TodoList />
      <Table />
      <AlertButton text="Click me" message="You click me" />
      <AlertButton text="Click you" message="You click you" />
      <MyButton text="Smash meeee" onSmash={() => alert("You smash me!")} />
      <MyButton text="Hit meeee" onSmash={() => alert("You hit me")} />
    </Container>
  </StrictMode>,
);
