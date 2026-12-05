export default function ProsePage({ page }) {
  return (
    <section className="page">
      <div className="wrap">
        <h1>{page.title}</h1>
        <div className="prose">
          {page.blocks.map((block, index) => {
            const Tag = block.tag === "li" ? "p" : block.tag;
            return <Tag key={`${block.tag}-${index}`}>{block.text}</Tag>;
          })}
        </div>
      </div>
    </section>
  );
}
