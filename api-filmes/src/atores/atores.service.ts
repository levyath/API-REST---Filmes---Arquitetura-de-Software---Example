import { Injectable } from '@nestjs/common';
import { AtoresRepository } from './atores.repository';
import { FilmesRepository } from '../filmes/filmes.repository';
import { UpdateAtorDto } from './dto/update-ator.dto';
import { CreateAtorDto } from './dto/create-ator.dto';

@Injectable()
export class AtoresService {
    constructor(
        private readonly atoresRepository: AtoresRepository,
        private readonly filmesRepository: FilmesRepository,
    ) { }

    getAll() {
        return this.atoresRepository.findAll().map(a => this.addHateoas(a));
    }

    getById(id: number) {
        const ator = this.atoresRepository.findById(id);
        if (!ator) return null;
        return this.addHateoas(ator);
    }

    create(ator: CreateAtorDto) {
        return this.addHateoas(this.atoresRepository.create(ator));
    }

    update(id: number, data: UpdateAtorDto) {
        const ator = this.atoresRepository.update(id, data);
        if (!ator) return null;
        return this.addHateoas(ator);
    }

    delete(id: number) {
        this.atoresRepository.delete(id);
    }

    // Filmes em que o ator participa
    getFilmesByAtor(id: number) {
        const filmes = this.filmesRepository.findAll();
        return filmes.filter(f => f.atores.includes(id));
    }

    // Relacionar ator a um filme
    addFilme(atorId: number, filmeId: number) {
        const filme = this.filmesRepository.findById(filmeId);
        if (!filme) return null;
        if (!filme.atores.includes(atorId)) filme.atores.push(atorId);
        return filme;
    }

    private addHateoas(ator) {
        return {
            ...ator,
            _links: {
                self: `/atores/${ator.id}`,
                filmes: `/atores/${ator.id}/filmes`,
                addFilme: `/atores/${ator.id}/filmes`,
            },
        };
    }
}
