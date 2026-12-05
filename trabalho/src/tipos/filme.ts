// Define os valores permitidos para a classificação indicativa.
// O TypeScript impede que outros valores sejam utilizados.
export type Classificacao = 'L' | '10' | '12' | '14' | '16' | '18';

// Representa a entidade Filme do sistema.
export interface Filme {
    readonly id: number;
    titulo: string;
    duracaoMinutos: number;
    classificacao: Classificacao;
    dataEstreia: Date;
    sinopse: string;
    emCartaz: boolean;
}

// Dados necessários para cadastrar um novo filme.
// O campo id é removido porque será gerado automaticamente.
export type FilmeNovo = Omit<Filme, 'id'>;

// Utilizado para atualizações parciais.
// Permite alterar apenas os campos desejados.
export type FilmeParcial = Partial<FilmeNovo>;

// Campos disponíveis para ordenação das consultas.
export type CampoOrdenacao =
    | 'titulo'
    | 'duracaoMinutos'
    | 'classificacao'
    | 'dataEstreia';
// Direção da ordenação.
export type Direcao = 'asc' | 'desc';

// Filtros utilizados para pesquisar filmes.
export interface FiltrosFilme {
    // Texto para busca pelo título.
    busca?: string;
    // Filtra por classificação indicativa.
    classificacao?: Classificacao;
    // Filtra filmes que estão ou não em cartaz.
    emCartaz?: boolean;
    // Campo escolhido para ordenação.
    ordem?: CampoOrdenacao;
    // Direção da ordenação (crescente ou decrescente).
    direcao: Direcao;
    // Página atual da consulta.
    pagina: number;
    // Quantidade de registros por página.
    limite: number;
}

// Modelo genérico de resposta paginada.
// Pode ser reutilizado para qualquer entidade.
export interface Pagina<T> {
    // Lista de registros encontrados.
    dados: T[];
    // Total de registros existentes.
    total: number;
    // Página atual.
    pagina: number;
    // Quantidade de registros por página.
    limite: number;
}

// Estatísticas gerais dos filmes cadastrados.
export interface Estatisticas {
    // Quantidade total de filmes.
    total: number;
    // Quantidade de filmes atualmente em cartaz.
    emCartaz: number;
    // Quantidade de filmes fora de cartaz.
    foraDeCartaz: number;
}