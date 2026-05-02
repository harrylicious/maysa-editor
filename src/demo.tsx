import React from 'react';
import ReactDOM from 'react-dom/client';
import { MaysaEditor } from './index';

const FeatureCard = ({ icon, title, description }: { icon: string; title: string; description: string }) => (
  <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group hover:-translate-y-1">
    <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
    <p className="text-gray-600 leading-relaxed text-sm">
      {description}
    </p>
  </div>
);

const App = () => {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 selection:bg-indigo-100 pb-20">
      {/* Abstract Background Elements */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-indigo-200/30 blur-[120px] rounded-full" />
        <div className="absolute top-[20%] -right-[10%] w-[35%] h-[35%] bg-purple-200/30 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-5xl mx-auto px-6 pt-16">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-indigo-600 uppercase bg-indigo-50 rounded-full border border-indigo-100">
            Powered by Lexical Engine
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-gray-800 to-indigo-900">
            Maysa Editor
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            A premium, extensible rich-text editing experience for local pride brands and modern developers.
          </p>
        </div>

        {/* Editor Wrapper */}
        <div className="bg-white rounded-3xl shadow-2xl shadow-indigo-100/50 border border-gray-200 p-2 md:p-4 mb-24 transition-all duration-500 hover:shadow-indigo-200/60">
          <MaysaEditor />
        </div>

        {/* Feature Heading & Grid */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Key Features
            </h2>
            <div className="h-1.5 w-20 bg-indigo-600 mx-auto rounded-full" />
            <p className="mt-6 text-gray-500 max-w-xl mx-auto italic text-center">
              "Simple enough for casual users, powerful enough for power users."
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon="⚡" 
              title="Lexical Engine" 
              description="Built on Meta's high-performance editor engine for maximum reliability and accessibility."
            />
            <FeatureCard 
              icon="🛠️" 
              title="Rich Formatting" 
              description="Full support for Bold, Italic, Tables, Lists, and Links with intuitive shortcuts."
            />
            <FeatureCard 
              icon="👁️" 
              title="Live HTML View" 
              description="Toggle between visual editing and raw source code with instant two-way synchronization."
            />
            <FeatureCard 
              icon="🎨" 
              title="Tailwind Ready" 
              description="Styling is entirely mobile-first and powered by the latest Tailwind CSS 4 utility classes."
            />
            <FeatureCard 
              icon="📦" 
              title="Modular Plugins" 
              description="Easily extend functionality with Lexical's plugin-based architecture."
            />
            <FeatureCard 
              icon="🔄" 
              title="History Sync" 
              description="Robust Undo/Redo implementation that keeps focus and editor state in perfect harmony."
            />
          </div>
        </div>

        {/* Footer info */}
        <div className="mt-32 text-center border-t border-gray-200 pt-12">
          <p className="text-gray-400 text-sm">
            Maysa Editor Demo • Created for Advanced CMS Workflows
          </p>
        </div>
      </div>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
