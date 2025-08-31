import { Injectable } from '@nestjs/common';
import { FilmesRepository } from './filmes.repository';
import { AtoresRepository } from '../atores/atores.repository';
import { GenerosRepository } from '../generos/genero.repository';
import { CreateFilmeDto } from './dto/create-filme.dto';
import { UpdateFilmeDto } from './dto/update-filme.dto';

@Injectable()
export class FilmesService {
  constructor(
    private readonly filmesRepository: FilmesRepository,
    private readonly atoresRepository: AtoresRepository,
    private readonly generosRepository: GenerosRepository,
  ) {}

  getAll() {
    return this.filmesRepository.findAll().map((filme) => this.addHateoas(filme));
  }

  getById(id: number) {
    const filme = this.filmesRepository.findById(id);
    if (!filme) return null;
    return this.addHateoas(filme);
  }

  create(dto: CreateFilmeDto) {
    const filme = this.filmesRepository.create(dto);
    return this.addHateoas(filme);
  }

  update(id: number, dto: UpdateFilmeDto) {
    const filme = this.filmesRepository.update(id, dto);
    if (!filme) return null;
    return this.addHateoas(filme);
  }

  delete(id: number) {
    this.filmesRepository.delete(id);
  }

  getAtoresByFilme(id: number) {
    const filme = this.filmesRepository.findById(id);
    if (!filme) return null;
    return filme.atores.map((aId) => this.atoresRepository.findById(aId));
  }

  addAtor(filmeId: number, atorId: number) {
    const filme = this.filmesRepository.findById(filmeId);
    if (!filme) return null;
    if (!filme.atores.includes(atorId)) {
      filme.atores.push(atorId);
      filme.updatedAt = new Date();
    }
    return this.addHateoas(filme);
  }

  getGeneroByFilme(filmeId: number) {
    const filme = this.filmesRepository.findById(filmeId);
    if (!filme) return null;
    return this.generosRepository.findById(filme.generoId);
  }

  setGenero(filmeId: number, generoId: number) {
    const filme = this.filmesRepository.findById(filmeId);
    if (!filme) return null;
    filme.generoId = generoId;
    filme.updatedAt = new Date();
    return this.addHateoas(filme);
  }

  private addHateoas(filme) {
    return {
      ...filme,
      _links: {
        self: `/filmes/${filme.id}`,
        atores: `/filmes/${filme.id}/atores`,
        addAtor: `/filmes/${filme.id}/atores`,
        genero: `/filmes/${filme.id}/genero`,
      },
    };
  }
}
