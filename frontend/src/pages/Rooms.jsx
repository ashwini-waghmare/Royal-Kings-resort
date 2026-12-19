
import { useEffect, useState } from "react";
import { api } from "../api";
import { PageHero, PageLayout } from "../components/PageLayout";
import StatusMessage from "../components/StatusMessage";

function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [status, setStatus] = useState({ type: "info", text: "" });
  const [booking, setBooking] = useState({ checkIn: "", checkOut: "", guests: "2", roomId: "" });

  useEffect(() => {
    api.getRooms().then((data) => setRooms(data.rooms)).catch((error) => setStatus({ type: "error", text: error.message }));
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    setStatus({ type: "info", text: "Checking availability..." });
    try {
      const result = await api.createBooking({ ...booking, name: "Website enquiry", email: "guest@website.local" });
      setStatus({ type: "success", text: result.message });
    } catch (error) {
      setStatus({ type: "error", text: error.message });
    }
  };

  return (
    <PageLayout>
      <PageHero eyebrow="Accommodation" title="Rooms Made for" highlight="Unwinding" description="Rest in considered spaces where elegant details, generous comfort and attentive service come together." image="https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2000" />
      <section className="px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 grid gap-8 border border-[#d6b05f]/25 bg-[#100f0c] p-6 md:grid-cols-5 md:p-8">
            <form onSubmit={submit} className="contents">
              {["checkIn", "checkOut"].map((name) => (
                <label key={name} className="text-[10px] uppercase tracking-[0.25em] text-[#d6b05f]">{name === "checkIn" ? "Check in" : "Check out"}
                  <input required type="date" value={booking[name]} onChange={(e) => setBooking({ ...booking, [name]: e.target.value })} className="mt-3 w-full border-b border-white/20 bg-transparent py-3 text-sm text-white [color-scheme:dark]" />
                </label>
              ))}
              <label className="text-[10px] uppercase tracking-[0.25em] text-[#d6b05f]">Guests
                <select value={booking.guests} onChange={(e) => setBooking({ ...booking, guests: e.target.value })} className="mt-3 w-full border-b border-white/20 bg-transparent py-3 text-sm text-white"><option className="bg-[#141311]" value="2">2 Guests</option><option className="bg-[#141311]" value="4">4 Guests</option><option className="bg-[#141311]" value="6">6 Guests</option></select>
              </label>
              <label className="text-[10px] uppercase tracking-[0.25em] text-[#d6b05f]">Room
                <select value={booking.roomId} onChange={(e) => setBooking({ ...booking, roomId: e.target.value })} className="mt-3 w-full border-b border-white/20 bg-transparent py-3 text-sm text-white"><option className="bg-[#141311]" value="">Any room</option>{rooms.map((room) => <option className="bg-[#141311]" key={room.id} value={room.id}>{room.name}</option>)}</select>
              </label>
              <button className="gold-bg px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#18140f]">Check availability</button>
            </form>
          </div>
          <StatusMessage type={status.type}>{status.text}</StatusMessage>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room) => (
              <article key={room.id} className="gold-border overflow-hidden">
                <img src={room.image} alt={room.name} className="h-72 w-full object-cover" />
                <div className="p-7">
                  <h2 className="font-serif text-3xl">{room.name}</h2>
                  <p className="mt-3 text-sm leading-7 text-white/55">{room.description}</p>
                  <div className="mt-6 flex items-end justify-between border-t border-[#d6b05f]/20 pt-5">
                    <p><span className="gold-text font-serif text-3xl">₹{room.price.toLocaleString("en-IN")}</span><span className="text-xs text-white/40"> / night</span></p>
                    <button onClick={() => setBooking({ ...booking, roomId: room.id })} className="border border-[#d6b05f]/60 px-5 py-3 text-[10px] uppercase tracking-[0.2em] text-[#d6b05f]">Select</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

export default Rooms;
