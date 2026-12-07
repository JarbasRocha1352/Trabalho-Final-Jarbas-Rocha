import { readFileSync } from 'fs';
import { resolve } from 'path';
import { parse } from 'yaml';
import { JsonObject } from 'swagger-ui-express';
import { ambiente } from './ambiente';

// Monta o caminho absoluto até o arquivo docs/openapi.yaml na raiz do projeto
const caminho = resolve(process.cwd(), 'docs', 'openapi.yaml');

// Lê o conteúdo do arquivo YAML de forma síncrona como texto UTF-8
const texto = readFileSync(caminho, 'utf-8');

// Converte o texto YAML em um objeto JavaScript compatível com o Swagger UI
export const documentacao: JsonObject = parse(texto);

// Sobrescreve a lista de servidores da especificação com a porta e o ambiente atuais
documentacao.servers = [
    { url: `http://localhost:${ambiente.porta}`, description: ambiente.nodeEnv },
];