// 1. Importamos o CSS para estilização e nosso novo componente.
import './App.css'; // Supondo que os estilos do card estejam aqui.
import ProfileCard from './components/ProfileCard';

function App() {
  // 2. Nossos dados continuam sendo um simples array de objetos.
  const profilesData = [
    {   
        id: 1,
        imageUrl: 'https://avatars.githubusercontent.com/u/76878694?v=4',
        name: 'Marianne Dutra',
        title: 'Querida professora de vcs',
        Git: 'https://github.com/mariannedutra'},
    {
        id: 2,
        imageUrl: 'https://cdn.icon-icons.com/icons2/2643/PNG/512/female_woman_person_people_avatar_icon_159366.png',
        name: 'Laura Lovelace',
        title: 'Pioneira da Programação',
        Git: 'https://www.youtube.com.br'
    },
    {
        id: 3,
        imageUrl: 'https://cdn.icon-icons.com/icons2/2643/PNG/512/male_boy_person_people_avatar_icon_159358.png',
        name: 'Carlim',
        title: 'Pai da Computação',
        Git: 'https://github.com/carlimcirqueira'
    }
];
const sortedProfiles = profilesData.slice().sort((a, b) => a.name.localeCompare(b.name));
//Slice copia ja que o const nao deixa a lista se mudar
  // 3. A mágica do React: usamos .map() para transformar dados em componentes.
  return (
    <div className="App">
      <h1>Exemplo com React</h1>
      <div className="profiles-container">
        {sortedProfiles.map(profile => (
          <ProfileCard
            key={profile.id} // Chave especial para o React otimizar a lista
            name={profile.name}
            title={profile.title}
            imageUrl={profile.imageUrl}
            Git = {profile.Git}
          />
           
        ))}
      </div>
    </div>
  );
}

export default App;