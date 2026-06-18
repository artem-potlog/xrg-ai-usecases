import { Link, NavLink, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import UseCasePage from "./pages/UseCasePage";
import ToolsPage from "./pages/ToolsPage";

export default function App() {
  return (
    <div className="min-h-full bg-bg text-text">
      <header className="border-b border-border bg-panel/60 backdrop-blur sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-accent-2 grid place-items-center font-bold text-white text-sm">
              A
            </div>
            <div className="leading-tight">
              <div className="font-semibold text-white tracking-tight">
                Company ABC · AI Workflow Simulations
              </div>
              <div className="text-xs text-muted">
                Internal preview · editable baseline
              </div>
            </div>
          </Link>
          <nav className="text-sm hidden sm:flex gap-5 items-center">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? "text-white" : "text-muted hover:text-white transition"
              }
            >
              Use cases
            </NavLink>
            <NavLink
              to="/tools"
              className={({ isActive }) =>
                isActive ? "text-white" : "text-muted hover:text-white transition"
              }
            >
              Tools
            </NavLink>
            <a
              href="https://zbcwwz7vf9nnj2dxzi90p-preview-4200.runable.site/"
              target="_blank"
              rel="noreferrer"
              className="text-muted hover:text-white transition"
            >
              Original ↗
            </a>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/uc/:id" element={<UseCasePage />} />
          <Route path="/tools" element={<ToolsPage />} />
        </Routes>
      </main>

      <footer className="border-t border-border-soft mt-16">
        <div className="max-w-7xl mx-auto px-6 py-6 text-xs text-muted flex flex-wrap gap-2 justify-between">
          <span>
            Content lives in <code className="text-white/90">src/data/useCases.ts</code> — edit freely.
          </span>
        </div>
      </footer>
    </div>
  );
}
