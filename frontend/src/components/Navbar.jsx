import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Rooms", "/rooms"],
  ["Dining", "/dining"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"],
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Navbar becomes solid with a gold line once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || isOpen;

  return (
    <nav
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        solid
          ? "border-b border-[#d6b05f]/25 bg-[#0c0b09]/90 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.9)] backdrop-blur-md"
          : "border-b border-white/10 bg-gradient-to-b from-black/50 to-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1440px] items-center justify-between px-6 transition-all duration-500 md:px-12 lg:px-20 ${
          solid ? "py-4" : "py-7"
        }`}
      >
        {/* Logo */}
        <Link to="/" className="group flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <span className="flex h-10 w-10 rotate-45 items-center justify-center border border-[#d6b05f]/70 transition duration-500 group-hover:bg-[#d6b05f]">
            <span className="-rotate-45 font-serif text-lg text-[#d6b05f] transition duration-500 group-hover:text-[#18140f]">
              R
            </span>
          </span>
          <span className="leading-none">
            <span className="gold-text block font-serif text-xl tracking-[0.14em]">
              ROYAL KINGS
            </span>
            <span className="mt-1 block text-[8px] tracking-[0.5em] text-white/80">
              RESORT &amp; SPA
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 lg:flex">
          {links.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              className={({ isActive }) =>
                `group relative py-2 text-[10px] uppercase tracking-[0.25em] transition ${
                  isActive ? "text-[#e9cf8f]" : "text-white/70 hover:text-[#e9cf8f]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {label}
                  <span
                    className={`absolute -bottom-0.5 left-1/2 h-px -translate-x-1/2 bg-[#d6b05f] transition-all duration-500 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* CTA */}
        <Link
          to="/rooms"
          className="gold-bg hidden px-7 py-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#18140f] md:block"
        >
          Book Your Stay
        </Link>

        {/* Mobile toggle */}
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center border border-[#d6b05f]/50 text-[#d6b05f] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="relative h-4 w-5">
            <span
              className={`absolute left-0 top-0 h-px w-5 bg-current transition ${
                isOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[7px] h-px w-5 bg-current transition ${
                isOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[14px] h-px w-5 bg-current transition ${
                isOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`absolute left-0 top-full w-full border-b border-[#d6b05f]/25 bg-[#0c0b09]/97 px-6 py-10 backdrop-blur-lg transition duration-300 md:hidden ${
          isOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <div className="flex flex-col items-center gap-6">
          {links.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              className={({ isActive }) =>
                `font-serif text-2xl tracking-wide ${
                  isActive ? "gold-text italic" : "text-white/80"
                }`
              }
              onClick={() => setIsOpen(false)}
            >
              {label}
            </NavLink>
          ))}
          <span className="my-1 h-px w-16 bg-gradient-to-r from-transparent via-[#d6b05f] to-transparent" />
          <Link
            to="/rooms"
            className="gold-bg px-10 py-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#18140f]"
            onClick={() => setIsOpen(false)}
          >
            Book Your Stay
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
