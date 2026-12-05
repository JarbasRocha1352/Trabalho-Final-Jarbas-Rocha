import { prisma } from "../config/banco";
import { Produto as ProdutoBanco } from "../generated/prisma/client";
import { FiltrosFilme, Pagina, Filme, FilmeNovo, FilmeParcial} from "../tipos/filme";

function paraFilme(registro: ProdutoBanco): Filme {
    return{
        id: registro.id,
        nome: registro.nome,
        
    }
}