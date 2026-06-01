import { supabase } from "../config/supabase";
import { Estabelecimento, Contato, Endereco, Horario } from "../types";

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

// criar estabelecimento
// editar estabelecimento
// desativar estabelecimento
// deletar estabelecimento
// marcar destaque
// marcar verificado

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

function mapEstabelecimentoToRow(
    est: Omit<Estabelecimento, "id">,
): Omit<EstabelecimentoRow, "id" | "created_at" | "updated_at" | "criado_por" | "aprovado_por"> {
    return {
        nome: est.nome,
        categoria: est.categoria,
        subcategoria: est.subcategoria,
        descricao_curta: est.descricao_curta,
        descricao: est.descricao,
        avaliacao: est.avaliacao,
        qtd_avaliacao: est.qtdAvaliacao ?? 0,
        contato: est.contato,
        endereco: est.endereco,
        imagem_url: est.imagem || null,
        horario_funcionamento: est.horario_funcionamento,
        aberto_manual: est.aberto_manual,
        ativo: est.ativo,
        verificado: est.verificado,
        destaque: est.destaque,
    };
}


export async function createEstabelecimento(
    estabelecimento: Omit<Estabelecimento, "id">,
): Promise<Estabelecimento> {
    const row = mapEstabelecimentoToRow(estabelecimento);

    const { data, error } = await supabase
        .from("estabelecimentos")
        .insert(row)
        .select()
        .single();

    if (error) {
        throw new Error(`Erro ao criar estabelecimento: ${error.message}`);
    }

    return mapRowToEstabelecimento(data as EstabelecimentoRow);
}
