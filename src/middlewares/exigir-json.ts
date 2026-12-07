import { NextFunction, Request, Response } from 'express';
import { StatusHttp } from '../tipos/http';

// Middleware que valida se a requisição possui Content-Type application/json;
// caso contrário, responde com 415 (Tipo Não Suportado) e interrompe o fluxo
export function exigirJson(req: Request, res: Response, next: NextFunction): void {
    if (!req.is('application/json')) {
        res.status(StatusHttp.TipoNaoSuportado).json({
            erro: 'O corpo deve ser enviado com Content-Type: application/json',
        });
        return; // encerra o ciclo: o handler da rota NÃO é executado
    }
    next(); // tudo certo: segue para o handler
}