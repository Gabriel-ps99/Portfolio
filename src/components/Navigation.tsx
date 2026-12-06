import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useLanguage } from "../i18n/LanguageContext";
import { WhatsAppButton } from "./WhatsAppButton";

export function Navigation({ ready }: { ready: boolean }) {
  const { lang, t, toggle } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  // Depois de rolar, o menu ganha fundo para o conteúdo não passar por baixo do texto.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : { y: -100, opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 text-white transition-[background-color,backdrop-filter,border-color] duration-300 border-b md:px-12 md:py-5 ${
        scrolled
          ? "bg-[#030303]/92 backdrop-blur-md border-white/10"
          : "bg-transparent border-transparent"
      }`}
    >
      <a href="#top" className="font-display text-base md:text-xl font-bold tracking-tighter uppercase whitespace-nowrap">
        Gabriel Silva
      </a>

      <nav className="hidden md:flex items-center gap-10 text-sm font-medium tracking-wide">
        <a href="#about" className="hover:opacity-60 transition-opacity">{t.nav.about}</a>
        <a href="#skills" className="hover:opacity-60 transition-opacity">{t.nav.skills}</a>
        <a href="#projects" className="hover:opacity-60 transition-opacity">{t.nav.projects}</a>
        <a href="#experience" className="hover:opacity-60 transition-opacity">{t.nav.experience}</a>
      </nav>

      <div className="flex items-center gap-1 md:gap-3">
        <button
          type="button"
          onClick={toggle}
          aria-label={lang === "pt" ? "Switch to English" : "Mudar para português"}
          className="text-sm font-medium uppercase tracking-widest whitespace-nowrap px-2 py-2.5 md:px-3 hover:opacity-60 transition-opacity"
        >
          <span className={lang === "pt" ? "" : "opacity-40"}>PT</span>
          <span className="opacity-40"> / </span>
          <span className={lang === "en" ? "" : "opacity-40"}>EN</span>
        </button>

        <WhatsAppButton className="text-xs md:text-sm font-medium uppercase tracking-wider md:tracking-widest whitespace-nowrap border border-white/20 px-4 md:px-5 py-2.5 rounded-full hover:bg-white hover:text-black transition-colors duration-300">
          {t.nav.whatsapp}
        </WhatsAppButton>
      </div>
    </motion.header>
  );
}
