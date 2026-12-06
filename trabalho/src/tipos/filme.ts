// Tipos de classificação indicativa permitidos para os filmes da API
export type Classificacao = 'L' | '10' | '12' | '14' | '16' | '18';

// Representação completa de um filme no domínio da aplicação, com id somente leitura
export interface Filme {
    readonly id: number;
    titulo: string;
    precoIngresso: number;
    duracaoMinutos: number;
    classificacao: Classificacao;
    dataEstreia: string;
    sinopse: string;
    emCartaz: boolean;
}

// Payload usado na criação ou substituição completa de um filme, sem id e aceitando dataEstreia como string ou Date
export type FilmeNovo = Omit<Filme, 'id' | 'dataEstreia'> & {
    dataEstreia: string | Date;
};

// Payload usado em atualizações parciais (PATCH), tornando todos os campos de FilmeNovo opcionais
export type FilmeParcial = Partial<FilmeNovo>;

// Campos permitidos para ordenação de filmes nas consultas
export type CampoOrdenacao =
    | 'titulo'
    | 'precoIngresso'
    | 'duracaoMinutos'
    | 'classificacao'
    | 'dataEstreia';

// Direção da ordenação (crescente ou decrescente)
export type Direcao = 'asc' | 'desc';

// Parâmetros aceitos para filtrar, ordenar e paginar a listagem de filmes
export interface FiltrosFilme {
    busca?: string;
    classificacao?: Classificacao;
    emCartaz?: boolean;
    ordem?: CampoOrdenacao;
    direcao: Direcao;
    pagina: number;
    limite: number;
}

// Estrutura genérica de resposta paginada contendo os itens da página e metadados de paginação
export interface Pagina<T> {
    dados: T[];
    total: number;
    pagina: number;
    limite: number;
}

// Resumo quantitativo dos filmes cadastrados por status de exibição
export interface Estatisticas {
    total: number;
    emCartaz: number;
    foraDeCartaz: number;
}