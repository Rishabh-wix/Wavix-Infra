export default function StatsBar() {

  const stats = [
    { num: "₹2,21,000 Cr+", label: "Revenue" },
    { num: "50+", label: "Countries" },
    { num: "500,000+", label: "Employees" },
    { num: "65+", label: "Years of Excellence" }
  ];

  return (
    <section className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center py-12 bg-slate-900">

      {stats.map((s) => (
        <div key={s.label}>
          <h2 className="text-3xl font-bold">{s.num}</h2>
          <p className="text-gray-400">{s.label}</p>
        </div>
      ))}

    </section>
  );
}