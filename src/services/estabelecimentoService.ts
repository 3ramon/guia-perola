import { supabase } from "../config/supabase";
import { Estabelecimento, Contato, Endereco, Horario } from "../types";

//colocar todos os dados da tabela novos
interface EstabelecimentoRow {
    id: string;
    nome: string;
    categoria: string;
    subcategoria: string;
    descricao_curta: string;
    descricao: string;
    avaliacao: number;
    qtd_avaliacao: number;
    contato: Contato;
    endereco: Endereco;
    horario_funcionamento: Horario;
    aberto_manual: boolean;
    ativo: boolean;
    verificado: boolean;
    destaque: boolean;
    imagem_url: string | null;
    created_at: string;
    updated_at: string;
}


function mapRowToEstabelecimento(row: EstabelecimentoRow): Estabelecimento {
    return {
        id: row.id,
        nome: row.nome,
        categoria: row.categoria,
        subcategoria: row.subcategoria,
        descricao_curta: row.descricao_curta,
        descricao: row.descricao,
        avaliacao: row.avaliacao,
        qtdAvaliacao: row.qtd_avaliacao,
        contato: row.contato,
        endereco: row.endereco,
        imagem: row.imagem_url ?? "",
        horario_funcionamento: row.horario_funcionamento,
        aberto_manual: row.aberto_manual,
        ativo: row.ativo,
        verificado: row.verificado,
        destaque: row.destaque,
    };
}

// formulário público → solicitacoes_estabelecimento
// admin aprova → estabelecimentos

export async function getEstabelecimentos(): Promise<Estabelecimento[]> {
    const { data, error } = await supabase
        .from("estabelecimentos")
        .select("*")
        .order("nome", { ascending: true });

    if (error) {
        throw new Error(`Erro ao buscar estabelecimentos: ${error.message}`);
    }

    return (data as EstabelecimentoRow[]).map(mapRowToEstabelecimento);
}

export async function getEstabelecimentosByCategoria(
    categoria: string,
): Promise<Estabelecimento[]> {
    const { data, error } = await supabase
        .from("estabelecimentos")
        .select("*")
        .eq("categoria", categoria)
        .order("nome", { ascending: true });

    if (error) {
        throw new Error(
            `Erro ao buscar estabelecimentos filtrados pro categoria: ${error.message}`,
        );
    }

    return (data as EstabelecimentoRow[]).map(mapRowToEstabelecimento);
}

export async function getEstabelecimentoById(
    id: string,
): Promise<Estabelecimento | null> {
    const { data, error } = await supabase
        .from("estabelecimentos")
        .select("*")
        .eq("id", id)
        .single();

    if (error) {
        throw new Error(
            `Erro ao buscar estabelecimento por Id: ${error.message}`,
        );
    }

    return mapRowToEstabelecimento(data as EstabelecimentoRow);
}
