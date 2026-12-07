import { NextFunction, Request, Response } from 'express';
import { ErroHttp } from '../erros/erro-http';
import { StatusHttp } from '../tipos/http';
import { ambiente } from '../config/ambiente';
import { ErroNegocio, TipoErroNegocio } from '../erros/erro-negocio';

// Mapeia cada tipo de erro de negócio para o respectivo código de status HTTP
const STATUS_POR_TIPO: Record<TipoErroNegocio, StatusHttp> = {
    'nao-encontrado': StatusHttp.NaoEncontrado,
    'conflito': StatusHttp.Conflito,
    'regra-violada': StatusHttp.EntidadeInvalida,
};

// Middleware global de tratamento de erros do Express: exige 4 parâmetros e 
// converte erros da aplicação, do Express ou falhas inesperadas em respostas JSON adequadas
export function tratarErros(erro: unknown, req: Request, res: Response, next: NextFunction): void {
    // 0. Se a resposta já começou a ser enviada, deixa o Express encerrar a conexão
    if (res.headersSent) {
        next(erro);
        return;
    }
    // 1. Erros previstos da nossa aplicação
    if (erro instanceof ErroHttp) {
        res.status(erro.status).json({ erro: erro.message });
        return;
    }
    // 1b. Erros de negócio, vindos dos services
    if (erro instanceof ErroNegocio) {
        res.status(STATUS_POR_TIPO[erro.tipo]).json({ erro: erro.message });
        return;
    }
    // 2. Erros do cliente gerados pelo Express (JSON malformado, corpo grande demais)
    if (erro instanceof Error && 'status' in erro && typeof erro.status === 'number' && erro.status < 500) {
        res.status(erro.status).json({ erro: erro.message });
        return;
    }
    // 3. Qualquer outra coisa é uma falha inesperada
    console.error(erro);
    if (ambiente.emProducao) {
        res.status(StatusHttp.ErroInterno).json({ erro: 'Erro interno do servidor' });
        return;
    }

    // Só em desenvolvimento: ajuda a depurar sem abrir o terminal
    res.status(StatusHttp.ErroInterno).json({
        erro: 'Erro interno do servidor',
        detalhe: String(erro),
    });
}