export default function Container({ children }) {
  return (
    <div>
      <header>
        <h1>Ainulfuady</h1>
      </header>

      <main>{children}</main>

      <footer>
        <p>&copy; 2026 Ainulfuady</p>
      </footer>
    </div>
  );
}
