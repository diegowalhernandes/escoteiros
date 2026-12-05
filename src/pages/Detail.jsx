import { Link, useParams } from "react-router-dom";
import { formatDate, loadPosts, media } from "../store";

export default function Detail() {
  const { tipo, slug } = useParams();
  const kind = tipo === "eventos" ? "eventos" : "noticias";
  const item = (loadPosts()[kind] || []).find((entry) => entry.slug === slug);
  const back = kind === "eventos" ? "/eventos" : "/noticias";
  const label = kind === "eventos" ? "Eventos" : "Notícias";

  return (
    <section className="page">
      <div className="wrap detail">
        {item ? (
          <>
            <p className="meta">{formatDate(item.date)}</p>
            <h1>{item.title}</h1>
            {item.image ? <img className="cover" src={media(item.image)} alt="" /> : null}
            <div className="text">{item.body || item.excerpt || ""}</div>
          </>
        ) : (
          <h1>Publicação não encontrada</h1>
        )}
        <p><Link className="btn" to={back}>Voltar para {label}</Link></p>
      </div>
    </section>
  );
}
