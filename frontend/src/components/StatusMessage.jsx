function StatusMessage({ type = "info", children }) {
  if (!children) return null;

  const styles = {
    success: "border-emerald-400/40 bg-emerald-400/10 text-emerald-200",
    error: "border-red-400/40 bg-red-400/10 text-red-200",
    info: "border-[#d6b05f]/40 bg-[#d6b05f]/10 text-[#e9cf8f]",
  };

  return (
    <p role="alert" className={`border px-4 py-3 text-sm ${styles[type]}`}>
      {children}
    </p>
  );
}

export default StatusMessage;
