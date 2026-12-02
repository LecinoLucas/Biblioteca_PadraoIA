// Tabela que no celular vira cartões (cada célula mostra o seu rótulo). colunas: [{ chave, titulo, render? }]
export function Tabela({ colunas, linhas, chaveDaLinha = (l) => l.id, acoes }) {
  return (
    <div className="ui-tabela-caixa">
      <table className="ui-tabela">
        <thead>
          <tr>
            {colunas.map((c) => <th key={c.chave} scope="col">{c.titulo}</th>)}
            {acoes && <th scope="col" className="ui-tabela__acoes">Ações</th>}
          </tr>
        </thead>
        <tbody>
          {linhas.map((l) => (
            <tr key={chaveDaLinha(l)}>
              {colunas.map((c) => <td key={c.chave} data-rotulo={c.titulo}>{c.render ? c.render(l) : l[c.chave]}</td>)}
              {acoes && <td data-rotulo="Ações" className="ui-tabela__acoes">{acoes(l)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Paginacao({ pagina, totalPaginas, onMudar }) {
  if (totalPaginas <= 1) return null;
  return (
    <nav className="ui-paginacao" aria-label="Paginação">
      <button type="button" className="ui-botao ui-botao--secundario" disabled={pagina <= 1} onClick={() => onMudar(pagina - 1)}>Anterior</button>
      <span>Página {pagina} de {totalPaginas}</span>
      <button type="button" className="ui-botao ui-botao--secundario" disabled={pagina >= totalPaginas} onClick={() => onMudar(pagina + 1)}>Próxima</button>
    </nav>
  );
}
