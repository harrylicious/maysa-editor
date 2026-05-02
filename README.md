# Maysa Editor 🌟

A modern, extensible rich-text editor for React, built on the powerful [Lexical](https://lexical.dev/) engine and beautifully styled with [Tailwind CSS 4](https://tailwindcss.com/).

Designed to be as easy to use as TinyMCE but with the performance and modularity of modern web standards.

---

## ✨ Features

- **🔤 Rich Text Formatting:** Bold, Italic, Underline, and Strikethrough.
- **🔗 Link Management:** 
    - **Manual Links:** Select text and click "Link" to add a URL.
    - **Auto-link:** Automatically converts typed URLs (e.g., `https://google.com`) into clickable links.
- **📊 Tables:** Insert and manage data with a built-in table plugin (3x3 grid by default).
- **📝 Lists:** Support for both Ordered (numbered) and Unordered (bullet) lists.
- **💻 Code Blocks:** Syntax highlighting ready with specialized code node support.
- **⏳ History:** Full Undo/Redo support out of the box.
- **💻 Source Code View:** Toggle between visual editing and raw HTML editing with real-time synchronization.
- **🎨 Tailwind Powered:** Fully responsive and styled using Tailwind CSS 4 utility classes.

---

## 🚀 Installation

Install the package via npm:

```bash
npm install maysa-editor
```

*Note: Ensure you have `react` and `react-dom` installed in your project.*

---

## 🛠 Usage

Integrating Maysa Editor into your React application is straightforward:

```tsx
import React from 'react';
import { MaysaEditor } from 'maysa-editor';

// Import the required styles
import 'maysa-editor/dist/maysa-editor.css';

const MyPage = () => {
  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Content Editor</h2>
      <MaysaEditor />
    </div>
  );
};

export default MyPage;
```

---

## 🔧 Development & Customization

If you want to contribute or customize the editor locally:

### 1. Clone and Install
```bash
git clone https://github.com/your-username/maysa-editor.git
cd maysa-editor
npm install
```

### 2. Run Development Server
This starts a Vite dev server with a demo page:
```bash
npm run dev
```

### 3. Build for Production
Generates ESM and UMD bundles in the `dist/` folder:
```bash
npm run build
```

### Project Structure
- `src/index.tsx`: Main entry point and Editor component.
- `src/plugins/`: Custom Lexical plugins (Toolbar, etc.).
- `src/styles/`: CSS and Tailwind configuration.
- `src/demo.tsx`: Development sandbox for testing.

---

## 🛠 Technical Stack

- **Framework:** [React 19](https://react.dev/)
- **Editor Engine:** [Lexical](https://lexical.dev/)
- **Build Tool:** [Vite 6](https://vitejs.dev/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)

---

## 📄 License

This project is licensed under the MIT License.
# maysa-editor
