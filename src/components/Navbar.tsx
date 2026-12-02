import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "../lib/utils";
import { trackCtaClick } from "../lib/analytics";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300",
        scrolled
          ? "bg-[#071A1E]/90 backdrop-blur-md border-b border-white/10 py-3.5 shadow-xl"
          : "bg-transparent py-5"
      )}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Oficial Mont Finance */}
          <a href="#topo" className="flex items-center group">
            <img
              src="/brand/mont-finance-logo-menu.png?v=2"
              alt="Mont Finance"
              className="h-7 sm:h-8 w-auto object-contain transition-transform group-hover:scale-[1.02]"
            />
          </a>

          {/* Menu Central Estilo Startup / Fintech (Pílula Translúcida) */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-1 px-2 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md"
          >
            <a
              href="#grafico-100"
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/[0.07] transition-all"
            >
              Indicadores
            </a>
            <a
              href="#metodo-dape"
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/[0.07] transition-all"
            >
              Método DAPE
            </a>
            <a
              href="#niveis"
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/[0.07] transition-all"
            >
              Soluções
            </a>
            <a
              href="#faq"
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/[0.07] transition-all"
            >
              FAQ
            </a>
          </nav>

          {/* CTA Principal: Agendar Diagnóstico */}
          <div className="flex items-center">
            <a
              href="#diagnostico"
              onClick={() => trackCtaClick("navbar", "Agendar diagnóstico")}
              className="px-5 sm:px-6 py-2.5 rounded-full bg-gradient-to-r from-[#E8A33D] to-[#F5B85D] hover:from-[#D4932D] hover:to-[#E8A33D] text-[#071A1E] text-xs font-extrabold uppercase tracking-wider transition-all shadow-[0_4px_16px_rgba(232,163,61,0.3)] hover:shadow-[0_6px_22px_rgba(232,163,61,0.5)] hover:-translate-y-0.5 flex items-center gap-2"
            >
              <span>Agendar diagnóstico</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
