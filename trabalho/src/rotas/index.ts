import { Router } from 'express';
import { filmesRotas } from './filmes.rotas';

export const rotas = Router();

rotas.use('/filmes', filmesRotas);
// Novos recursos entram aqui, uma linha cada:
// rotas.use('/categorias', categoriasRotas);