import dotenv from 'dotenv';

// Lê o arquivo .env da raiz do projeto e carrega as variáveis para o process.env
dotenv.config({ quiet: true });

// Busca uma variável de ambiente pelo nome; se estiver ausente ou vazia,
// lança um erro e interrompe a inicialização da aplicação
function obrigatoria(nome: string): string {
    const valor = process.env[nome];
    if (valor === undefined || valor.trim() === '') {
        throw new Error(`Variável de ambiente obrigatória ausente: ${nome}`);
    }
    return valor;
}

// Lê a variável PORTA usando obrigatoria() e valida se é um número inteiro
// válido de porta de rede (entre 1 e 65535)
function lerPorta(): number {
    const porta = Number(obrigatoria('PORTA'));
    if (!Number.isInteger(porta) || porta < 1 || porta > 65535) {
        throw new Error(
            'PORTA deve ser um número inteiro entre 1 e 65535'
        );
    }
    return porta;
}

// Define o ambiente atual de execução (padrão 'development' caso não informado)
const nodeEnv = process.env.NODE_ENV ?? 'development';

// Objeto centralizado com todas as configurações validadas da aplicação
export const ambiente = {
    porta: lerPorta(),
    nodeEnv,
    emProducao: nodeEnv === 'production',
    limiteCorpo: process.env.LIMITE_CORPO ?? '10kb',
    // Nome da API exibido em respostas ou logs
    nomeApi: process.env.NOME_API ?? 'API de Cinema',
    // String de conexão com o banco de dados usada pelo Prisma
    databaseUrl: obrigatoria('DATABASE_URL'),
};