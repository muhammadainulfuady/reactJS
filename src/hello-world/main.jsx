import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../App.css";
import HelloWorld from "./HelloWorld.jsx";
import Container from "./Container.jsx";
import TodoList from "../todolist/TodoList.jsx";
import Table from "../table/Table.jsx";
import AlertButton from "../button/AlertButton.jsx";
import MyButton from "../button/MyButton.jsx";
import Toolbar from "../button/Toolbar.jsx";
import SearchForm from "../form/SearchForm.jsx";
import SayHelloForm from "../form/SayHelloForm.jsx";
import Counter from "../form/Counter.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Container>
      <HelloWorld />
      <TodoList />
      <Table />

      <div className="flex flex-wrap gap-3">
        <AlertButton text="Click me" message="You click me" />
        <AlertButton text="Click you" message="You click you" />

        <MyButton text="Smash meeee" onSmash={() => alert("You smash me!")} />
        <MyButton text="Hit meeee" onSmash={() => alert("You hit me")} />
      </div>

      <Toolbar
        onClick={(e) => (
          e.stopPropagation(),
          alert("Pokoknya antara first dan second")
        )}
      />

      <SearchForm />

      <SayHelloForm />

      <Counter />
      <Counter />
    </Container>
  </StrictMode>,
);
