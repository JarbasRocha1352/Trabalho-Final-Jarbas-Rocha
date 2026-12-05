import { Request, Response } from 'express';
import { ErroHttp } from '../erros/erro-http';
import * as servico from '../services/filmes.service';
import { StatusHttp } from '../tipos/http';
import { FiltrosFilme } from '../tipos/filme';
import {
    ehCampoOrdenacao,
    ehFilmeNovo,
    ehFilmeParcial,
    lerId,
    lerInteiro,
    lerTexto,
} from '../validacao/filme.validacao';
type RequisicaoComId = Request<{ id: string }>;
// Lê o :id da rota ou lança 400
function obterId(req: RequisicaoComId): number {
    const id = lerId(req.params.id);
    if (id === undefined) {
        throw new ErroHttp(
            StatusHttp.RequisicaoInvalida,
            'Id inválido'
        );
    }
    return id;
}

// Lê e valida a query string da listagem
function obterFiltros(query: Request['query']): FiltrosFilme {
    const pagina = lerInteiro(query.pagina, 1);
    const limite = lerInteiro(query.limite, 10);
    const ordem = lerTexto(query.ordem);
    const direcao = lerTexto(query.direcao) ?? 'asc';

    if (pagina === undefined || limite === undefined || limite > 100) {
        throw new ErroHttp(
            StatusHttp.RequisicaoInvalida,
            'pagina e limite devem ser inteiros positivos (limite máximo: 100)'
        );
    }
    if (ordem !== undefined && !ehCampoOrdenacao(ordem)) {
        throw new ErroHttp(
            StatusHttp.RequisicaoInvalida,
            'ordem inválida'
        );
    }
    if (direcao !== 'asc' && direcao !== 'desc') {
        throw new ErroHttp(
            StatusHttp.RequisicaoInvalida,
            'direcao deve ser asc ou desc'
        );
    }
    return {
        busca: lerTexto(query.busca),
        classificacao: lerTexto(query.classificacao),
        ordem,
        direcao,
        pagina,
        limite,
    };
}

export async function listar(
    req: Request,
    res: Response
): Promise<void> {
    const resultado = await servico.pesquisar(
        obterFiltros(req.query)
    );
    res.status(StatusHttp.OK).json(resultado);
}

export async function buscar(
    req: RequisicaoComId,
    res: Response
): Promise<void> {
    const filme = await servico.buscar(
        obterId(req)
    );
    res.status(StatusHttp.OK).json(filme);
}

export async function criar(
    req: Request,
    res: Response
): Promise<void> {
    const corpo: unknown = req.body;
    if (!ehFilmeNovo(corpo)) {
        throw new ErroHttp(
            StatusHttp.EntidadeInvalida,
            'Campos obrigatórios inválidos'
        );
    }
    const novo = await servico.criar(corpo);
    res
        .status(StatusHttp.Criado)
        .location(`/filmes/${novo.id}`)
        .json(novo);
}

export async function substituir(
    req: RequisicaoComId,
    res: Response
): Promise<void> {
    const id = obterId(req);
    const corpo: unknown = req.body;
    if (!ehFilmeNovo(corpo)) {
        throw new ErroHttp(
            StatusHttp.EntidadeInvalida,
            'Campos obrigatórios inválidos'
        );
    }
    res
        .status(StatusHttp.OK)
        .json(await servico.substituir(id, corpo));
}

export async function atualizar(
    req: RequisicaoComId,
    res: Response
): Promise<void> {
    const id = obterId(req);
    const corpo: unknown = req.body;
    if (!ehFilmeParcial(corpo)) {
        throw new ErroHttp(
            StatusHttp.EntidadeInvalida,
            'Campos com tipo inválido'
        );
    }
    res
        .status(StatusHttp.OK)
        .json(await servico.atualizar(id, corpo));
}

export async function remover(
    req: RequisicaoComId,
    res: Response
): Promise<void> {
    await servico.remover(
        obterId(req)
    );
    res
        .status(StatusHttp.SemConteudo)
        .end();
}

export async function estatisticas(
    req: Request,
    res: Response
): Promise<void> {
    res
        .status(StatusHttp.OK)
        .json(await servico.estatisticas());
}
