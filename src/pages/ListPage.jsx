import { byDate, loadPosts } from "../store";
import Cards from "../Cards";

export default function ListPage({ tipo, title }) {
  const items = byDate(loadPosts()[tipo] || []);
  return (
    <section className="page">
      <div className="wrap">
        <h1>{title}</h1>
        <Cards items={items} tipo={tipo} />
      </div>
    </section>
  );
}
