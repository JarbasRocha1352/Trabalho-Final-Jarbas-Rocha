// Os tipos de erro de negócio: não falam em HTTP
export type TipoErroNegocio = 'nao-encontrado' | 'conflito' | 'regra-violada';

export class ErroNegocio extends Error {
    readonly tipo: TipoErroNegocio;

    // Inicializa a mensagem de erro herdada de Error, define o nome da classe e armazena o tipo de erro de negócio
    constructor(tipo: TipoErroNegocio, mensagem: string) {
        super(mensagem);
        this.name = 'ErroNegocio';
        this.tipo = tipo;
    }
}