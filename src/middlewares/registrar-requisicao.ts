import { NextFunction, Request, Response } from 'express';

// Middleware que registra no console o método, a URL original, 
// o status HTTP e a duração total em milissegundos assim que a resposta termina de ser enviada
export function registrarRequisicao(req: Request, res: Response, next: NextFunction): void {
    const inicio = Date.now();
    res.on('finish', () => {
        console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - inicio}ms)`);
    });
    next();
}