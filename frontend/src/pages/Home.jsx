import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import StatusMessage from "../components/StatusMessage";

/* ---------------- Data ---------------- */

const stats = [
  { value: "25+", label: "Years of Hospitality" },
  { value: "120", label: "Luxury Rooms & Suites" },
  { value: "4.9", label: "Guest Rating" },
  { value: "15k+", label: "Happy Guests" },
];

const amenities = [
  {
    title: "Infinity Pool",
    text: "Temperature-controlled pool with sunset views and private cabanas.",
    icon: (
      <path d="M3 17c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1M3 21c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1M8 14V5a2 2 0 0 1 4 0M16 14V5a2 2 0 0 0-4 0M8 9h8" />
    ),
  },
  {
    title: "Royal Spa",
    text: "Ayurvedic therapies and signature rituals for complete rejuvenation.",
    icon: (
      <path d="M12 21c-4.5 0-8-3-8-7 2.5 0 5 1 8 4 3-3 5.5-4 8-4 0 4-3.5 7-8 7ZM12 18c-2-2.5-2.5-5.5 0-10 2.5 4.5 2 7.5 0 10ZM7 11c-1-2-.5-4 1-6M17 11c1-2 .5-4-1-6" />
    ),
  },
  {
    title: "Fine Dining",
    text: "Multi-cuisine restaurant crafted by award-winning chefs.",
    icon: (
      <path d="M4 3v7a3 3 0 0 0 3 3v8M7 3v7M10 3v7a3 3 0 0 1-3 3M17 21V3c-2 1-3.5 4-3.5 8 0 1.5.7 2.5 2 2.5H17" />
    ),
  },
  {
    title: "Butler Service",
    text: "Personal 24/7 butler service for every suite and villa.",
    icon: (
      <path d="M3 18h18M5 18a7 7 0 0 1 14 0M12 8V6M10 6h4M2 21h20" />
    ),
  },
];

const rooms = [
  {
    name: "Deluxe Room",
    price: "₹3,500",
    size: "320 sq.ft",
    guests: "2 Guests",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=900",
  },
  {
    name: "Premium Suite",
    price: "₹5,500",
    size: "480 sq.ft",
    guests: "3 Guests",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=900",
    featured: true,
  },
  {
    name: "Royal Suite",
    price: "₹8,000",
    size: "750 sq.ft",
    guests: "4 Guests",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=900",
  },
];

const gallery = [
  {
    src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1200",
    alt: "Resort View",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=900",
    alt: "Resort Swimming Pool",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=900",
    alt: "Resort Dining",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=900",
    alt: "Premium Suite",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=900",
    alt: "Royal Suite",
    span: "",
  },
];

const reviews = [
  {
    name: "Rahul Sharma",
    city: "Mumbai",
    review: "Beautiful property, excellent hospitality and a truly relaxing experience. Every detail felt royal.",
  },
  {
    name: "Priya Patel",
    city: "Pune",
    review: "Elegant rooms, peaceful surroundings and wonderful service throughout our stay. Will return soon!",
  },
  {
    name: "Amit Verma",
    city: "Delhi",
    review: "A memorable stay with great comfort and exceptional hospitality. The spa was outstanding.",
  },
];

/* ---------------- Helpers ---------------- */

// Fades sections in as they scroll into view.
function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function Ornament({ className = "" }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#d6b05f]" />
      <span className="h-2 w-2 rotate-45 border border-[#d6b05f]" />
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#d6b05f]" />
    </div>
  );
}

function SectionHeading({ eyebrow, title, highlight, center = true }) {
  return (
    <div className={center ? "text-center" : ""}>
      <p className="mb-5 text-[11px] uppercase tracking-[0.45em] text-[#d6b05f]">
        {eyebrow}
      </p>
      <h2 className="font-serif text-4xl leading-tight md:text-5xl lg:text-6xl">
        {title} {highlight && <span className="gold-text italic">{highlight}</span>}
      </h2>
      <Ornament className={`mt-7 ${center ? "justify-center" : ""}`} />
    </div>
  );
}

function Icon({ children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-8 w-8"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/* ---------------- Page ---------------- */

function Home() {
  const [bookingStatus, setBookingStatus] = useState({ type: "info", text: "" });

  const handleBooking = async (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setBookingStatus({ type: "info", text: "Checking availability..." });
    try {
      const result = await api.createBooking({
        checkIn: form.get("checkin"),
        checkOut: form.get("checkout"),
        guests: form.get("guests"),
      });
      setBookingStatus({ type: "success", text: result.message });
    } catch (error) {
      setBookingStatus({ type: "error", text: error.message });
    }
  };

  return (
    <div className="min-h-screen bg-[#0c0b09] text-white">
      <Navbar />

      {/* ============ Hero ============ */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 text-center">
        <div
          className="animate-slow-zoom absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2000')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-[#0c0b09]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(214,176,95,0.15),transparent_60%)]" />

        {/* Decorative frame */}
        <div className="pointer-events-none absolute inset-6 hidden border border-[#d6b05f]/20 md:block lg:inset-10" />

        <div className="relative z-10 max-w-5xl pt-24">
          <p className="mb-6 text-[11px] uppercase tracking-[0.6em] text-[#e9cf8f]">
            ★ ★ ★ ★ ★ &nbsp; Luxury Resort & Spa
          </p>

          <h1 className="mb-4 font-serif text-5xl font-medium leading-[1.05] md:text-7xl lg:text-8xl">
            Royal Kings
            <span className="gold-text block italic">Resort</span>
          </h1>

          <Ornament className="my-8 justify-center" />

          <p className="mx-auto mb-12 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            Experience luxury. Feel royal. An exquisite escape where timeless
            elegance meets warm hospitality.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/rooms"
              className="gold-bg px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#18140f]"
            >
              Book Your Stay
            </Link>
            <Link
              to="/about"
              className="border border-white/40 px-10 py-4 text-[11px] uppercase tracking-[0.3em] text-white transition hover:border-[#d6b05f] hover:text-[#d6b05f]"
            >
              Explore Resort
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
          <span className="text-[9px] uppercase tracking-[0.4em] text-white/50">Scroll</span>
          <span className="h-12 w-px animate-pulse bg-gradient-to-b from-[#d6b05f] to-transparent" />
        </div>
      </section>

      {/* ============ Booking Bar ============ */}
      <section className="relative z-20 -mt-16 px-6 md:px-12">
        <form
          onSubmit={handleBooking}
          className="gold-border mx-auto grid max-w-6xl grid-cols-1 gap-px shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] sm:grid-cols-2 lg:grid-cols-4"
        >
          {[
            { label: "Check In", type: "date", name: "checkin" },
            { label: "Check Out", type: "date", name: "checkout" },
          ].map((f) => (
            <label key={f.name} className="flex flex-col gap-2 px-7 py-6">
              <span className="text-[10px] uppercase tracking-[0.35em] text-[#d6b05f]">
                {f.label}
              </span>
              <input
                type={f.type}
                name={f.name}
                className="bg-transparent text-sm text-white/85 outline-none [color-scheme:dark]"
              />
            </label>
          ))}
          <label className="flex flex-col gap-2 px-7 py-6">
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#d6b05f]">
              Guests
            </span>
            <select
              name="guests"
              className="bg-transparent text-sm text-white/85 outline-none"
              defaultValue="2"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n} className="bg-[#141311]">
                  {n} {n === 1 ? "Adult" : "Adults"}
                </option>
              ))}
            </select>
          </label>
          <button
            type="submit"
            className="gold-bg m-3 px-8 py-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#18140f]"
          >
            Check Availability
          </button>
        </form>
        <div className="mx-auto mt-4 max-w-6xl">
          <StatusMessage type={bookingStatus.type}>{bookingStatus.text}</StatusMessage>
        </div>
      </section>

      {/* ============ Intro / Story ============ */}
      <section className="px-6 py-28 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2 lg:gap-24">
          <Reveal className="relative">
            <div className="absolute -left-4 -top-4 h-full w-full border border-[#d6b05f]/40" />
            <img
              src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1000"
              alt="Royal Kings Resort"
              className="relative h-[380px] w-full object-cover lg:h-[540px]"
            />
            <img
              src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=600"
              alt="Resort pool"
              className="absolute -bottom-10 -right-4 hidden h-48 w-48 border-[6px] border-[#0c0b09] object-cover shadow-2xl sm:block lg:h-60 lg:w-60"
            />
            <div className="gold-bg absolute -left-6 bottom-10 flex h-28 w-28 flex-col items-center justify-center text-[#18140f] shadow-2xl">
              <span className="font-serif text-4xl font-semibold leading-none">25</span>
              <span className="mt-1 text-[9px] uppercase tracking-[0.2em]">Years</span>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <SectionHeading
              eyebrow="Discover Our Story"
              title="Where Luxury Meets"
              highlight="Comfort"
              center={false}
            />
            <p className="mb-5 mt-8 max-w-xl text-sm leading-8 text-white/60 md:text-base">
              Experience a world of elegance, comfort and unforgettable
              hospitality. Royal Kings Resort offers a beautiful escape where
              luxury meets nature and every moment becomes special.
            </p>
            <p className="mb-10 max-w-xl text-sm leading-8 text-white/60 md:text-base">
              From luxurious accommodations to exceptional dining, discover the
              perfect destination for relaxation and memorable experiences.
            </p>

            <div className="mb-10 grid max-w-md grid-cols-2 gap-5">
              {["Private Villas", "Ayurvedic Spa", "Fine Dining", "Airport Transfer"].map(
                (item) => (
                  <div key={item} className="flex items-center gap-3 text-sm text-white/80">
                    <span className="h-1.5 w-1.5 rotate-45 bg-[#d6b05f]" />
                    {item}
                  </div>
                )
              )}
            </div>

            <Link
              to="/about"
              className="group inline-flex items-center gap-4 text-[11px] uppercase tracking-[0.3em] text-[#d6b05f]"
            >
              Discover More
              <span className="h-px w-10 bg-[#d6b05f] transition-all duration-500 group-hover:w-16" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============ Stats ============ */}
      <section className="grain relative border-y border-[#d6b05f]/20 bg-[#100f0c] px-6 py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 100} className="text-center">
              <p className="gold-text font-serif text-5xl md:text-6xl">{s.value}</p>
              <p className="mt-3 text-[10px] uppercase tracking-[0.35em] text-white/50">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ Rooms ============ */}
      <section className="px-6 py-28 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-16">
            <SectionHeading eyebrow="Stay In Luxury" title="Our Elegant" highlight="Rooms" />
          </Reveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {rooms.map((room, i) => (
              <Reveal key={room.name} delay={i * 150}>
                <div className="gold-border group relative h-full overflow-hidden transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-20px_rgba(214,176,95,0.35)]">
                  {room.featured && (
                    <span className="gold-bg absolute right-5 top-5 z-10 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.25em] text-[#18140f]">
                      Most Popular
                    </span>
                  )}
                  <div className="relative overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="h-[300px] w-full object-cover transition duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141311] via-transparent to-transparent" />
                  </div>

                  <div className="relative px-7 pb-8 pt-2">
                    <h3 className="mb-3 font-serif text-3xl">{room.name}</h3>
                    <div className="mb-6 flex gap-5 text-[11px] uppercase tracking-[0.2em] text-white/50">
                      <span>{room.size}</span>
                      <span className="text-[#d6b05f]">◆</span>
                      <span>{room.guests}</span>
                    </div>

                    <div className="flex items-end justify-between border-t border-[#d6b05f]/20 pt-6">
                      <p>
                        <span className="block text-[10px] uppercase tracking-[0.25em] text-white/40">
                          From
                        </span>
                        <span className="gold-text font-serif text-3xl">{room.price}</span>
                        <span className="text-xs text-white/40"> / night</span>
                      </p>
                      <Link
                        to="/rooms"
                        className="border border-[#d6b05f]/60 px-5 py-3 text-[10px] uppercase tracking-[0.25em] text-[#d6b05f] transition hover:bg-[#d6b05f] hover:text-[#18140f]"
                      >
                        Book
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              to="/rooms"
              className="group inline-flex items-center gap-4 text-[11px] uppercase tracking-[0.3em] text-[#d6b05f]"
            >
              View All Rooms
              <span className="h-px w-10 bg-[#d6b05f] transition-all duration-500 group-hover:w-16" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ Amenities ============ */}
      <section className="grain relative bg-[#100f0c] px-6 py-28 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-16">
            <SectionHeading eyebrow="Resort Facilities" title="Curated" highlight="Experiences" />
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {amenities.map((a, i) => (
              <Reveal key={a.title} delay={i * 120}>
                <div className="group h-full border border-white/10 bg-white/[0.02] px-8 py-10 text-center transition duration-500 hover:border-[#d6b05f]/60 hover:bg-[#d6b05f]/[0.04]">
                  <div className="mx-auto mb-7 flex h-20 w-20 rotate-45 items-center justify-center border border-[#d6b05f]/50 text-[#d6b05f] transition duration-500 group-hover:bg-[#d6b05f] group-hover:text-[#18140f]">
                    <span className="-rotate-45">
                      <Icon>{a.icon}</Icon>
                    </span>
                  </div>
                  <h3 className="mb-3 font-serif text-2xl">{a.title}</h3>
                  <p className="text-sm leading-7 text-white/55">{a.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ Dining ============ */}
      <section
        className="relative bg-cover bg-fixed bg-center px-6 py-32 md:px-12 lg:px-20"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2000')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c0b09] via-[#0c0b09]/90 to-[#0c0b09]/40" />
        <div className="relative mx-auto max-w-7xl">
          <Reveal className="max-w-xl">
            <SectionHeading
              eyebrow="Taste Something Special"
              title="A Fine Dining"
              highlight="Experience"
              center={false}
            />
            <p className="mb-10 mt-8 text-sm leading-8 text-white/70 md:text-base">
              Discover delicious flavours, carefully prepared dishes and a
              beautiful dining atmosphere at Royal Kings Resort — from royal
              Indian thalis to candle-lit continental evenings.
            </p>

            <div className="mb-10 grid grid-cols-3 gap-6 border-y border-[#d6b05f]/20 py-6">
              {[
                ["3", "Restaurants"],
                ["1", "Rooftop Bar"],
                ["24/7", "In-Room Dining"],
              ].map(([v, l]) => (
                <div key={l}>
                  <p className="gold-text font-serif text-3xl">{v}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/50">{l}</p>
                </div>
              ))}
            </div>

            <Link
              to="/dining"
              className="gold-bg inline-block px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#18140f]"
            >
              Explore Dining
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============ Gallery ============ */}
      <section className="px-6 py-28 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-16">
            <SectionHeading eyebrow="Explore Our Resort" title="Moments &" highlight="Memories" />
          </Reveal>

          <div className="grid auto-rows-[240px] grid-cols-1 gap-4 md:grid-cols-4">
            {gallery.map((img, i) => (
              <Reveal key={i} delay={i * 100} className={`${img.span} h-full`}>
                <div className="group relative h-full overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="h-full w-full object-cover transition duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-transparent to-transparent p-6 opacity-0 transition duration-500 group-hover:opacity-100">
                    <p className="font-serif text-xl text-[#e9cf8f]">{img.alt}</p>
                  </div>
                  <div className="pointer-events-none absolute inset-3 border border-[#d6b05f]/0 transition duration-500 group-hover:border-[#d6b05f]/60" />
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              to="/gallery"
              className="inline-block border border-[#d6b05f] px-10 py-4 text-[11px] uppercase tracking-[0.3em] text-[#d6b05f] transition hover:bg-[#d6b05f] hover:text-[#18140f]"
            >
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* ============ Testimonials ============ */}
      <section className="grain relative bg-[#100f0c] px-6 py-28 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-16">
            <SectionHeading eyebrow="Testimonials" title="What Our" highlight="Guests Say" />
          </Reveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {reviews.map((guest, i) => (
              <Reveal key={guest.name} delay={i * 150}>
                <div className="gold-border relative h-full px-8 py-10 transition duration-500 hover:-translate-y-2">
                  <span className="gold-text absolute right-7 top-2 font-serif text-8xl leading-none opacity-40">
                    &ldquo;
                  </span>
                  <p className="mb-6 text-sm tracking-[0.3em] text-[#d6b05f]">★★★★★</p>
                  <p className="min-h-[96px] font-serif text-xl italic leading-relaxed text-white/80">
                    {guest.review}
                  </p>
                  <div className="mt-8 flex items-center gap-4 border-t border-[#d6b05f]/20 pt-6">
                    <div className="gold-bg flex h-12 w-12 items-center justify-center rounded-full font-serif text-xl text-[#18140f]">
                      {guest.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-serif text-lg">{guest.name}</h3>
                      <p className="text-[10px] uppercase tracking-[0.25em] text-white/40">
                        {guest.city}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="px-6 py-28 md:px-12">
        <Reveal>
          <div
            className="relative mx-auto max-w-6xl overflow-hidden bg-cover bg-center px-8 py-24 text-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=1800')",
            }}
          >
            <div className="absolute inset-0 bg-black/75" />
            <div className="pointer-events-none absolute inset-4 border border-[#d6b05f]/50" />
            <div className="relative">
              <p className="mb-5 text-[11px] uppercase tracking-[0.45em] text-[#d6b05f]">
                Get In Touch
              </p>
              <h2 className="mb-6 font-serif text-4xl md:text-6xl">
                Plan Your <span className="gold-text italic">Royal Stay</span>
              </h2>
              <p className="mx-auto mb-10 max-w-xl text-sm leading-8 text-white/70 md:text-base">
                We would love to welcome you to Royal Kings Resort. Contact us
                and let us make your stay truly memorable.
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  to="/contact"
                  className="gold-bg px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#18140f]"
                >
                  Contact Us
                </Link>
                <Link
                  to="/rooms"
                  className="border border-white/40 px-10 py-4 text-[11px] uppercase tracking-[0.3em] text-white transition hover:border-[#d6b05f] hover:text-[#d6b05f]"
                >
                  Reserve Now
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
