"use client";
import { useSyncExternalStore } from "react";
import { useTranslation } from "react-i18next";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/src/ui/button";
import { useSiteStore } from "@/src/store/DemoStore/demoStore";
import Logo from "@/src/components/Logo/Logo";
import { siteNavigation } from "@/src/utils/navigation";
const subscribe = (cb) => {
  window.addEventListener("scroll", cb, { passive: true });
  return () => window.removeEventListener("scroll", cb);
};
export default function Header({ c, locale }) {
  const { i18n } = useTranslation();
  const open = useSiteStore((s) => s.setDemoOpen);
  const fixed = useSyncExternalStore(
    subscribe,
    () => window.scrollY > 160,
    () => false,
  );
  const skip = {
    ru: "Перейти к содержимому",
    en: "Skip to content",
    kk: "Мазмұнға өту",
  }[locale];
  return (
    <>
      <a href="#main" className="skip-link">
        {skip}
      </a>
      <div id="top" />
      <header
        className={`site-header wrap ${fixed ? "site-header-scrolled" : ""}`}
      >
        <Logo />
        <nav className="site-nav" aria-label={c.menu}>
          {siteNavigation(c).map((item) => (
            <a key={item.id} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="site-actions">
          <div className="site-languages" aria-label="Language">
            {["ru", "en", "kk"].map((lang) => (
              <button
                key={lang}
                type="button"
                lang={lang}
                aria-pressed={locale === lang}
                onClick={() => i18n.changeLanguage(lang)}
              >
                {lang === "kk" ? "KZ" : lang.toUpperCase()}
              </button>
            ))}
          </div>
          <Button className="primary-btn" onClick={() => open(true)}>
            {c.demo}
            <ArrowUpRight aria-hidden="true" />
          </Button>
        </div>
      </header>
    </>
  );
}

// "use client";
// import { useState, useSyncExternalStore } from "react";
// import { useTranslation } from "react-i18next";
// import { ArrowUpRight, Menu } from "lucide-react";
// import { Button } from "@/src/ui/button";
// import { useSiteStore } from "@/src/store/DemoStore/demoStore";
// import Logo from "@/src/components/Logo/Logo";
// const navIds = ["technology", "app", "progress", "team", "contact"];
// function subscribeScroll(cb) {
//   window.addEventListener("scroll", cb, { passive: true });
//   return () => window.removeEventListener("scroll", cb);
// }
// export default function Header({ c, locale }) {
//   const { i18n: translation } = useTranslation();
//   const { setDemoOpen } = useSiteStore();
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const fixed = useSyncExternalStore(
//     subscribeScroll,
//     () => window.scrollY > 160,
//     () => false
//   );
//   function languagePicker() {
//     return (
//       <div className="languages" aria-label="Language">
//         {["ru", "en", "kk"].map((l) => (
//           <button
//             key={l}
//             lang={l}
//             aria-pressed={locale === l}
//             onClick={() => translation.changeLanguage(l)}
//           >
//             {l === "kk" ? "KZ" : l.toUpperCase()}
//           </button>
//         ))}
//       </div>
//     );
//   }
//   function header(compact = false) {
//     return (
//       <>
//         <Logo />
//         {!compact && (
//           <nav className="desktop-nav">
//             <a href="#saqtau-dr">Saqtau Dr.</a>
//             {c.nav.map((n, i) => (
//               <a
//                 href={navIds[i] == "contact" ? "/support" : `#${navIds[i]}`}
//                 key={n}
//               >
//                 {n}
//               </a>
//             ))}
//           </nav>
//         )}
//         <div className="header-actions">
//           {languagePicker()}
//           <Button
//             className="primary-btn header-demo"
//             onClick={() => setDemoOpen(true)}
//           >
//             {c.demo}
//             <ArrowUpRight />
//           </Button>
//           {!compact && (
//             <Button
//               variant="ghost"
//               size="icon"
//               className="mobile-menu"
//               aria-label={c.menu}
//               aria-expanded={mobileOpen}
//               onClick={() => setMobileOpen(!mobileOpen)}
//             >
//               <Menu />
//             </Button>
//           )}
//         </div>
//       </>
//     );
//   }
//   return (
//     <>
//       <a href="#main" className="skip-link">
//         {locale === "en"
//           ? "Skip to content"
//           : locale === "kk"
//           ? "Мазмұнға өту"
//           : "Перейти к содержимому"}
//       </a>
//       <div id="top" />
//       <header className="main-header wrap">{header()}</header>
//       {mobileOpen && (
//         <nav className="mobile-nav">
//           <a href="#saqtau-dr">Saqtau Dr.</a>
//           {c.nav.map((n, i) => (
//             <a
//               href={navIds[i] == "contact" ? "/support" : `#${navIds[i]}`}
//               key={n}
//               onClick={() => setMobileOpen(false)}
//             >
//               {n}
//               <ArrowUpRight size={18} />
//             </a>
//           ))}
//         </nav>
//       )}
//       {fixed && <header className="floating-header">{header(true)}</header>}
//     </>
//   );
// }
