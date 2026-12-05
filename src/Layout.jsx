import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const menus = [
  {
    label: "SEJA ESCOTEIRO",
    image: "/assets/img/menu-seja.png",
    links: [{ to: "/seja-escoteiro", text: "Seja Escoteiro" }],
  },
  {
    label: "INSTITUCIONAL",
    image: "/assets/img/menu-institucional.png",
    links: [
      { to: "/primordios", text: "Primórdios do Escotismo Capixaba" },
      { to: "/distritos", text: "Distritos Escoteiros" },
      { to: "/equipe", text: "Equipe Regional" },
      { href: "https://escoteiroses.org.br/wp-content/uploads/2024/06/Politica_de_tratamento_de_dados.pdf", text: "Política de Tratamento de Dados" },
      { to: "/fale-conosco", text: "Fale Conosco" },
    ],
  },
  {
    label: "O QUE FAZEMOS",
    image: "/assets/img/menu-fazemos.png",
    links: [
      { to: "/#noticias", text: "Destaques" },
      { to: "/eventos", text: "Próximos Eventos" },
      { to: "/noticias", text: "Noticias" },
    ],
  },
  {
    label: "JÁ SOU ESCOTEIRO",
    image: "/assets/img/menu-escoteiro.png",
    links: [
      { to: "/downloads", text: "Downloads" },
      { to: "/pre-inscricao", text: "Pré-inscrição" },
    ],
  },
];

function ItemLink({ item }) {
  if (item.href) {
    return <a href={item.href} target="_blank" rel="noopener">{item.text}</a>;
  }
  return <NavLink to={item.to}>{item.text}</NavLink>;
}

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("");

  return (
    <>
      <p className="demo-banner">
        Apresentação. O painel de notícias e eventos está em <Link to="/admin">/admin</Link>. Senha: escoteiros.
      </p>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <header className={open ? "site-header is-open" : "site-header"}>
        <div className="wrap header-bar">
          <Link className="logo" to="/" onClick={() => setOpen(false)}>
            <img src="/assets/img/logo.png" alt="Escoteiros do Brasil – Espírito Santo" />
          </Link>
          <button className="menu-toggle" type="button" aria-expanded={open} aria-label="Abrir menu" onClick={() => setOpen((value) => !value)}>
            <span />
          </button>
          <nav className="nav" aria-label="Principal">
            {menus.map((menu) => (
              <div key={menu.label} className={section === menu.label ? "menu-item is-open" : "menu-item"}>
                <button type="button" onClick={() => setSection((value) => (value === menu.label ? "" : menu.label))}>
                  {menu.label} <i className="caret" />
                </button>
                <div className="dropdown">
                  <div className="dropdown-inner">
                    <img src={menu.image} alt="" />
                    <ul>
                      {menu.links.map((item) => (
                        <li key={item.text} onClick={() => setOpen(false)}>
                          <ItemLink item={item} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </nav>
          <div className="tools">
            <span className="tool">DOE</span>
            <span className="tool">ENG</span>
            <a className="tool" href="https://paxtu.escoteiros.org.br/" target="_blank" rel="noopener">PAXTU</a>
            <Link className="tool" to="/admin" onClick={() => setOpen(false)}>PAINEL</Link>
          </div>
        </div>
      </header>
      <main id="conteudo">{children}</main>
      <footer className="site-footer">
        <div className="social">
          <a href="https://www.facebook.com/escoteiros.es" target="_blank" rel="noopener" aria-label="Facebook">f</a>
          <a href="https://www.instagram.com/escoteiros_capixabas/" target="_blank" rel="noopener" aria-label="Instagram">ig</a>
          <a href="https://api.whatsapp.com/send?phone=5527997582263" target="_blank" rel="noopener" aria-label="WhatsApp">w</a>
          <a href="https://www.youtube.com/@escoteirosdobrasil-espirit1661" target="_blank" rel="noopener" aria-label="YouTube">yt</a>
        </div>
        <h2>2023 Escoteiros do Brasil - Todos os direitos reservados</h2>
        <nav className="footer-links" aria-label="Rodapé">
          <a href="https://www.escoteiros.org.br/" target="_blank" rel="noopener">Sobre nós</a>
          <a href="https://www.escoteiros.org.br/" target="_blank" rel="noopener">Perguntas Frequentes</a>
          <Link to="/fale-conosco">Contato</Link>
          <a href="https://www.escoteiros.org.br/" target="_blank" rel="noopener">Programa de Integridade</a>
        </nav>
      </footer>
    </>
  );
}
