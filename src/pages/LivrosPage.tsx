import { useState, useEffect } from 'react';
import Card from '../components/Card';
import type { Livro } from '../types';

interface AppData {
  livros: Livro[];
}

function LivrosPage() {
  const [livros, setLivros] = useState<Livro[]>([]);

  useEffect(() => {
    fetch('/dados.json')
      .then(response => response.json())
      .then((data: AppData) => setLivros(data.livros));
  }, []);

  return (
    <div>
      <h2>Livros</h2>
      <div className="card-grid">
        {livros.map(livro => (
          <Card key={livro.id} item={livro} />
        ))}
      </div>
    </div>
  );
}

export default LivrosPage;