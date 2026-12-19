
import { useState } from "react";
import { api } from "../api";
import { PageHero, PageLayout } from "../components/PageLayout";
import StatusMessage from "../components/StatusMessage";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [status, setStatus] = useState({ type: "info", text: "" });

  const submit = async (event) => {
    event.preventDefault();
    setStatus({ type: "info", text: "Sending..." });
    try {
      const result = await api.sendContact(form);
      setStatus({ type: "success", text: result.message });
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (error) {
      setStatus({ type: "error", text: error.message });
    }
  };

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  return (
    <PageLayout>
      <PageHero eyebrow="We Are Here" title="Let Us Help You" highlight="Plan" description="Ask about a stay, a celebration or a special request. Our reservations team will respond promptly." image="https://images.unsplash.com/photo-1551887373-6edba6dacbb1?q=80&w=2000" />
      <section className="px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.4em] text-[#d6b05f]">Contact details</p>
            <h2 className="mt-5 font-serif text-4xl">A warm welcome,<br />always.</h2>
            <div className="mt-10 space-y-7 text-sm leading-7 text-white/60">
              <p><strong className="block text-xs uppercase tracking-[0.2em] text-[#d6b05f]">Contact</strong>Ashwini Waghmare<br /><a className="hover:text-[#e9cf8f]" href="tel:+919421891124">9421891124</a><br /><a className="hover:text-[#e9cf8f]" href="mailto:ashwiniwagh050@gmail.com">ashwiniwagh050@gmail.com</a></p>
              <p><strong className="block text-xs uppercase tracking-[0.2em] text-[#d6b05f]">Address</strong>Royal Kings Resort, Lakeview Road, India</p>
              <p><strong className="block text-xs uppercase tracking-[0.2em] text-[#d6b05f]">Hours</strong>Reservations available 24/7</p>
            </div>
          </div>
          <form onSubmit={submit} className="grid gap-6 border border-[#d6b05f]/20 bg-[#100f0c] p-6 md:grid-cols-2 md:p-10">
            {["name", "email", "phone", "subject"].map((name) => (
              <label key={name} className="text-[10px] uppercase tracking-[0.25em] text-[#d6b05f]">{name}
                <input required={name !== "phone"} name={name} value={form[name]} onChange={update} type={name === "email" ? "email" : "text"} className="mt-3 w-full border-b border-white/20 bg-transparent py-3 text-sm text-white outline-none focus:border-[#d6b05f]" />
              </label>
            ))}
            <label className="text-[10px] uppercase tracking-[0.25em] text-[#d6b05f] md:col-span-2">Message
              <textarea required name="message" value={form.message} onChange={update} rows="5" className="mt-3 w-full border-b border-white/20 bg-transparent py-3 text-sm text-white outline-none focus:border-[#d6b05f]" />
            </label>
            <StatusMessage type={status.type}>{status.text}</StatusMessage>
            <button className="gold-bg px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#18140f] md:col-span-2">Send enquiry</button>
          </form>
        </div>
      </section>
    </PageLayout>
  );
}

export default Contact;
