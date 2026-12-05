import { NextFunction, Request, Response } from 'express';
import { StatusHttp } from '../tipos/http';
// Só deixa passar corpos declarados como JSON
export function exigirJson(req: Request, res: Response, next: NextFunction): void {
    if (!req.is('application/json')) {
        res.status(StatusHttp.TipoNaoSuportado).json({
            erro: 'O corpo deve ser enviado com Content-Type: application/json',
        });
        return; // encerra o ciclo: o handler da rota NÃO é executado
    }
    next(); // tudo certo: segue para o handler
}