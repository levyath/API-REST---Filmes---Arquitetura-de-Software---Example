import { Controller, Get, Param, Post, Put, Delete, Body } from '@nestjs/common';
import { GenerosService } from './generos.service';
import { FilmesRepository } from '../filmes/filmes.repository';
import { CreateGeneroDto } from './dto/create-genero.dto';

@Controller('generos')
export class GenerosController {
    constructor(
        private readonly generosService: GenerosService,
        private readonly filmesRepo: FilmesRepository,
    ) { }

    @Get()
    getAll() {
        return this.generosService.getAll();
    }

    @Get(':id')
    getById(@Param('id') id: string) {
        return this.generosService.getById(Number(id));
    }

    @Post()
    create(@Body() dto: CreateGeneroDto) {
        return this.generosService.create(dto);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() dto: Partial<CreateGeneroDto>) {
        return this.generosService.update(Number(id), dto);
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.generosService.delete(Number(id));
    }

    @Get(':id/filmes')
    getFilmesDoGenero(@Param('id') id: string) {
        const generoId = Number(id);
        return this.filmesRepo.findAll().filter(f => f.generoId === generoId);
    }
}
