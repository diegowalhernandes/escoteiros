import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  DEMO_PASSWORD,
  byDate,
  fileToDataUrl,
  formatDate,
  isAuthed,
  loadPosts,
  login,
  logout,
  media,
  resetPosts,
  savePosts,
  slugify,
  uniqueSlug,
} from "../store";

const labels = { noticias: "Notícias", eventos: "Eventos" };

export default function Admin() {
  const [authed, setAuthed] = useState(isAuthed());
  if (!authed) return <Login onSuccess={() => setAuthed(true)} />;
  return <Desk onLogout={() => { logout(); setAuthed(false); }} />;
}

function Login({ onSuccess }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  return (
    <section className="painel">
      <div className="painel-box">
        <h1>Entrar no painel</h1>
        <p>Demonstração para a apresentação. A senha é <strong>{DEMO_PASSWORD}</strong>.</p>
        <form className="login" onSubmit={(event) => {
          event.preventDefault();
          if (login(password)) onSuccess();
          else setError("Senha incorreta.");
        }}>
          {error ? <p className="erro">{error}</p> : null}
          <label>Senha<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
          <button className="btn" type="submit">Entrar</button>
        </form>
      </div>
    </section>
  );
}

function Desk({ onLogout }) {
  const navigate = useNavigate();
  const [posts, setPosts] = useState(loadPosts);
  const [editing, setEditing] = useState(null);
  const [notice, setNotice] = useState("");

  function persist(next, message) {
    try {
      savePosts(next);
      setPosts(next);
      setNotice(message);
      setEditing(null);
      return true;
    } catch {
      setNotice("Não coube no navegador. Use uma imagem menor ou apague uma publicação de teste.");
      return false;
    }
  }

  function remove(tipo, slug) {
    if (!window.confirm("Excluir esta publicação?")) return;
    const next = { ...posts, [tipo]: posts[tipo].filter((item) => item.slug !== slug) };
    persist(next, "Publicação excluída.");
  }

  return (
    <section className="painel">
      <div className="painel-box">
        <div className="secao">
          <h1>Notícias e eventos</h1>
          <button className="btn ghost" type="button" onClick={onLogout}>Sair</button>
        </div>
        <p>O que for publicado aqui aparece na home e nas listas deste navegador. Nada é enviado ao servidor.</p>
        {notice ? <p className="ok">{notice}</p> : null}
        {editing ? (
          <Editor
            posts={posts}
            editing={editing}
            onCancel={() => setEditing(null)}
            onSave={(tipo, record, previous) => {
              const list = posts[tipo].filter((item) => item.slug !== previous);
              const next = { ...posts, [tipo]: [record, ...list] };
              if (persist(next, "Publicação salva. Ela já aparece no site.")) navigate("/");
            }}
          />
        ) : (
          <>
            <p>
              <button className="btn ghost" type="button" onClick={() => { resetPosts(); setPosts(loadPosts()); setNotice("Conteúdo original restaurado."); }}>
                Restaurar conteúdo original
              </button>
            </p>
            {Object.entries(labels).map(([tipo, label]) => (
              <section key={tipo}>
                <div className="secao">
                  <h2>{label}</h2>
                  <button className="btn" type="button" onClick={() => setEditing({ tipo, item: null })}>Nova</button>
                </div>
                <table>
                  <thead><tr><th>Data</th><th>Título</th><th></th></tr></thead>
                  <tbody>
                    {byDate(posts[tipo]).map((item) => (
                      <tr key={item.slug}>
                        <td>{formatDate(item.date)}</td>
                        <td><Link to={`/publicacao/${tipo}/${item.slug}`}>{item.title}</Link></td>
                        <td className="acoes">
                          <button className="btn ghost" type="button" onClick={() => setEditing({ tipo, item })}>Editar</button>
                          <button className="btn" type="button" onClick={() => remove(tipo, item.slug)}>Excluir</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            ))}
          </>
        )}
      </div>
    </section>
  );
}

function Editor({ posts, editing, onCancel, onSave }) {
  const current = editing.item;
  const [title, setTitle] = useState(current?.title || "");
  const [date, setDate] = useState(current?.date || new Date().toISOString().slice(0, 10));
  const [excerpt, setExcerpt] = useState(current?.excerpt || "");
  const [body, setBody] = useState(current?.body || "");
  const [image, setImage] = useState(current?.image || "");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const preview = useMemo(() => media(image), [image]);

  async function submit(event) {
    event.preventDefault();
    if (!title.trim()) {
      setError("Informe o título.");
      return;
    }
    setBusy(true);
    const slug = current?.slug || uniqueSlug(posts[editing.tipo], slugify(title));
    onSave(editing.tipo, {
      slug,
      title: title.trim(),
      excerpt: excerpt.trim(),
      body: body.trim(),
      date,
      image,
    }, current?.slug || "");
  }

  return (
    <form className="editor" onSubmit={submit}>
      <h2>{current ? "Editar publicação" : "Nova publicação"}</h2>
      <p>{labels[editing.tipo]}</p>
      {error ? <p className="erro">{error}</p> : null}
      <label>Título<input value={title} onChange={(event) => setTitle(event.target.value)} required /></label>
      <label>Data<input type="date" value={date} onChange={(event) => setDate(event.target.value)} required /></label>
      <label>Resumo<input value={excerpt} onChange={(event) => setExcerpt(event.target.value)} /><small>Aparece no card da home e da lista.</small></label>
      <label>Texto<textarea rows="12" value={body} onChange={(event) => setBody(event.target.value)} /><small>Aparece na página da publicação.</small></label>
      <label>Imagem<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={async (event) => {
        const file = event.target.files?.[0];
        if (!file) return;
        setBusy(true);
        try { setImage(await fileToDataUrl(file)); setError(""); }
        catch (reason) { setError(reason.message); }
        setBusy(false);
      }} /></label>
      {preview ? <img className="preview" src={preview} alt="" /> : null}
      <p>
        <button className="btn" type="submit" disabled={busy}>{busy ? "Salvando…" : "Publicar"}</button>{" "}
        <button className="btn ghost" type="button" onClick={onCancel}>Cancelar</button>
      </p>
    </form>
  );
}
