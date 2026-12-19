
import { useEffect, useState } from "react";
import { api } from "../api";
import { PageHero, PageLayout } from "../components/PageLayout";

function Gallery() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.getGallery().then((data) => setItems(data.gallery)).catch(() => setItems([]));
  }, []);

  return (
    <PageLayout>
      <PageHero eyebrow="Moments at Royal Kings" title="See The" highlight="Experience" description="A glimpse of the spaces, flavours and quiet moments that make every stay distinct." image="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=2000" />
      <section className="px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 md:grid-cols-3">
          {items.map((item, index) => (
            <figure key={item.src} className={`group relative overflow-hidden ${index === 0 ? "md:col-span-2 md:row-span-2" : ""}`}>
              <img src={item.src} alt={item.alt} className={`w-full object-cover transition duration-700 group-hover:scale-105 ${index === 0 ? "h-[620px]" : "h-[300px]"}`} />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-6 pb-5 pt-16 text-sm uppercase tracking-[0.25em] text-white/80">{item.alt}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}

export default Gallery;
