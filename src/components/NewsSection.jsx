export default function NewsSection() {

  const news = [
    {
      title: "L&T Engineering a 10× Hotter Sun",
      date: "March 10, 2026"
    },
    {
      title: "L&T Wins Global Engineering Award",
      date: "March 5, 2026"
    }
  ];

  return (
    <section>
      <h2>News & Stories</h2>

      {news.map((n) => (
        <div key={n.title}>
          <h3>{n.title}</h3>
          <p>{n.date}</p>
        </div>
      ))}
    </section>
  );
}