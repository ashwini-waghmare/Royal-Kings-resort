
import { useEffect, useState } from "react";
import { api } from "../api";
import { PageHero, PageLayout } from "../components/PageLayout";

function Dining() {
  const [venues, setVenues] = useState([]);

  useEffect(() => {
    api.getDining().then((data) => setVenues(data.venues)).catch(() => setVenues([]));
  }, []);

  return (
    <PageLayout>
      <PageHero eyebrow="Taste & Atmosphere" title="Dining With" highlight="Distinction" description="Discover regional ingredients, international technique and memorable settings from sunrise breakfast to candle-lit dinner." image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2000" />
      <section className="px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-3">
            {venues.map((venue) => (
              <article key={venue.name} className="group border border-white/10 bg-[#100f0c]">
                <img src={venue.image} alt={venue.name} className="h-72 w-full object-cover transition duration-700 group-hover:scale-[1.02]" />
                <div className="p-8">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#d6b05f]">{venue.cuisine}</p>
                  <h2 className="mt-3 font-serif text-3xl">{venue.name}</h2>
                  <p className="mt-4 text-sm leading-7 text-white/55">{venue.description}</p>
                  <p className="mt-6 text-xs uppercase tracking-[0.2em] text-white/40">{venue.hours}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

export default Dining;
