import { StatusHttp } from '../tipos/http'

// Erro previsto da aplicação: carrega o status HTTP da resposta
export class ErroHttp extends Error {
    readonly status: StatusHttp;

    // Inicializa a mensagem de erro herdada de Error, define o nome da classe e armazena o status HTTP
    constructor(status: StatusHttp, mensagem: string) {
        super(mensagem);
        this.name = 'ErroHttp';
        this.status = status;
    }
}