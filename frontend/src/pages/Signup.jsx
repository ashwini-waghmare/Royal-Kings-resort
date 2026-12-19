
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";
import { PageLayout } from "../components/PageLayout";
import StatusMessage from "../components/StatusMessage";

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [status, setStatus] = useState({ type: "info", text: "" });

  const submit = async (event) => {
    event.preventDefault();
    setStatus({ type: "info", text: "Creating account..." });
    try {
      const result = await api.signup(form);
      localStorage.setItem("royalKingsToken", result.token);
      localStorage.setItem("royalKingsUser", JSON.stringify(result.user));
      setStatus({ type: "success", text: "Account created." });
      setTimeout(() => navigate("/"), 500);
    } catch (error) {
      setStatus({ type: "error", text: error.message });
    }
  };

  return (
    <PageLayout>
      <section className="flex min-h-screen items-center justify-center px-6 py-32">
        <form onSubmit={submit} className="w-full max-w-md border border-[#d6b05f]/25 bg-[#100f0c] p-8 md:p-10">
          <p className="text-[10px] uppercase tracking-[0.4em] text-[#d6b05f]">Join us</p>
          <h1 className="mt-4 font-serif text-5xl">Create account.</h1>
          <p className="mt-4 text-sm leading-7 text-white/55">Save preferences and enjoy a simpler booking experience.</p>
          {["name", "email", "phone", "password"].map((name) => (
            <label key={name} className="mt-7 block text-[10px] uppercase tracking-[0.25em] text-[#d6b05f]">{name}
              <input required={name !== "phone"} type={name === "email" ? "email" : name === "password" ? "password" : "text"} minLength={name === "password" ? 8 : undefined} value={form[name]} onChange={(e) => setForm({ ...form, [name]: e.target.value })} className="mt-3 w-full border-b border-white/20 bg-transparent py-3 text-sm text-white outline-none focus:border-[#d6b05f]" />
            </label>
          ))}
          <div className="mt-7"><StatusMessage type={status.type}>{status.text}</StatusMessage></div>
          <button className="gold-bg mt-7 w-full px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#18140f]">Create account</button>
          <p className="mt-7 text-center text-sm text-white/50">Already a member? <Link to="/login" className="text-[#d6b05f]">Sign in</Link></p>
        </form>
      </section>
    </PageLayout>
  );
}

export default Signup;
