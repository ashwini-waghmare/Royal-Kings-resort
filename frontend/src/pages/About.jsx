
import { Link } from "react-router-dom";
import { PageHero, PageLayout } from "../components/PageLayout";

const values = [
  ["01", "Thoughtful Hospitality", "Every detail is designed around comfort, privacy and genuine care."],
  ["02", "Timeless Elegance", "Classic architecture meets contemporary comfort in every space."],
  ["03", "Local Soul", "Our experiences celebrate regional flavours, craft and traditions."],
];

function About() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="Our Story"
        title="A Royal Escape,"
        highlight="Made Personal"
        description="A destination shaped by warm hospitality, quiet luxury and the belief that every guest deserves an unforgettable stay."
        image="https://images.unsplash.com/photo-1564501049412-61c2a3083791?q=80&w=2000"
      />
      <section className="px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-2">
          <div>
            <p className="mb-5 text-[11px] uppercase tracking-[0.45em] text-[#d6b05f]">Since 1999</p>
            <h2 className="font-serif text-4xl leading-tight md:text-6xl">Luxury with a <span className="gold-text italic">human heart.</span></h2>
          </div>
          <div className="space-y-6 text-sm leading-8 text-white/60 md:text-base">
            <p>Royal Kings Resort began with a simple idea: to create a place where refined comfort feels effortless. What started as a small family retreat has grown into one of the region's most loved luxury destinations.</p>
            <p>Today, our team brings together thoughtful service, locally inspired cuisine and beautifully considered spaces to create stays that feel both grand and deeply personal.</p>
          </div>
        </div>
      </section>
      <section className="border-y border-[#d6b05f]/15 bg-[#100f0c] px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {values.map(([number, title, text]) => (
            <article key={number} className="border border-white/10 px-8 py-10">
              <span className="gold-text font-serif text-5xl">{number}</span>
              <h3 className="mt-8 font-serif text-2xl">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-white/55">{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="px-6 py-24 text-center md:px-12">
        <h2 className="font-serif text-4xl md:text-5xl">Your story belongs here.</h2>
        <Link to="/rooms" className="gold-bg mt-8 inline-block px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#18140f]">Plan Your Stay</Link>
      </section>
    </PageLayout>
  );
}

export default About;
