import { Routes, Route } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Toaster } from "@/components/ui/sonner";
import { Home } from "@/pages/Home";
import { Sobre } from "@/pages/Sobre";
import { Projetos } from "@/pages/Projetos";
import { ProjetoDetalhe } from "@/pages/ProjetoDetalhe";
import { Servicos } from "@/pages/Servicos";
import { Blog } from "@/pages/Blog";
import { BlogPost } from "@/pages/BlogPost";
import { Contato } from "@/pages/Contato";
import { NaoEncontrado } from "@/pages/NaoEncontrado";

export default function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/projetos" element={<Projetos />} />
          <Route path="/projetos/:slug" element={<ProjetoDetalhe />} />
          <Route path="/servicos" element={<Servicos />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="*" element={<NaoEncontrado />} />
        </Route>
      </Routes>
      <Toaster />
    </>
  );
}
