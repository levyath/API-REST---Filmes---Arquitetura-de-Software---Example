import { Injectable } from '@nestjs/common';

export interface Genero {
    id: number;
    nome: string;
}

@Injectable()
export class GenerosRepository {
    private generos: Genero[] = [
        { id: 1, nome: 'Ação' },
        { id: 2, nome: 'Romance' },
        { id: 3, nome: 'Comédia' },
    ];

    findAll() {
        return this.generos;
    }

    findById(id: number) {
        return this.generos.find(g => g.id === id);
    }

    create(data: Omit<Genero, 'id'>) {
        const nextId = this.generos.length > 0 ? Math.max(...this.generos.map(g => g.id)) + 1 : 1;
        const genero: Genero = { id: nextId, ...data };
        this.generos.push(genero);
        return genero;
    }

    update(id: number, data: Partial<Omit<Genero, 'id'>>) {
        const idx = this.generos.findIndex(g => g.id === id);
        if (idx === -1) return null;
        this.generos[idx] = { ...this.generos[idx], ...data };
        return this.generos[idx];
    }

    delete(id: number) {
        const before = this.generos.length;
        this.generos = this.generos.filter(g => g.id !== id);
        return this.generos.length < before;
    }
}
