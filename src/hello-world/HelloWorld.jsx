export default function HelloWorld() {
  const props = {
    title: "learning by doing reactjs",
  };
  return (
    <div className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8">
      <HeaderHelloWorld {...props} />
      <ParagraphHelloWorld />
    </div>
  );
}

function HeaderHelloWorld({ title = "Default value" }) {
  return (
    <>
      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-emerald-700">
        {title.toUpperCase()}
      </h1>
    </>
  );
}

function ParagraphHelloWorld() {
  const message = "Welcome to the Hello World application!";
  return (
    <p className="mt-2 text-base leading-relaxed text-stone-600">
      {message.toLowerCase()}
    </p>
  );
}
