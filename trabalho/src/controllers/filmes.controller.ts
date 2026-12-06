import { Request, Response } from 'express';
import { ErroHttp } from '../erros/erro-http';
import * as servico from '../services/filmes.service';
import { StatusHttp } from '../tipos/http';
import { Classificacao, FiltrosFilme } from '../tipos/filme';
import {
    ehCampoOrdenacao,
    ehFilmeNovo,
    ehFilmeParcial,
    lerId,
    lerInteiro,
    lerTexto,
} from '../validacao/filme.validacao';

type RequisicaoComId = Request<{ id: string }>;

const CLASSIFICACOES_VALIDAS: Classificacao[] = ['L', '10', '12', '14', '16', '18'];

// Extrai e valida o parâmetro :id da rota; lança erro 400 se não for um ID válido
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

// Converte o parâmetro de query emCartaz para booleano (ou undefined se omitido);
// lança erro 400 se o valor não for true ou false
function lerBooleano(valor: unknown): boolean | undefined {
    if (valor === undefined) {
        return undefined;
    }
    if (valor === 'true' || valor === true) {
        return true;
    }
    if (valor === 'false' || valor === false) {
        return false;
    }
    throw new ErroHttp(
        StatusHttp.RequisicaoInvalida,
        'emCartaz deve ser true ou false'
    );
}

// Lê e valida o filtro de classificacao da query string;
// lança erro 400 se o valor não estiver entre as classificações permitidas
function lerClassificacao(valor: unknown): Classificacao | undefined {
    const texto = lerTexto(valor);
    if (texto === undefined) {
        return undefined;
    }
    if (!CLASSIFICACOES_VALIDAS.includes(texto as Classificacao)) {
        throw new ErroHttp(
            StatusHttp.RequisicaoInvalida,
            'classificacao deve ser L, 10, 12, 14, 16 ou 18'
        );
    }
    return texto as Classificacao;
}

// Monta e valida o objeto de filtros, paginação e ordenação a partir da query string
function obterFiltros(query: Request['query']): FiltrosFilme {
    const pagina = lerInteiro(query.pagina, 1);
    const limite = lerInteiro(query.limite, 10);
    const ordem = lerTexto(query.ordem);
    const direcao = lerTexto(query.direcao) ?? 'asc';
    const classificacao = lerClassificacao(query.classificacao);
    const emCartaz = lerBooleano(query.emCartaz);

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
        classificacao,
        emCartaz,
        ordem,
        direcao,
        pagina,
        limite,
    };
}

// Lista filmes aplicando filtros, paginação e ordenação, retornando status 200
export async function listar(
    req: Request,
    res: Response
): Promise<void> {
    const resultado = await servico.pesquisar(
        obterFiltros(req.query)
    );
    res.status(StatusHttp.OK).json(resultado);
}

// Busca um filme específico pelo :id da URL e retorna status 200
export async function buscar(
    req: RequisicaoComId,
    res: Response
): Promise<void> {
    const filme = await servico.buscar(
        obterId(req)
    );
    res.status(StatusHttp.OK).json(filme);
}

// Valida o corpo da requisição e cria um novo filme, retornando status 201 e header Location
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

// Valida o corpo completo e substitui todos os dados de um filme existente (PUT), retornando 200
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

// Valida os campos enviados e atualiza parcialmente um filme existente (PATCH), retornando 200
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

// Remove um filme pelo :id e retorna status 204 sem conteúdo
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

// Busca e retorna estatísticas gerais dos filmes com status 200
export async function estatisticas(
    req: Request,
    res: Response
): Promise<void> {
    res
        .status(StatusHttp.OK)
        .json(await servico.estatisticas());
}