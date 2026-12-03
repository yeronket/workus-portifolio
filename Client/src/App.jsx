import { Navbar, Home, Skills, Experience, Projects, Contact } from './components';
import { LanguageProvider } from './context/LanguageContext';

function App() {
  return (
    <LanguageProvider>
      <div className="bg-[#0a0a0a] min-h-screen font-sans text-gray-100 selection:bg-blue-500/30 relative overflow-x-hidden">
      {/* Global background gradient */}
      <div className="fixed inset-0 -z-50">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#0f0f0f] to-[#0a0a0a]" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-indigo-500/3 to-transparent rounded-full blur-3xl" />
      </div>

      <Navbar />
      <main className="relative z-10">
        <Home />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      {/* Footer */}
      <footer className="relative z-10 py-8 border-t border-white/5 bg-[#0a0a0a]/80 backdrop-blur-xl">
        <div className="mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm font-medium">
            © 2024 Worku. Built with React, Tailwind CSS, and Framer Motion.
          </p>
        </div>
      </footer>
    </div>
    </LanguageProvider>
  );
}

export default App;
