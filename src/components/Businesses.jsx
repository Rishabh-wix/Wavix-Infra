export default function Businesses() {

  const items = [
    { name: "Infrastructure", desc: "Buildings, Roads" },
    { name: "Energy", desc: "Green Energy" },
    { name: "Defence", desc: "Missiles & Warships" },
    { name: "Financial Services", desc: "Finance & Mutual Funds" }
  ];

  return (
    <section className="px-8 py-16">

      <h2 className="text-3xl font-semibold mb-10 text-center">
        Our Businesses
      </h2>

      <div className="grid md:grid-cols-4 gap-8">

        {items.map((b) => (
          <div
            key={b.name}
            className="p-6 bg-slate-900 rounded-xl hover:bg-slate-800 transition"
          >
            <h3 className="text-xl font-semibold mb-2">
              {b.name}
            </h3>

            <p className="text-gray-400 text-sm">
              {b.desc}
            </p>

          </div>
        ))}

      </div>

    </section>
  );
}