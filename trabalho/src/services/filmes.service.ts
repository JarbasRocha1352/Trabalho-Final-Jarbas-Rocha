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

// ---------- Regras auxiliares (não exportadas) ----------

function garantirEncontrado(
    filme: Filme | undefined
): Filme {
    if (!filme) {
        throw new ErroNegocio(
            'nao-encontrado',
            'Filme não encontrado'
        );
    }
    return filme;
}

function validarClassificacao(
    classificacao: string | undefined
): void {
    if (
        classificacao !== undefined &&
        !['L', '10', '12', '14', '16', '18'].includes(classificacao)
    ) {
        throw new ErroNegocio(
            'regra-violada',
            'Classificação inválida'
        );
    }
}

// ---------- Operações ----------

export function pesquisar(
    filtros: FiltrosFilme
): Promise<Pagina<Filme>> {
    return repositorio.pesquisar(filtros);
}

export async function buscar(
    id: number
): Promise<Filme> {
    return garantirEncontrado(
        await repositorio.buscar(id)
    );
}

export async function criar(
    dados: FilmeNovo
): Promise<Filme> {
    validarClassificacao(dados.classificacao);
    return repositorio.criar(dados);
}

export async function substituir(
    id: number,
    dados: FilmeNovo
): Promise<Filme> {
    await buscar(id);
    validarClassificacao(dados.classificacao);
    return garantirEncontrado(
        await repositorio.substituir(id, dados)
    );
}

export async function atualizar(
    id: number,
    dados: FilmeParcial
): Promise<Filme> {
    await buscar(id);
    validarClassificacao(dados.classificacao);
    return garantirEncontrado(
        await repositorio.atualizar(id, dados)
    );
}

export async function remover(
    id: number
): Promise<void> {
    const filme = await buscar(id);
    // Regra do trabalho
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
        emCartaz: filmes.filter(
            (filme) => filme.emCartaz
        ).length,
        foraDeCartaz: filmes.filter(
            (filme) => !filme.emCartaz
        ).length,
    };
}