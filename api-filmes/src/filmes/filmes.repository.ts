import { Injectable } from '@nestjs/common';

@Injectable()
export class FilmesRepository {
  private filmes = [
    { id: 1, titulo: 'Matrix', ano: 1999, generoId: 1, atores: [1, 2], createdAt: new Date(), updatedAt: new Date() },
    { id: 2, titulo: 'Titanic', ano: 1997, generoId: 2, atores: [3], createdAt: new Date(), updatedAt: new Date() },
  ];

  findAll() {
    return this.filmes;
  }

  findById(id: number) {
    return this.filmes.find((f) => f.id === id);
  }

  create(filme: any) {
    const now = new Date();
    const novo = {
      id: this.filmes.length + 1,
      atores: [],
      createdAt: now,
      updatedAt: now,
      ...filme,
    };
    this.filmes.push(novo);
    return novo;
  }

  update(id: number, data: any) {
    const index = this.filmes.findIndex((f) => f.id === id);
    if (index === -1) return null;

    this.filmes[index] = {
      ...this.filmes[index],
      ...data,
      updatedAt: new Date(),
    };
    return this.filmes[index];
  }

  delete(id: number) {
    this.filmes = this.filmes.filter((f) => f.id !== id);
  }
}
