import { Router } from 'express';
import { cinemaRotas } from './filmes.rotas';

export const rotas = Router();

rotas.use('/produtos', cinemaRotas);
// Novos recursos entram aqui, uma linha cada:
// rotas.use('/categorias', categoriasRotas);
