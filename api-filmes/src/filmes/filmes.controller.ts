import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { FilmesService } from './filmes.service';
import { CreateFilmeDto } from './dto/create-filme.dto';
import { UpdateFilmeDto } from './dto/update-filme.dto';

@Controller('filmes')
export class FilmesController {
    constructor(private readonly filmesService: FilmesService) { }

    @Get()
    getAll() {
        return this.filmesService.getAll();
    }

    @Get(':id')
    getById(@Param('id') id: number) {
        return this.filmesService.getById(Number(id));
    }

    @Post()
    create(@Body() dto: CreateFilmeDto) {
        return this.filmesService.create(dto);
    }

    @Put(':id')
    update(@Param('id') id: number, @Body() dto: UpdateFilmeDto) {
        return this.filmesService.update(Number(id), dto);
    }

    @Delete(':id')
    delete(@Param('id') id: number) {
        this.filmesService.delete(Number(id));
        return { message: 'Filme deletado com sucesso' };
    }

    @Get(':id/atores')
    getAtores(@Param('id') id: number) {
        return this.filmesService.getAtoresByFilme(Number(id));
    }

    @Post(':id/atores')
    addAtor(@Param('id') id: number, @Body('atorId') atorId: number) {
        return this.filmesService.addAtor(Number(id), Number(atorId));
    }

    // (opcional) gênero do filme
    @Get(':id/genero')
    getGenero(@Param('id') id: number) {
        return this.filmesService.getGeneroByFilme(Number(id));
    }

    @Post(':id/genero')
    setGenero(@Param('id') id: number, @Body('generoId') generoId: number) {
        return this.filmesService.setGenero(Number(id), Number(generoId));
    }
}
