export default function Footer() {
  return (
    <footer className="py-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary-600/20 border border-primary-500/30 flex items-center justify-center">
            <span className="font-mono text-primary-400 text-xs font-bold">
              R
            </span>
          </div>
          <span className="font-syne font-bold text-white text-sm">
            <span className="text-primary-400">M.</span>Rhomaedi
          </span>
        </div>
        <p className="font-mono text-slate-600 text-xs text-center">
          {"//"} Built with · Designed & Developed by Muhammad Rhomaedi
        </p>
        <p className="font-mono text-slate-700 text-xs">
          © 2025 All rights reserved
        </p>
      </div>
    </footer>
  );
}
