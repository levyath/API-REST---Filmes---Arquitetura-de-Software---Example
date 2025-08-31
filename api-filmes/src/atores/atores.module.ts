import { Module } from '@nestjs/common';
import { AtoresController } from './atores.controller';
import { AtoresService } from './atores.service';
import { AtoresRepository } from './atores.repository';
import { FilmesRepository } from '../filmes/filmes.repository';

@Module({
  controllers: [AtoresController],
  providers: [AtoresService, AtoresRepository, FilmesRepository],
  exports: [AtoresService, AtoresRepository],
})
export class AtoresModule { }
