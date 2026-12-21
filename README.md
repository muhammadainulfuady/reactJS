# Belajar React Dasar

Repository latihan untuk mempelajari konsep dasar React dengan Vite dan Tailwind CSS.

## Teknologi yang Digunakan

- **React 19** (`react`, `react-dom`)
- **Vite** (`vite`, `@vitejs/plugin-react`)
- **Tailwind CSS v4** (`tailwindcss`, `@tailwindcss/vite`)
- **Lucide React** (`lucide-react`) untuk ikon
- **ESLint** (`eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

## Struktur Latihan (`src/`)

- `src/hello-world/`: Komponen dasar, JSX, layout `Container`, dan prop `children` (`HelloWorld.jsx`, `Container.jsx`, `main.jsx`)
- `src/todolist/`: Rendering list dengan `.map()`, `key`, spread props, dan conditional rendering (`TodoList.jsx`, `Todo.jsx`)
- `src/table/`: Komponen tabel dan pemisahan baris (`Table.jsx`, `Row.jsx`)
- `src/button/`: Event handling `onClick`, custom handler props, dan event propagation (`AlertButton.jsx`, `MyButton.jsx`, `Toolbar.jsx`)
- `src/form/`: Event handling pada form dengan `e.preventDefault()` (`SearchForm.jsx`)

## Halaman yang Tersedia

- `/`: Entry bawaan (`index.html` -> `src/main.jsx`)
- `/hello-world.html`: Halaman latihan komponen React dasar (`hello-world.html` -> `src/hello-world/main.jsx`)

## Perintah Menjalankan

```bash
# Install dependencies
npm install

# Jalankan server development
npm run dev

# Cek lint
npm run lint

# Build untuk produksi
npm run build

# Preview hasil build
npm run preview
```
