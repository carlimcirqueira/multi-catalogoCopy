import { useState, useEffect } from 'react';
import Card from '../components/Card';
import type { Pessoa } from '../types';

interface AppData {
  pessoas: Pessoa[];
}

function PessoasPage() {
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);

  useEffect(() => {
    fetch('/dados.json')
      .then(response => response.json())
      .then((data: AppData) => setPessoas(data.pessoas));
  }, []);

  return (
    <div>
      <h2>Pessoas</h2>
      <div className="card-grid">
        {pessoas.map(pessoa => (
          <Card key={pessoa.id} item={pessoa} />
        ))}
      </div>
    </div>
  );
}

export default PessoasPage;