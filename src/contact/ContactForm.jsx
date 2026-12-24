import { useImmer } from "use-immer";

const initialData = {
  name: "",
  message: "",
};

export default function ContactForm() {
  const [contact, setContact] = useImmer(initialData);

  function handleChangeName(e) {
    setContact((contact) => {
      contact.name = e.target.value;
    });
  }
  function handleChangeMessage(e) {
    setContact((contact) => {
      contact.message = e.target.value;
    });
  }

  return (
    <div className="min-h-screen bg-stone-50 px-4 py-10 text-stone-900 sm:px-6">
      <main className="mx-auto w-full max-w-xl space-y-6">
        <section className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8">
          <h1 className="text-2xl font-bold tracking-tight text-emerald-700">
            Contact Form
          </h1>
          <form className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-sm font-medium text-stone-700"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                placeholder="Your Name"
                onChange={handleChangeName}
                value={contact.name}
                className="min-h-[44px] w-full rounded-lg border border-stone-500 bg-white px-3.5 py-2 text-sm text-stone-900 placeholder:text-stone-500 focus:border-emerald-700 focus:outline-2 focus:outline-offset-0 focus:outline-emerald-700 sm:text-base"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-sm font-medium text-stone-700"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={3}
                placeholder="Write your message..."
                onChange={handleChangeMessage}
                value={contact.message}
                className="w-full rounded-lg border border-stone-500 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-500 focus:border-emerald-700 focus:outline-2 focus:outline-offset-0 focus:outline-emerald-700 sm:text-base"
              />
            </div>
          </form>
        </section>

        <section className="rounded-xl border border-stone-200 bg-stone-100 p-6">
          <h2 className="text-base font-semibold text-stone-900">
            Contact Detail
          </h2>
          <dl className="mt-3 space-y-2 text-sm sm:text-base">
            <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
              <dt className="shrink-0 font-medium text-stone-600 sm:w-24">
                Name
              </dt>
              <dd className="break-words text-stone-900">
                {contact.name || "Not entered yet"}
              </dd>
            </div>
            <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
              <dt className="shrink-0 font-medium text-stone-600 sm:w-24">
                Message
              </dt>
              <dd className="break-words whitespace-pre-wrap text-stone-900">
                {contact.message || "Not entered yet"}
              </dd>
            </div>
          </dl>
        </section>
      </main>
    </div>
  );
}
