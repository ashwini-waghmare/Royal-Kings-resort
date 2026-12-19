
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";
import { PageLayout } from "../components/PageLayout";
import StatusMessage from "../components/StatusMessage";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [status, setStatus] = useState({ type: "info", text: "" });

  const submit = async (event) => {
    event.preventDefault();
    setStatus({ type: "info", text: "Signing in..." });
    try {
      const result = await api.login(form);
      localStorage.setItem("royalKingsToken", result.token);
      localStorage.setItem("royalKingsUser", JSON.stringify(result.user));
      setStatus({ type: "success", text: "Welcome back." });
      setTimeout(() => navigate("/"), 500);
    } catch (error) {
      setStatus({ type: "error", text: error.message });
    }
  };

  return (
    <PageLayout>
      <section className="flex min-h-screen items-center justify-center px-6 py-32">
        <form onSubmit={submit} className="w-full max-w-md border border-[#d6b05f]/25 bg-[#100f0c] p-8 md:p-10">
          <p className="text-[10px] uppercase tracking-[0.4em] text-[#d6b05f]">Member access</p>
          <h1 className="mt-4 font-serif text-5xl">Welcome back.</h1>
          <p className="mt-4 text-sm leading-7 text-white/55">Sign in to manage your stays and preferences.</p>
          <label className="mt-10 block text-[10px] uppercase tracking-[0.25em] text-[#d6b05f]">Email
            <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-3 w-full border-b border-white/20 bg-transparent py-3 text-sm text-white outline-none focus:border-[#d6b05f]" />
          </label>
          <label className="mt-7 block text-[10px] uppercase tracking-[0.25em] text-[#d6b05f]">Password
            <input required type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="mt-3 w-full border-b border-white/20 bg-transparent py-3 text-sm text-white outline-none focus:border-[#d6b05f]" />
          </label>
          <div className="mt-7"><StatusMessage type={status.type}>{status.text}</StatusMessage></div>
          <button className="gold-bg mt-7 w-full px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#18140f]">Sign in</button>
          <p className="mt-7 text-center text-sm text-white/50">New to Royal Kings? <Link to="/signup" className="text-[#d6b05f]">Create an account</Link></p>
        </form>
      </section>
    </PageLayout>
  );
}

export default Login;
