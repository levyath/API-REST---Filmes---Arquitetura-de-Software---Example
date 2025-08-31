import { Module } from '@nestjs/common';
import { FilmesController } from './filmes.controller';
import { FilmesService } from './filmes.service';
import { FilmesRepository } from './filmes.repository';
import { AtoresRepository } from '../atores/atores.repository';
import { GenerosRepository } from '../generos/genero.repository';

@Module({
  controllers: [FilmesController],
  providers: [FilmesService, FilmesRepository, AtoresRepository, GenerosRepository],
  exports: [FilmesService, FilmesRepository],
})
export class FilmesModule { }
