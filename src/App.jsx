import { Route, Routes } from "react-router-dom";
import Layout from "./Layout";
import Home from "./pages/Home";
import ListPage from "./pages/ListPage";
import Detail from "./pages/Detail";
import ProsePage from "./pages/ProsePage";
import Contact from "./pages/Contact";
import Downloads from "./pages/Downloads";
import Admin from "./pages/Admin";
import seja from "./content/seja-escoteiro.json";
import primordios from "./content/primordios.json";
import distritos from "./content/distritos.json";
import equipe from "./content/equipe.json";
import preInscricao from "./content/pre-inscricao.json";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/noticias" element={<ListPage tipo="noticias" title="Notícias" />} />
        <Route path="/eventos" element={<ListPage tipo="eventos" title="Eventos" />} />
        <Route path="/publicacao/:tipo/:slug" element={<Detail />} />
        <Route path="/seja-escoteiro" element={<ProsePage page={seja} />} />
        <Route path="/primordios" element={<ProsePage page={primordios} />} />
        <Route path="/distritos" element={<ProsePage page={distritos} />} />
        <Route path="/equipe" element={<ProsePage page={equipe} />} />
        <Route path="/fale-conosco" element={<Contact />} />
        <Route path="/downloads" element={<Downloads />} />
        <Route path="/pre-inscricao" element={<ProsePage page={preInscricao} />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Layout>
  );
}
