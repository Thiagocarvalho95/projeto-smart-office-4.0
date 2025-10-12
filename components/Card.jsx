
export default function Card({ title, children }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow">
      {title && <div className="mb-3 text-base font-semibold">{title}</div>}
      {children}
    </div>
  );
}
