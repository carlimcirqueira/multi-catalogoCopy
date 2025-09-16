export interface Animal {
    id: string;
    nome: string;
    especie: string;
    imagem: string;
  }
  
  export interface Livro {
    id: string;
    titulo: string;
    autor: string;
    ano: number;
    capa: string;
  }
  
  export interface Pessoa {
    id: string;
    nome: string;
    nascimento: string;
    area: string;
    foto: string;
  }
  
  // Tipo de União: Um DataItem pode ser um Animal, um Livro OU uma Pessoa.
  // Isso é crucial para a lista de favoritos e para o componente Card genérico.
  export type DataItem = Animal | Livro | Pessoa;