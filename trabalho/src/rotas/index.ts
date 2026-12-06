import { Router } from 'express';
import { filmesRotas } from './filmes.rotas';

// Roteador principal da aplicação que centraliza e monta os sub-roteadores de cada recurso
export const rotas = Router();

// Registra todas as rotas de filmes sob o prefixo /filmes; novos recursos seguem o mesmo padrão
rotas.use('/filmes', filmesRotas);
// Novos recursos entram aqui, uma linha cada:
// rotas.use('/categorias', categoriasRotas);