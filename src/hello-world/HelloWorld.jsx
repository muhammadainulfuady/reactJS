export default function HelloWorld() {
  const props = {
    title: "Hello world",
  };
  return (
    <div>
      <HeaderHelloWorld {...props} />
      <ParagraphHelloWorld />
    </div>
  );
}

function HeaderHelloWorld({ title = "Default value" }) {
  return (
    <>
      <h1>{title.toUpperCase()}</h1>
    </>
  );
}

function ParagraphHelloWorld() {
  const message = "Welcome to the Hello World application!";
  return <p>{message.toLowerCase()}</p>;
}
