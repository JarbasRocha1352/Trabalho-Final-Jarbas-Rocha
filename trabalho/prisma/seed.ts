import { prisma } from '../src/config/banco';

const filmes = [
    {
        titulo: 'Interestelar',
        precoIngresso: 28.0,
        duracaoMinutos: 169,
        classificacao: '12',
        dataEstreia: new Date('2014-11-06'),
        sinopse: 'Um grupo de astronautas viaja através de um buraco de minhoca em busca de um novo lar para a humanidade.',
        emCartaz: true,
    },
    {
        titulo: 'Oppenheimer',
        precoIngresso: 32.0,
        duracaoMinutos: 180,
        classificacao: '14',
        dataEstreia: new Date('2023-07-20'),
        sinopse: 'A história do físico J. Robert Oppenheimer e o desenvolvimento da bomba atômica.',
        emCartaz: true,
    },
    {
        titulo: 'Meu Amigo Totoro',
        precoIngresso: 22.0,
        duracaoMinutos: 86,
        classificacao: 'L',
        dataEstreia: new Date('1988-04-16'),
        sinopse: 'Duas irmãs se mudam para o interior e descobrem criaturas mágicas da floresta.',
        emCartaz: false,
    },
    {
        titulo: 'Duna: Parte 2',
        precoIngresso: 30.0,
        duracaoMinutos: 166,
        classificacao: '14',
        dataEstreia: new Date('2024-02-29'),
        sinopse: 'Paul Atreides se une a Chani e aos Fremen em busca de vingança.',
        emCartaz: true,
    },
];

async function semear(): Promise<void> {
    await prisma.filme.deleteMany(); // começa do zero
    await prisma.filme.createMany({ data: filmes });
    console.log(`${filmes.length} filmes cadastrados.`);
}

semear()
    .catch((erro) => {
        console.error(erro);
        process.exitCode = 1;
    })
    .finally(()=> prisma.$disconnect());