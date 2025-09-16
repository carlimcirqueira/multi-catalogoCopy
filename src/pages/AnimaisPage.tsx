import { useState, useEffect } from 'react';
import Card from '../components/Card';
import type { Animal } from '../types';

interface AppData {
  animais: Animal[];
}

function AnimaisPage() {
  const [animais, setAnimais] = useState<Animal[]>([]);

  useEffect(() => {
    fetch('/dados.json')
      .then(response => response.json())
      .then((data: AppData) => setAnimais(data.animais));
  }, []);

  return (
    <div>
      <h2>Animais</h2>
      <div className="card-grid">
        {animais.map(animal => (
          <Card key={animal.id} item={animal} />
        ))}
      </div>
    </div>
  );
}

export default AnimaisPage;