import { Link } from "react-router-dom";

const columns = [
  {
    title: "Quick Links",
    links: [
      ["Home", "/"],
      ["About", "/about"],
      ["Rooms", "/rooms"],
      ["Dining", "/dining"],
    ],
  },
  {
    title: "Explore",
    links: [
      ["Gallery", "/gallery"],
      ["Contact", "/contact"],
      ["Login", "/login"],
      ["Sign Up", "/signup"],
    ],
  },
];

function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-[#080706] text-white">
      {/* Gold top line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#d6b05f] to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[700px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(214,176,95,0.12),transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-6 pb-8 pt-20 md:px-12 lg:px-20">
        {/* Brand block */}
        <div className="mb-16 flex flex-col items-center text-center">
          <span className="mb-6 flex h-14 w-14 rotate-45 items-center justify-center border border-[#d6b05f]/70">
            <span className="-rotate-45 font-serif text-2xl text-[#d6b05f]">R</span>
          </span>
          <h2 className="gold-text font-serif text-4xl tracking-[0.14em] md:text-5xl">
            ROYAL KINGS
          </h2>
          <p className="mt-2 text-[10px] tracking-[0.6em] text-white/70">RESORT &amp; SPA</p>
          <div className="mt-6 flex items-center gap-3">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#d6b05f]" />
            <span className="h-2 w-2 rotate-45 border border-[#d6b05f]" />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#d6b05f]" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 border-b border-[#d6b05f]/15 pb-14 sm:grid-cols-2 lg:grid-cols-4">
          {/* About */}
          <div>
            <h3 className="mb-6 text-[11px] uppercase tracking-[0.35em] text-[#d6b05f]">
              The Resort
            </h3>
            <p className="max-w-xs text-sm leading-7 text-white/50">
              Experience luxury, comfort and unforgettable hospitality — a
              royal escape crafted for every guest.
            </p>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-6 text-[11px] uppercase tracking-[0.35em] text-[#d6b05f]">
                {col.title}
              </h3>
              <ul className="flex flex-col gap-4">
                {col.links.map(([label, path]) => (
                  <li key={path}>
                    <Link
                      to={path}
                      className="group inline-flex items-center gap-3 text-sm text-white/55 transition hover:text-[#e9cf8f]"
                    >
                      <span className="h-px w-0 bg-[#d6b05f] transition-all duration-300 group-hover:w-4" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-[11px] uppercase tracking-[0.35em] text-[#d6b05f]">
              Contact
            </h3>
            <div className="space-y-3 text-sm leading-7 text-white/50">
              <p className="text-white/70">Ashwini Waghmare</p>
              <a className="block hover:text-[#e9cf8f]" href="tel:+919421891124">
                9421891124
              </a>
              <a className="block hover:text-[#e9cf8f]" href="mailto:ashwiniwagh050@gmail.com">
                ashwiniwagh050@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-center md:flex-row">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Royal Kings Resort. All Rights Reserved.
          </p>
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#d6b05f]/70">
            Experience Luxury · Feel Royal
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
