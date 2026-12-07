import { prisma } from '../config/banco';
import { Filme as FilmeBanco } from '../generated/prisma/client';
import {
  Classificacao,
  Filme,
  FilmeNovo,
  FilmeParcial,
  FiltrosFilme,
  Pagina,
} from '../tipos/filme';

// Converte um registro retornado pelo Prisma para o formato de domínio Filme (normalizando valores monetários, data ISO e sinopse)
function paraFilme(registro: FilmeBanco): Filme {
  return {
    id: registro.id,
    titulo: registro.titulo,
    precoIngresso: Number(registro.precoIngresso),
    duracaoMinutos: registro.duracaoMinutos,
    classificacao: registro.classificacao as Classificacao,
    dataEstreia: registro.dataEstreia.toISOString().slice(0, 10),
    sinopse: registro.sinopse ?? '',
    emCartaz: registro.emCartaz,
  };
}

// Lista todos os filmes ordenados por ID crescente e convertidos para o modelo de domínio
export async function listar(): Promise<Filme[]> {
  const registros = await prisma.filme.findMany({
    orderBy: { id: 'asc' },
  });
  return registros.map(paraFilme);
}

// Busca um filme específico pelo ID; retorna undefined caso não exista no banco
export async function buscar(id: number): Promise<Filme | undefined> {
  const registro = await prisma.filme.findUnique({
    where: { id },
  });
  return registro ? paraFilme(registro) : undefined;
}

// Busca o primeiro filme correspondente ao título informado; retorna undefined se não encontrado
export async function buscarPorTitulo(titulo: string): Promise<Filme | undefined> {
  const registro = await prisma.filme.findFirst({
    where: { titulo },
  });
  return registro ? paraFilme(registro) : undefined;
}

// Insere um novo filme no banco de dados e retorna o registro convertido para Filme
export async function criar(dados: FilmeNovo): Promise<Filme> {
  const registro = await prisma.filme.create({
    data: {
      titulo: dados.titulo,
      precoIngresso: dados.precoIngresso,
      duracaoMinutos: dados.duracaoMinutos,
      classificacao: dados.classificacao,
      dataEstreia: new Date(dados.dataEstreia),
      sinopse: dados.sinopse,
      emCartaz: dados.emCartaz,
    },
  });
  return paraFilme(registro);
}

// Substitui integralmente os dados de um filme existente pelo ID; retorna undefined se o ID não existir
export async function substituir(id: number, dados: FilmeNovo): Promise<Filme | undefined> {
  if (!(await buscar(id))) {
    return undefined;
  }

  const registro = await prisma.filme.update({
    where: { id },
    data: {
      titulo: dados.titulo,
      precoIngresso: dados.precoIngresso,
      duracaoMinutos: dados.duracaoMinutos,
      classificacao: dados.classificacao,
      dataEstreia: new Date(dados.dataEstreia),
      sinopse: dados.sinopse,
      emCartaz: dados.emCartaz,
    },
  });
  return paraFilme(registro);
}

// Atualiza parcialmente os campos informados de um filme existente pelo ID; 
// retorna undefined se não existir
export async function atualizar(id: number, dados: FilmeParcial): Promise<Filme | undefined> {
  if (!(await buscar(id))) {
    return undefined;
  }
  const registro = await prisma.filme.update({
    where: { id },
    data: {
      titulo: dados.titulo,
      precoIngresso: dados.precoIngresso,
      duracaoMinutos: dados.duracaoMinutos,
      classificacao: dados.classificacao,
      dataEstreia: dados.dataEstreia !== undefined ? new Date(dados.dataEstreia) : undefined,
      sinopse: dados.sinopse,
      emCartaz: dados.emCartaz,
    },
  });
  return paraFilme(registro);
}

// Remove o filme correspondente ao ID informado e retorna true se algum registro foi excluído
export async function remover(id: number): Promise<boolean> {
  const resultado = await prisma.filme.deleteMany({
    where: { id },
  });
  return resultado.count > 0;
}

// Consulta filmes aplicando filtros, ordenação e paginação, retornando os itens 
// e o total de registros correspondentes
export async function pesquisar(filtros: FiltrosFilme): Promise<Pagina<Filme>> {
  const where = {
    titulo: filtros.busca ? { contains: filtros.busca } : undefined,
    classificacao: filtros.classificacao,
    emCartaz: filtros.emCartaz,
  };
  const [registros, total] = await Promise.all([
    prisma.filme.findMany({
      where,
      orderBy: filtros.ordem ? { [filtros.ordem]: filtros.direcao } : { id: 'asc' },
      skip: (filtros.pagina - 1) * filtros.limite,
      take: filtros.limite,
    }),
    prisma.filme.count({ where }),
  ]);
  return {
    dados: registros.map(paraFilme),
    total,
    pagina: filtros.pagina,
    limite: filtros.limite,
  };
}