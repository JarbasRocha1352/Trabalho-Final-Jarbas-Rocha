export type Classificacao = 'L' | '10' | '12' | '14' | '16' | '18';

export interface Filme {
    readonly id: number;
    titulo: string;
    precoIngresso: number;
    duracaoMinutos: number;
    classificacao: Classificacao;
    dataEstreia: Date;
    sinopse: string;
    emCartaz: boolean;
}

export type FilmeNovo = Omit<Filme, 'id' | 'dataEstreia'> & {
    dataEstreia: string | Date;
};

export type FilmeParcial = Partial<FilmeNovo>;

export type CampoOrdenacao =
    | 'titulo'
    | 'precoIngresso'
    | 'duracaoMinutos'
    | 'classificacao'
    | 'dataEstreia';

export type Direcao = 'asc' | 'desc';

export interface FiltrosFilme {
    busca?: string;
    classificacao?: Classificacao;
    emCartaz?: boolean;
    ordem?: CampoOrdenacao;
    direcao: Direcao;
    pagina: number;
    limite: number;
}

export interface Pagina<T> {
    dados: T[];
    total: number;
    pagina: number;
    limite: number;
}

export interface Estatisticas {
    total: number;
    emCartaz: number;
    foraDeCartaz: number;
}