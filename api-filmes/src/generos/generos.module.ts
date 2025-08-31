import { Module } from '@nestjs/common';
import { GenerosController } from './generos.controller';
import { GenerosService } from './generos.service';
import { GenerosRepository } from './genero.repository';
import { FilmesRepository } from '../filmes/filmes.repository';

@Module({
  controllers: [GenerosController],
  providers: [GenerosService, GenerosRepository, FilmesRepository],
  exports: [GenerosService, GenerosRepository],
})
export class GenerosModule { }
