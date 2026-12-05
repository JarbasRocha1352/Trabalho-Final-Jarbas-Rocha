import { NextFunction, Request, Response } from 'express';

// Registra no terminal cada requisição e o tempo que levou (Aula 22)
export function registrarRequisicao(req: Request, res: Response, next: NextFunction): void {
    const inicio = Date.now();
    res.on('finish', () => {
        console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - inicio}ms)`);
    });
    next();
}
