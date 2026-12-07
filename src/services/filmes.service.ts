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

// Garante que um filme existe; caso contrário, lança um erro de negócio do tipo 'nao-encontrado'
function garantirEncontrado(filme: Filme | undefined): Filme {
    if (!filme) {
        throw new ErroNegocio('nao-encontrado', 'Filme não encontrado');
    }
    return filme;
}

// Valida se a classificação indicativa pertence aos valores permitidos quando informada
function validarClassificacao(classificacao: string | undefined): void {
    if (
        classificacao !== undefined &&
        !['L', '10', '12', '14', '16', '18'].includes(classificacao)
    ) {
        throw new ErroNegocio('regra-violada', 'Classificação inválida');
    }
}

// Valida se a duração do filme em minutos é maior que zero quando informada
function validarDuracao(duracaoMinutos: number | undefined): void {
    if (duracaoMinutos !== undefined && duracaoMinutos <= 0) {
        throw new ErroNegocio('regra-violada', 'A duração deve ser maior que zero minutos');
    }
}

// Valida se o preço do ingresso é maior que zero quando informado
function validarPrecoIngresso(precoIngresso: number | undefined): void {
    if (precoIngresso !== undefined && precoIngresso <= 0) {
        throw new ErroNegocio('regra-violada', 'O preço do ingresso deve ser maior que zero');
    }
}

// Verifica se o título já está em uso por outro filme (desconsiderando o próprio idAtual em edições)
// e lança conflito se estiver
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

// Delega ao repositório a pesquisa paginada e filtrada de filmes
export function pesquisar(filtros: FiltrosFilme): Promise<Pagina<Filme>> {
    return repositorio.pesquisar(filtros);
}

// Busca um filme por ID e garante sua existência, lançando erro caso não seja encontrado
export async function buscar(id: number): Promise<Filme> {
    return garantirEncontrado(await repositorio.buscar(id));
}

// Valida as regras de negócio e a unicidade do título antes de criar um novo filme
export async function criar(dados: FilmeNovo): Promise<Filme> {
    validarClassificacao(dados.classificacao);
    validarDuracao(dados.duracaoMinutos);
    validarPrecoIngresso(dados.precoIngresso);
    await garantirTituloDisponivel(dados.titulo);
    return repositorio.criar(dados);
}

// Verifica a existência do filme, valida os dados e substitui integralmente o registro
export async function substituir(id: number, dados: FilmeNovo): Promise<Filme> {
    await buscar(id);
    validarClassificacao(dados.classificacao);
    validarDuracao(dados.duracaoMinutos);
    validarPrecoIngresso(dados.precoIngresso);
    await garantirTituloDisponivel(dados.titulo, id);
    return garantirEncontrado(await repositorio.substituir(id, dados));
}

// Verifica a existência do filme, valida os campos enviados e aplica atualização parcial
export async function atualizar(id: number, dados: FilmeParcial): Promise<Filme> {
    await buscar(id);
    validarClassificacao(dados.classificacao);
    validarDuracao(dados.duracaoMinutos);
    validarPrecoIngresso(dados.precoIngresso);
    await garantirTituloDisponivel(dados.titulo, id);
    return garantirEncontrado(await repositorio.atualizar(id, dados));
}

// Remove um filme por ID após verificar se ele existe e impedir a exclusão caso esteja em cartaz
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

// Calcula e retorna os totais de filmes cadastrados, em cartaz e fora de cartaz
export async function estatisticas(): Promise<Estatisticas> {
    const filmes = await repositorio.listar();
    return {
        total: filmes.length,
        emCartaz: filmes.filter((filme) => filme.emCartaz).length,
        foraDeCartaz: filmes.filter((filme) => !filme.emCartaz).length,
    };
}