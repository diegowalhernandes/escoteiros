import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { byDate, loadPosts } from "../store";
import Cards from "../Cards";

const stats = [
  ["/assets/img/icon-jovens.png", 692, ".", "jovens atendidos"],
  ["/assets/img/icon-voluntarios.png", 305, ".", "voluntários"],
  ["/assets/img/icon-unidades.png", 14, "", "unidades escoteiras"],
  ["/assets/img/icon-horas.png", 36600, ".", "Horas estimadas de trabalho de voluntariado em 2023"],
];

function format(value, delimiter) {
  const text = String(value);
  if (!delimiter) return text;
  return text.replace(/\B(?=(\d{3})+(?!\d))/g, delimiter);
}

export default function Home() {
  const posts = loadPosts();
  const statsRef = useRef(null);

  useEffect(() => {
    const nodes = statsRef.current?.querySelectorAll("[data-count]") || [];
    const animate = (el) => {
      const target = Number(el.dataset.count);
      const delimiter = el.dataset.delimiter || "";
      const start = performance.now();
      const frame = (now) => {
        const progress = Math.min(1, (now - start) / 1600);
        el.textContent = format(Math.round(target * (1 - (1 - progress) ** 3)), delimiter);
        if (progress < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    };
    if (!nodes.length || !("IntersectionObserver" in window)) {
      nodes.forEach((el) => { el.textContent = format(el.dataset.count, el.dataset.delimiter); });
      return undefined;
    }
    let started = false;
    const observer = new IntersectionObserver((entries) => {
      if (started || !entries.some((entry) => entry.isIntersecting)) return;
      started = true;
      nodes.forEach(animate);
    }, { threshold: 0.4 });
    observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="hero">
        <video autoPlay muted loop playsInline poster="/assets/img/cta.png">
          <source src="https://www.escoteiros.org.br/wp-content/themes/escoteiros-theme/video/video-home.mp4" type="video/mp4" />
        </video>
        <div className="overlay" />
        <div className="hero-content">
          <h1>Escotismo!</h1>
          <h2>Educação para a vida.</h2>
          <p>Venha fazer parte deste Movimento que já conta com mais de 57 milhões de pessoas em todo o mundo.</p>
        </div>
      </section>
      <section className="stats" ref={statsRef}>
        <div className="wrap stats-grid">
          {stats.map(([icon, value, delimiter, label]) => (
            <article className="stat" key={label}>
              <img src={icon} alt="" />
              <strong data-count={value} data-delimiter={delimiter}>0</strong>
              <span>{label}</span>
            </article>
          ))}
        </div>
      </section>
      <section className="section" id="noticias">
        <div className="wrap">
          <h2>Notícias</h2>
          <Cards items={byDate(posts.noticias).slice(0, 6)} tipo="noticias" />
          <p className="center-btn"><Link className="btn" to="/noticias">Ver todas</Link></p>
        </div>
      </section>
      <section className="section" id="eventos">
        <div className="wrap">
          <h2>Eventos</h2>
          <Cards items={byDate(posts.eventos).slice(0, 6)} tipo="eventos" />
          <p className="center-btn"><Link className="btn" to="/eventos">Ver todos</Link></p>
        </div>
      </section>
      <section className="cta" style={{ backgroundImage: "url('/assets/img/cta.png')" }}>
        <div>
          <h2>Pré Inscrição</h2>
          <p>Pré Inscrição</p>
          <Link className="btn" to="/pre-inscricao">Inscreva-se</Link>
        </div>
      </section>
    </>
  );
}
