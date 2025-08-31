import { Module } from '@nestjs/common';
import { FilmesModule } from './filmes/filmes.module';
import { AtoresModule } from './atores/atores.module';
import { GenerosModule } from './generos/generos.module';

@Module({
  imports: [FilmesModule, AtoresModule, GenerosModule],
})
export class AppModule { }
