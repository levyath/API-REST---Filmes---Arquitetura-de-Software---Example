import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { AtoresService } from './atores.service';
import { CreateAtorDto } from './dto/create-ator.dto';
import { UpdateAtorDto } from './dto/update-ator.dto';

@Controller('atores')
export class AtoresController {
    constructor(private readonly atoresService: AtoresService) { }

    @Get()
    getAll() {
        return this.atoresService.getAll();
    }

    @Get(':id')
    getById(@Param('id') id: string) {
        return this.atoresService.getById(Number(id));
    }

    @Post()
    create(@Body() ator: CreateAtorDto) {
        return this.atoresService.create(ator);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() data: UpdateAtorDto) {
        return this.atoresService.update(Number(id), data);
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        this.atoresService.delete(Number(id));
        return { message: 'Ator deletado com sucesso' };
    }

    @Get(':id/filmes')
    getFilmes(@Param('id') id: string) {
        return this.atoresService.getFilmesByAtor(Number(id));
    }

    @Post(':id/filmes')
    addFilme(@Param('id') id: string, @Body('filmeId') filmeId: number) {
        return this.atoresService.addFilme(Number(id), filmeId);
    }
}
