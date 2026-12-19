import Navbar from "./Navbar";
import Footer from "./Footer";

export function PageHero({ eyebrow, title, highlight, description, image }) {
  return (
    <section className="relative flex min-h-[520px] items-end overflow-hidden px-6 pb-20 pt-36 md:px-12 lg:px-20">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${image}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/55 to-[#0c0b09]" />
      <div className="relative mx-auto w-full max-w-7xl">
        <p className="mb-5 text-[11px] uppercase tracking-[0.45em] text-[#d6b05f]">
          {eyebrow}
        </p>
        <h1 className="max-w-4xl font-serif text-5xl leading-none md:text-7xl">
          {title} <span className="gold-text italic">{highlight}</span>
        </h1>
        <p className="mt-7 max-w-2xl text-sm leading-8 text-white/70 md:text-base">
          {description}
        </p>
      </div>
    </section>
  );
}

export function PageLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#0c0b09] text-white">
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}
