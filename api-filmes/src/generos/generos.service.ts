import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { GenerosRepository } from './genero.repository';
import { FilmesRepository } from '../filmes/filmes.repository';
import { CreateGeneroDto } from './dto/create-genero.dto';

@Injectable()
export class GenerosService {
    constructor(
        private readonly generosRepo: GenerosRepository,
        private readonly filmesRepo: FilmesRepository,
    ) { }

    getAll() {
        return this.generosRepo.findAll().map(g => this.addHateoas(g));
    }

    getById(id: number) {
        const genero = this.generosRepo.findById(id);
        if (!genero) throw new NotFoundException('Gênero não encontrado');
        return this.addHateoas(genero);
    }

    create(dto: CreateGeneroDto) {
        if (!dto?.nome) throw new BadRequestException('nome é obrigatório');
        return this.addHateoas(this.generosRepo.create(dto));
    }

    update(id: number, dto: Partial<CreateGeneroDto>) {
        const updated = this.generosRepo.update(id, dto);
        if (!updated) throw new NotFoundException('Gênero não encontrado');
        return this.addHateoas(updated);
    }

    delete(id: number) {
        const emUso = this.filmesRepo.findAll().some(f => f.generoId === id);
        if (emUso) throw new BadRequestException('Gênero em uso por algum filme');

        const ok = this.generosRepo.delete(id);
        if (!ok) throw new NotFoundException('Gênero não encontrado');
        return { message: 'Gênero deletado com sucesso' };
    }

    private addHateoas(genero: any) {
        return {
            ...genero,
            _links: {
                self: `/generos/${genero.id}`,
                filmes: `/generos/${genero.id}/filmes`,
            },
        };
    }
}
