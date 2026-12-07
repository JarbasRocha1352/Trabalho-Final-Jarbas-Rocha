import { Request, Response } from 'express';
import { ErroHttp } from '../erros/erro-http';
import { StatusHttp } from '../tipos/http';

// Lança um ErroHttp 405 indicando que o método HTTP usado não é permitido na URI solicitada
export function metodoNaoPermitido(req: Request, res: Response): void {
    throw new ErroHttp(StatusHttp.MetodoNaoPermitido,
        `Método ${req.method} não permitido nesta URI`);
}