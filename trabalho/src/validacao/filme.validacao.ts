import { CampoOrdenacao, FilmeNovo, FilmeParcial } from "../tipos/filme";

// Converte o texto do parâmetro em um id válido (inteiro positivo)
export function lerId(texto: string): number | undefined {
    const id = Number(texto);
    return Number.isInteger(id) && id > 0 ? id : undefined;
}

export function ehFilmeNovo(valor: unknown): valor is FilmeNovo {
    if (typeof valor !== 'object' || valor === null) {
        return false;
    }
    const candidato = valor as Record<string, unknown>;
    return (
        typeof candidato.titulo === 'string' &&
        typeof candidato.precoIngresso === 'number' &&
        typeof candidato.duracaoMinutos === 'number' &&
        typeof candidato.classificacao === 'string' &&
        typeof candidato.dataEstreia === 'string'
    );
}

// Aceita qualquer subconjunto dos campos, desde que com o tipo certo
export function ehFilmeParcial(valor: unknown): valor is FilmeParcial {
    if (typeof valor !== 'object' || valor === null) {
        return false;
    }
    const candidato = valor as Record<string, unknown>;
    return (
        (candidato.titulo === undefined || typeof candidato.titulo === 'string') &&
        (candidato.precoIngresso === undefined || typeof candidato.precoIngresso === 'number') &&
        (candidato.duracaoMinutos === undefined || typeof candidato.duracaoMinutos === 'number') &&
        (candidato.classificacao === undefined || typeof candidato.classificacao === 'string') &&
        (candidato.dataEstreia === undefined || typeof candidato.dataEstreia === 'string') &&
        (candidato.sinopse === undefined || typeof candidato.sinopse === 'string') &&
        (candidato.emCartaz === undefined || typeof candidato.emCartaz === 'boolean')
    );
}

// Aceita apenas texto simples e não vazio (ignora listas e ausência)
export function lerTexto(valor: unknown): string | undefined {
  return typeof valor === 'string' && valor.trim() !== '' ? valor.trim() : undefined;
}

// undefined se ausente; NaN se presente mas não numérico
export function lerNumero(valor: unknown): number | undefined {
  const texto = lerTexto(valor);
  return texto === undefined ? undefined : Number(texto);
}

// Valor padrão se ausente; undefined se não for inteiro positivo
export function lerInteiro(valor: unknown, padrao: number): number | undefined {
  const texto = lerTexto(valor);
  return texto === undefined ? padrao : lerId(texto);
}

const CAMPOS_ORDENACAO: string[] = ['titulo', 'precoIngresso', 'duracaoMinutos', 'dataEstreia'];

export function ehCampoOrdenacao(valor: string): valor is CampoOrdenacao {
  return CAMPOS_ORDENACAO.includes(valor);
}