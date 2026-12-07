import { CampoOrdenacao, Classificacao, FilmeNovo, FilmeParcial } from '../tipos/filme';

// Lista em tempo de execução das classificações indicativas aceitas pela API;
// o tipo "Classificacao" existe apenas em tempo de compilação no TypeScript
const CLASSIFICACOES: string[] = ['L', '10', '12', '14', '16', '18'];

// Type guard que verifica se o valor é uma classificação indicativa válida em runtime,
// evitando que entradas inválidas cheguem ao banco de dados ou às regras de negócio
function ehClassificacao(valor: unknown): valor is Classificacao {
    return typeof valor === 'string' && CLASSIFICACOES.includes(valor);
}

// Verifica se o valor é uma string representando uma data válida (ex.: "2000-07-21" ou ISO completo)
// usando Date.parse, que retorna NaN quando a data é inválida
function ehData(valor: unknown): boolean {
    return typeof valor === 'string' && !Number.isNaN(Date.parse(valor));
}

// Converte e valida o parâmetro :id da URL como número inteiro positivo;
// retorna undefined para valores inválidos como "abc", 0, -1 ou números decimais
export function lerId(texto: string): number | undefined {
    const id = Number(texto);
    return Number.isInteger(id) && id > 0 ? id : undefined;
}

// Type guard para payloads de POST e PUT: valida se o corpo é um objeto não nulo
// e contém todos os campos obrigatórios de FilmeNovo com os tipos esperados
export function ehFilmeNovo(valor: unknown): valor is FilmeNovo {
    if (typeof valor !== 'object' || valor === null) {
        return false;
    }
    const candidato = valor as Record<string, unknown>;
    return (
        typeof candidato.titulo === 'string' &&
        typeof candidato.precoIngresso === 'number' &&
        typeof candidato.duracaoMinutos === 'number' &&
        ehClassificacao(candidato.classificacao) &&
        ehData(candidato.dataEstreia) &&
        typeof candidato.sinopse === 'string' &&
        typeof candidato.emCartaz === 'boolean'
    );
}

// Type guard para payloads de PATCH: permite campos omitidos (undefined)
// e valida apenas os campos enviados para garantir atualização parcial tipada com segurança
export function ehFilmeParcial(valor: unknown): valor is FilmeParcial {
    if (typeof valor !== 'object' || valor === null) {
        return false;
    }
    const candidato = valor as Record<string, unknown>;
    return (
        (candidato.titulo === undefined || typeof candidato.titulo === 'string') &&
        (candidato.precoIngresso === undefined || typeof candidato.precoIngresso === 'number') &&
        (candidato.duracaoMinutos === undefined || typeof candidato.duracaoMinutos === 'number') &&
        (candidato.classificacao === undefined || ehClassificacao(candidato.classificacao)) &&
        (candidato.dataEstreia === undefined || ehData(candidato.dataEstreia)) &&
        (candidato.sinopse === undefined || typeof candidato.sinopse === 'string') &&
        (candidato.emCartaz === undefined || typeof candidato.emCartaz === 'boolean')
    );
}

// Lê e normaliza (com trim) um valor de query string como texto não vazio;
// retorna undefined caso esteja ausente, não seja string ou fique vazio após o trim
export function lerTexto(valor: unknown): string | undefined {
    return typeof valor === 'string' && valor.trim() !== '' ? valor.trim() : undefined;
}

// Converte um parâmetro de query string para número;
// retorna undefined se ausente ou NaN quando o texto não representa um número válido
export function lerNumero(valor: unknown): number | undefined {
    const texto = lerTexto(valor);
    return texto === undefined ? undefined : Number(texto);
}

// Lê um inteiro positivo de paginação/limite da query string,
// aplicando o valor padrão quando ausente ou retornando undefined se inválido
export function lerInteiro(valor: unknown, padrao: number): number | undefined {
    const texto = lerTexto(valor);
    return texto === undefined ? padrao : lerId(texto);
}

// Lista de campos permitidos para ordenação na listagem de filmes (?ordem=...)
const CAMPOS_ORDENACAO: string[] = [
    'titulo',
    'precoIngresso',
    'duracaoMinutos',
    'classificacao',
    'dataEstreia',
];

// Type guard que verifica se o campo solicitado em ?ordem= pertence à lista permitida
export function ehCampoOrdenacao(valor: string): valor is CampoOrdenacao {
    return CAMPOS_ORDENACAO.includes(valor);
}