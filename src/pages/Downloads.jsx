import links from "../content/downloads.json";

export default function Downloads() {
  return (
    <section className="page">
      <div className="wrap">
        <h1>Downloads</h1>
        <div className="downloads">
          {links.map((link) => (
            <a className="download" key={link.href} href={link.href} target="_blank" rel="noopener">
              <span>{link.text}</span>
              <small>Abrir</small>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
