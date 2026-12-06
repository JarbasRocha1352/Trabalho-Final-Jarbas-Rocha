import { Request, Response } from 'express';
import { ErroHttp } from '../erros/erro-http';
import { StatusHttp } from '../tipos/http';

// Middleware fallback que lança um ErroHttp 404 
// quando nenhuma rota anterior corresponde ao método e caminho solicitados
export function rotaNaoEncontrada(req: Request, res: Response): void {
    throw new ErroHttp(StatusHttp.NaoEncontrado,
        `Rota ${req.method} ${req.path} não encontrada`);
}