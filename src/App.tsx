import React from 'react';
// Componentes do React Router para definir a lógica de roteamento
import { Routes, Route } from 'react-router-dom';

// Importando os componentes que serão renderizados
import Navbar from './components/Navbar';
import AnimaisPage from './pages/AnimaisPage';
import LivrosPage from './pages/LivrosPage';
import PessoasPage from './pages/PessoasPage';
import FavoritosPage from './pages/FavoritosPage';

// O tipo de retorno de um componente React é React.ReactElement ou JSX.Element
function App(): React.ReactElement {
  return (
    <>
      {/* O Navbar é renderizado fora do <Routes> para que apareça em todas as páginas */}
      <Navbar />

      {/* A tag <main> é semanticamente correta para o conteúdo principal */}
      <main className="container">
        {/* O componente <Routes> gerencia qual <Route> será renderizada */}
        <Routes>
          {/* A rota para o caminho "/" (página inicial) renderizará a AnimaisPage */}
          <Route path="/" element={<AnimaisPage />} />
          <Route path="/livros" element={<LivrosPage />} />
          <Route path="/pessoas" element={<PessoasPage />} />
          <Route path="/favoritos" element={<FavoritosPage />} />
        </Routes>
      </main>
    </>
  )
}

export default App;