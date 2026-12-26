import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import Brand from "@/components/Brand";
import { WHATSAPP_URL } from "@/lib/constants";
import { serviceMenu } from "@/lib/serviceMenu";

const links = [
  { label: "Pricing", href: "/pricing" },
  { label: "Our work", href: "/portfolio" },
  { label: "Guides", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-md px-3 py-2 text-[0.95rem] font-medium hover:bg-secondary ${isActive ? "text-primary" : ""}`;

export default function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [dark, setDark] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  useEffect(() => { setOpen(false); setMenu(false); }, [pathname]);
  useEffect(() => {
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !menuRef.current?.contains(event.target as Node)) setMenu(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", close); };
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const themeButton = (
    <button type="button" onClick={toggleTheme} className="grid h-11 w-11 place-items-center rounded-md hover:bg-secondary" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>
      {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <nav className="wrap flex h-[4.5rem] items-center justify-between gap-4" aria-label="Main">
        <Brand />
        <div className="hidden items-center lg:flex">
          <div ref={menuRef}>
            <button type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="services-menu" className="flex items-center gap-1 rounded-md px-3 py-2 text-[0.95rem] font-medium hover:bg-secondary">
              Services <ChevronDown className={`h-4 w-4 transition-transform ${menu ? "rotate-180" : ""}`} />
            </button>
            {/* Always in the page so search engines can follow these links. */}
            <div id="services-menu" className={`absolute inset-x-0 top-full border-b border-border bg-background shadow-lg ${menu ? "" : "hidden"}`}>
              <div className="wrap grid grid-cols-6 gap-6 py-8">
                {serviceMenu.map((group) => (
                  <div key={group.title}>
                    <p className="font-display text-base font-bold">{group.title}</p>
                    <ul className="mt-2">
                      {group.items.map((item) => <li key={item.path}><Link to={item.path} className="block py-1.5 text-[0.95rem] text-muted-foreground hover:text-primary hover:underline">{item.label}</Link></li>)}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="border-t border-border bg-muted"><div className="wrap py-3"><Link to="/services" className="link text-[0.95rem]">See all services</Link></div></div>
            </div>
          </div>
          {links.map((link) => <NavLink key={link.href} to={link.href} className={linkClass}>{link.label}</NavLink>)}
        </div>
        <div className="hidden items-center gap-2 lg:flex">
          {themeButton}
          <Link to="/order" className="btn-main !min-h-11 !px-5 text-[0.95rem]">Get a quote</Link>
        </div>
        <div className="flex items-center lg:hidden">
          {themeButton}
          <button type="button" className="grid h-11 w-11 place-items-center rounded-md hover:bg-secondary" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}>{open ? <X /> : <Menu />}</button>
        </div>
      </nav>
      {open && (
        <div className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border bg-background lg:hidden">
          <div className="wrap py-4">
            <details className="group border-b border-border">
              <summary className="flex min-h-12 items-center justify-between text-lg font-semibold">Services <ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" /></summary>
              <div className="grid grid-cols-2 gap-x-5 gap-y-5 pb-5 pt-1">
                {serviceMenu.map((group) => (
                  <div key={group.title}>
                    <p className="font-semibold">{group.title}</p>
                    {group.items.map((item) => <Link key={item.path} to={item.path} className="block py-2 text-[0.95rem] text-muted-foreground">{item.label}</Link>)}
                  </div>
                ))}
              </div>
            </details>
            {links.map((link) => <Link key={link.href} to={link.href} className="flex min-h-12 items-center border-b border-border text-lg font-semibold">{link.label}</Link>)}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Link to="/order" className="btn-main !px-3">Get a quote</Link>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-line !px-3">WhatsApp</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
