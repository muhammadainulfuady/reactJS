export default function Container({ children }) {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 flex flex-col px-4 py-8 sm:px-6">
      <header className="w-full max-w-2xl mx-auto pb-4 mb-8 border-b border-stone-200">
        <h1 className="text-xl font-bold tracking-tight text-stone-900">
          Ainulfuady
        </h1>
      </header>

      <main className="w-full max-w-2xl mx-auto flex-1 space-y-8">
        {children}
      </main>

      <footer className="w-full max-w-2xl mx-auto pt-6 mt-12 border-t border-stone-200 text-sm text-stone-600">
        <p>&copy; 2026 Ainulfuady</p>
      </footer>
    </div>
  );
}
