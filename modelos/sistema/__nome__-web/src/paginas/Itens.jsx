// Tela de exemplo completa: lista com busca e paginação (na URL), criar/editar numa janela, apagar com confirmação,
// e os três estados de toda tela (carregando, vazio, erro). Copie este jeito para as suas telas.
import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { itens } from "../api.js";
import { Aviso, Botao, Busca, Campo, Confirmar, EstadoVazio, Esqueleto, Insignia, Interruptor, Janela, Paginacao, Tabela, useAviso } from "../ui/index.js";

const VAZIO = { nome: "", descricao: "", ativo: true };

export default function Itens() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const pagina = Number(params.get("page") || 1);
  const [estado, setEstado] = useState({ fase: "carregando" });
  const [edicao, setEdicao] = useState(null); // { id?, ...campos } quando a janela está aberta
  const [apagando, setApagando] = useState(null);
  const [erroForm, setErroForm] = useState("");
  const [salvando, setSalvando] = useState(false);
  const avisar = useAviso();

  const carregar = useCallback(async () => {
    setEstado((e) => (e.fase === "pronto" ? e : { fase: "carregando" }));
    try {
      setEstado({ fase: "pronto", dados: await itens.listar({ q, page: pagina }) });
    } catch (erro) {
      setEstado({ fase: "erro", mensagem: erro.message });
    }
  }, [q, pagina]);
  useEffect(() => { carregar(); }, [carregar]);

  const mudar = (novo) => setParams((atual) => { const p = new URLSearchParams(atual); for (const [k, v] of Object.entries(novo)) (v ? p.set(k, v) : p.delete(k)); return p; });
  const buscar = useCallback((texto) => mudar({ q: texto, page: "" }), []); // eslint-disable-line react-hooks/exhaustive-deps

  async function salvar(e) {
    e.preventDefault();
    setSalvando(true);
    setErroForm("");
    try {
      const { id, ...campos } = edicao;
      if (id) await itens.atualizar(id, campos); else await itens.criar(campos);
      setEdicao(null);
      avisar(id ? "Item atualizado." : "Item criado.");
      await carregar();
    } catch (erro) {
      setErroForm(erro.message);
    } finally {
      setSalvando(false);
    }
  }

  async function apagar() {
    setSalvando(true);
    try {
      await itens.apagar(apagando.id);
      setApagando(null);
      avisar("Item apagado.");
      await carregar();
    } catch (erro) {
      setApagando(null);
      avisar(erro.message, "erro");
    } finally {
      setSalvando(false);
    }
  }

  const colunas = [
    { chave: "nome", titulo: "Nome", render: (i) => <strong>{i.nome}</strong> },
    { chave: "descricao", titulo: "Descrição", render: (i) => <span className="texto-suave">{i.descricao || "—"}</span> },
    { chave: "ativo", titulo: "Situação", render: (i) => <Insignia tom={i.ativo ? "ok" : "aviso"}>{i.ativo ? "Ativo" : "Inativo"}</Insignia> },
  ];

  return (
    <div className="pagina">
      <div className="pagina__topo">
        <div>
          <h1>Itens</h1>
          <p>Exemplo completo de lista com busca, cadastro e exclusão.</p>
        </div>
        <Botao onClick={() => { setErroForm(""); setEdicao({ ...VAZIO }); }}>Novo item</Botao>
      </div>

      <div className="barra">
        <div className="barra__cresce"><Busca valor={q} onBuscar={buscar} placeholder="Buscar por nome..." /></div>
      </div>

      {estado.fase === "carregando" && <Esqueleto />}
      {estado.fase === "erro" && <Aviso tom="erro" titulo="Não foi possível carregar os itens">{estado.mensagem} <Botao variante="secundario" onClick={carregar}>Tentar de novo</Botao></Aviso>}
      {estado.fase === "pronto" && estado.dados.items.length === 0 && (
        <EstadoVazio titulo={q ? "Nada encontrado" : "Nenhum item ainda"} texto={q ? `Não achamos itens com “${q}”.` : "Cadastre o primeiro para começar."}
          acao={q ? <Botao variante="secundario" onClick={() => mudar({ q: "", page: "" })}>Limpar busca</Botao> : <Botao onClick={() => setEdicao({ ...VAZIO })}>Novo item</Botao>} />
      )}
      {estado.fase === "pronto" && estado.dados.items.length > 0 && (
        <>
          <Tabela colunas={colunas} linhas={estado.dados.items}
            acoes={(i) => (<><Botao variante="fantasma" onClick={() => { setErroForm(""); setEdicao({ ...i }); }}>Editar</Botao><Botao variante="fantasma" onClick={() => setApagando(i)}>Apagar</Botao></>)} />
          <Paginacao pagina={estado.dados.pagination.page} totalPaginas={estado.dados.pagination.totalPages} onMudar={(p) => mudar({ page: p === 1 ? "" : String(p) })} />
        </>
      )}

      <Janela aberta={Boolean(edicao)} titulo={edicao?.id ? "Editar item" : "Novo item"} onFechar={() => setEdicao(null)}>
        {edicao && (
          <form onSubmit={salvar} className="pagina" noValidate>
            {erroForm && <Aviso tom="erro">{erroForm}</Aviso>}
            <Campo rotulo="Nome" value={edicao.nome} onChange={(e) => setEdicao({ ...edicao, nome: e.target.value })} required autoFocus />
            <Campo tipo="area" rotulo="Descrição" value={edicao.descricao} onChange={(e) => setEdicao({ ...edicao, descricao: e.target.value })} />
            <Interruptor rotulo="Ativo" checked={edicao.ativo} onChange={(e) => setEdicao({ ...edicao, ativo: e.target.checked })} />
            <div className="barra">
              <Botao variante="secundario" onClick={() => setEdicao(null)}>Cancelar</Botao>
              <Botao type="submit" carregando={salvando}>Salvar</Botao>
            </div>
          </form>
        )}
      </Janela>
      <Confirmar aberta={Boolean(apagando)} titulo="Apagar item?" texto={`“${apagando?.nome}” será apagado e não dá para desfazer.`} carregando={salvando} onConfirmar={apagar} onFechar={() => setApagando(null)} />
    </div>
  );
}
