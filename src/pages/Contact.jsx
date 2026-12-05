import { useState } from "react";
import { Link } from "react-router-dom";

export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section className="page">
      <div className="wrap">
        <h1>Fale Conosco</h1>
        <div className="prose">
          <h2>Escreva para nós!</h2>
          <p>Você pode entrar em contato com a União dos Escoteiros do Brasil, Região do Espírito Santo de diversas formas:</p>
          <p>1. Ligue ou envie um e-mail para algum membro da <Link to="/equipe">Equipe Regional</Link>.</p>
          <p>2. Ligue para o Escritório Regional nos dias úteis, de 8h às 11h e de 13h às 18h, no telefone +55 27 99758-2263.</p>
          <p>3. Compareça, nos mesmos horários, ao Escritório Regional.</p>
          <p>4. Preencha o formulário e clique em ENVIAR.</p>
          <p>Comentários ou perguntas são bem-vindos.</p>
        </div>
        <form className="form" onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
          <label>Nome<input name="nome" required autoComplete="name" /></label>
          <label>E-mail<input name="email" type="email" required autoComplete="email" /></label>
          <label>Telefone<input name="telefone" autoComplete="tel" /></label>
          <label>Mensagem<textarea name="mensagem" rows="6" required /></label>
          <button className="btn" type="submit">ENVIAR</button>
          <p className={sent ? "note is-visible" : "note"}>Nesta apresentação a mensagem fica só nesta tela.</p>
        </form>
      </div>
    </section>
  );
}
