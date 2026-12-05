import { ErroNegocio } from '../erros/erro-negocio';
import * as repositorio from '../repositorios/filmes.repositorio';
import {
    Estatisticas,
    FiltrosFilme,
    Pagina,
    Filme,
    FilmeNovo,
    FilmeParcial,
} from '../tipos/filme';

function garantirEncontrado(filme: Filme | undefined): Filme {
    if (!filme) {
        throw new ErroNegocio('nao-encontrado', 'Filme não encontrado');
    }
    return filme;
}

function validarClassificacao(classificacao: string | undefined): void {
    if (
        classificacao !== undefined &&
        !['L', '10', '12', '14', '16', '18'].includes(classificacao)
    ) {
        throw new ErroNegocio('regra-violada', 'Classificação inválida');
    }
}

function validarDuracao(duracaoMinutos: number | undefined): void {
    if (duracaoMinutos !== undefined && duracaoMinutos <= 0) {
        throw new ErroNegocio('regra-violada', 'A duração deve ser maior que zero minutos');
    }
}

function validarPrecoIngresso(precoIngresso: number | undefined): void {
    if (precoIngresso !== undefined && precoIngresso <= 0) {
        throw new ErroNegocio('regra-violada', 'O preço do ingresso deve ser maior que zero');
    }
}

async function garantirTituloDisponivel(
    titulo: string | undefined,
    idAtual?: number
): Promise<void> {
    if (titulo === undefined) {
        return;
    }
    const existente = await repositorio.buscarPorTitulo(titulo);
    if (existente && existente.id !== idAtual) {
        throw new ErroNegocio(
            'conflito',
            `Já existe um filme cadastrado com o título "${titulo}"`
        );
    }
}

export function pesquisar(filtros: FiltrosFilme): Promise<Pagina<Filme>> {
    return repositorio.pesquisar(filtros);
}

export async function buscar(id: number): Promise<Filme> {
    return garantirEncontrado(await repositorio.buscar(id));
}

export async function criar(dados: FilmeNovo): Promise<Filme> {
    validarClassificacao(dados.classificacao);
    validarDuracao(dados.duracaoMinutos);
    validarPrecoIngresso(dados.precoIngresso);
    await garantirTituloDisponivel(dados.titulo);
    return repositorio.criar(dados);
}

export async function substituir(id: number, dados: FilmeNovo): Promise<Filme> {
    await buscar(id);
    validarClassificacao(dados.classificacao);
    validarDuracao(dados.duracaoMinutos);
    validarPrecoIngresso(dados.precoIngresso);
    await garantirTituloDisponivel(dados.titulo, id);
    return garantirEncontrado(await repositorio.substituir(id, dados));
}

export async function atualizar(id: number, dados: FilmeParcial): Promise<Filme> {
    await buscar(id);
    validarClassificacao(dados.classificacao);
    validarDuracao(dados.duracaoMinutos);
    validarPrecoIngresso(dados.precoIngresso);
    await garantirTituloDisponivel(dados.titulo, id);
    return garantirEncontrado(await repositorio.atualizar(id, dados));
}

export async function remover(id: number): Promise<void> {
    const filme = await buscar(id);
    if (filme.emCartaz) {
        throw new ErroNegocio(
            'conflito',
            'Filmes em cartaz não podem ser removidos.'
        );
    }
    await repositorio.remover(id);
}

export async function estatisticas(): Promise<Estatisticas> {
    const filmes = await repositorio.listar();
    return {
        total: filmes.length,
        emCartaz: filmes.filter((filme) => filme.emCartaz).length,
        foraDeCartaz: filmes.filter((filme) => !filme.emCartaz).length,
    };
}