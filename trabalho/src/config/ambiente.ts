import dotenv from 'dotenv';

// Lê o arquivo .env da raiz do projeto e preenche o process.env
dotenv.config({ quiet: true });

// Devolve o valor da variável ou interrompe a inicialização
function obrigatoria(nome: string): string {
    const valor = process.env[nome];
    if (valor === undefined || valor.trim() === '') {
        throw new Error(`Variável de ambiente obrigatória ausente: ${nome}`);
    }
    return valor;
}

function lerPorta(): number {
    const porta = Number(obrigatoria('PORTA'));
    if (!Number.isInteger(porta) || porta < 1 || porta > 65535) {
        throw new Error(
            'PORTA deve ser um número inteiro entre 1 e 65535'
        );
    }
    return porta;
}

const nodeEnv = process.env.NODE_ENV ?? 'development';

export const ambiente = {
    porta: lerPorta(),
    nodeEnv,
    emProducao: nodeEnv === 'production',
    limiteCorpo: process.env.LIMITE_CORPO ?? '10kb',
    // Nome da sua API
    nomeApi: process.env.NOME_API ?? 'API de Cinema',
    // Você vai precisar disso quando chegar na parte do Prisma
    databaseUrl: obrigatoria('DATABASE_URL'),
};
