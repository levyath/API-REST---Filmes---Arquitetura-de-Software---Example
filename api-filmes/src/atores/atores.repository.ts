import { Injectable } from '@nestjs/common';

@Injectable()
export class AtoresRepository {
    private atores = [
        { id: 1, nome: 'Keanu Reeves', nascimento: '1964-09-02' },
        { id: 2, nome: 'Laurence Fishburne', nascimento: '1961-07-30' },
        { id: 3, nome: 'Leonardo DiCaprio', nascimento: '1974-11-11' },
    ];

    findAll() {
        return this.atores;
    }

    findById(id: number) {
        return this.atores.find(a => a.id === id);
    }

    create(ator) {
        ator.id = this.atores.length + 1;
        this.atores.push(ator);
        return ator;
    }

    update(id: number, data: any) {
        const index = this.atores.findIndex(a => a.id === id);
        if (index === -1) return null;
        this.atores[index] = { ...this.atores[index], ...data };
        return this.atores[index];
    }

    delete(id: number) {
        this.atores = this.atores.filter(a => a.id !== id);
    }
}
