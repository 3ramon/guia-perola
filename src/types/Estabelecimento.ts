import Contato from "./Contato";
import Endereco from "./Endereco";
import Horario from "./Horario";

export default interface Estabelecimento {
    id: string;
    nome: string;
    categoria: string;
    subcategoria: string;
    descricao_curta: string;
    descricao: string;
    avaliacao: number;
    qtdAvaliacao?: number;
    contato: Contato;
    endereco: Endereco;
    imagem: string;
    horario_funcionamento: Horario;
    aberto_manual: boolean;
    ativo: boolean;
    verificado: boolean;
    destaque: boolean;
}
