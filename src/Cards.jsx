import { Link } from "react-router-dom";
import { media } from "./store";

export default function Cards({ items, tipo }) {
  return (
    <div className="cards">
      {items.map((item) => {
        const to = `/publicacao/${tipo}/${item.slug}`;
        return (
          <article className="card" key={item.slug}>
            <Link to={to}>
              {item.image ? <img src={media(item.image)} alt="" /> : <div className="ph" />}
            </Link>
            <div className="body">
              <h3><Link to={to}>{item.title || "Sem título"}</Link></h3>
              <hr className="rule" />
              {item.excerpt ? <p>{item.excerpt}</p> : null}
              <Link className="btn" to={to}>Veja Mais</Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
