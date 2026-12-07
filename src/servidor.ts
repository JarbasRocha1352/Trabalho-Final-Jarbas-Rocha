import { app } from './app';
import { ambiente } from './config/ambiente';

// Inicializa o servidor HTTP na porta configurada e exibe no console o endereço e o ambiente ativo
app.listen(ambiente.porta, () => {
    console.log(`${ambiente.nomeApi} rodando em http://localhost:${ambiente.porta} (${ambiente.nodeEnv})`);
});