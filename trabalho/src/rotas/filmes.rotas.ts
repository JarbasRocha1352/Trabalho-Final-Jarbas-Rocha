import { Router } from 'express';
import * as controller from '../controllers/filmes.controller';
import { exigirJson } from '../middlewares/exigir-json';
import { metodoNaoPermitido } from '../middlewares/metodo-nao-permitido';

export const filmesRotas = Router();

// Estatísticas
filmesRotas.get('/estatisticas', controller.estatisticas);

filmesRotas.route('/')
    .get(controller.listar)
    .post(exigirJson, controller.criar)
    .all(metodoNaoPermitido);

filmesRotas.route('/:id')
    .get(controller.buscar)
    .put(exigirJson, controller.substituir)
    .patch(exigirJson, controller.atualizar)
    .delete(controller.remover)
    .all(metodoNaoPermitido);