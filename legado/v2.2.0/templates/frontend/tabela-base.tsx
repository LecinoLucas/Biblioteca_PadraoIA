import React, { useState, useEffect } from 'react';
import { 
  Search, 
  MoreVertical, 
  ChevronLeft, 
  ChevronRight, 
  ArrowUpDown, 
  Filter 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export interface ColunaTabela<T> {
  chave: string;
  cabecalho: string;
  renderizar?: (item: T) => React.ReactNode;
  ordenavel?: boolean;
}

export interface AcaoLinha<T> {
  rotulo: string;
  icone?: React.ReactNode;
  executar: (item: T) => void;
  variante?: 'default' | 'destructive';
}

export interface TabelaBaseProps<T> {
  dados: T[];
  colunas: ColunaTabela<T>[];
  totalRegistros: number;
  paginaAtual: number;
  itensPorPagina: number;
  onTrocarPagina: (pagina: number) => void;
  onBuscar: (termo: string) => void;
  carregando?: boolean;
  acoes?: AcaoLinha<T>[];
  obterId: (item: T) => string;
  onAbrirFiltrosAvancados?: () => void;
  renderizarCardMobile?: (item: T) => React.ReactNode;
}

export function TabelaBase<T>({
  dados,
  colunas,
  totalRegistros,
  paginaAtual,
  itensPorPagina,
  onTrocarPagina,
  onBuscar,
  carregando = false,
  acoes = [],
  obterId,
  onAbrirFiltrosAvancados,
  renderizarCardMobile,
}: TabelaBaseProps<T>) {
  const [buscaLocal, setBuscaLocal] = useState('');

  // Debounce de 300ms em buscas textuais
  useEffect(() => {
    const timer = setTimeout(() => {
      onBuscar(buscaLocal);
    }, 300);
    return () => clearTimeout(timer);
  }, [buscaLocal, onBuscar]);

  const totalPaginas = Math.ceil(totalRegistros / itensPorPagina) || 1;

  return (
    <div className="space-y-4 w-full">
      {/* BARRA DE FERRAMENTAS: BUSCA + FILTROS */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Buscar registros..."
            value={buscaLocal}
            onChange={(e) => setBuscaLocal(e.target.value)}
            className="pl-8"
            aria-label="Buscar registros na tabela"
          />
        </div>

        {onAbrirFiltrosAvancados && (
          <Button variant="outline" size="sm" onClick={onAbrirFiltrosAvancados} className="gap-2 self-end sm:self-auto">
            <Filter className="h-4 w-4" />
            <span>Filtros</span>
          </Button>
        )}
      </div>

      {/* 1. VISÃO TABULAR PARA DESKTOP */}
      <div className="hidden md:block rounded-md border border-border bg-card overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-muted/50 text-muted-foreground border-b border-border text-xs uppercase font-medium">
            <tr>
              {colunas.map((col) => (
                <th key={col.chave} className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    {col.cabecalho}
                    {col.ordenavel && <ArrowUpDown className="h-3 w-3 cursor-pointer hover:text-foreground" />}
                  </div>
                </th>
              ))}
              {acoes.length > 0 && <th className="px-4 py-3 text-right">Ações</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {carregando ? (
              // Skeletons de carregamento
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="animate-pulse">
                  {colunas.map((col) => (
                    <td key={col.chave} className="px-4 py-3">
                      <div className="h-4 bg-muted rounded w-3/4" />
                    </td>
                  ))}
                  {acoes.length > 0 && <td className="px-4 py-3 text-right"><div className="h-4 bg-muted rounded w-6 ml-auto" /></td>}
                </tr>
              ))
            ) : dados.length === 0 ? (
              <tr>
                <td colSpan={colunas.length + (acoes.length > 0 ? 1 : 0)} className="px-4 py-8 text-center text-muted-foreground">
                  Nenhum registro encontrado.
                </td>
              </tr>
            ) : (
              dados.map((item) => (
                <tr key={obterId(item)} className="hover:bg-muted/30 transition-colors">
                  {colunas.map((col) => (
                    <td key={col.chave} className="px-4 py-3 font-normal">
                      {col.renderizar ? col.renderizar(item) : (item as any)[col.chave]}
                    </td>
                  ))}
                  {acoes.length > 0 && (
                    <td className="px-4 py-3 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="Abrir menu de ações">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          {acoes.map((acao, idx) => (
                            <DropdownMenuItem
                              key={idx}
                              onClick={() => acao.executar(item)}
                              className={acao.variante === 'destructive' ? 'text-destructive' : ''}
                            >
                              {acao.icone && <span className="mr-2">{acao.icone}</span>}
                              {acao.rotulo}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* 2. VISÃO MOBILE EM CARDS */}
      <div className="md:hidden space-y-3">
        {carregando ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="p-4 rounded-lg border border-border bg-card animate-pulse space-y-2">
              <div className="h-4 bg-muted rounded w-1/2" />
              <div className="h-3 bg-muted rounded w-3/4" />
            </div>
          ))
        ) : dados.length === 0 ? (
          <div className="p-6 text-center text-muted-foreground border border-dashed rounded-lg">
            Nenhum registro encontrado.
          </div>
        ) : (
          dados.map((item) => (
            <div key={obterId(item)} className="p-4 rounded-lg border border-border bg-card shadow-sm space-y-2">
              {renderizarCardMobile ? (
                renderizarCardMobile(item)
              ) : (
                <div className="space-y-1">
                  {colunas.slice(0, 3).map((col) => (
                    <div key={col.chave} className="text-sm">
                      <span className="text-muted-foreground text-xs">{col.cabecalho}: </span>
                      <span className="font-medium">
                        {col.renderizar ? col.renderizar(item) : (item as any)[col.chave]}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* PAGINAÇÃO */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground pt-2">
        <span>Exibindo {dados.length} de {totalRegistros} registros</span>
        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="sm"
            disabled={paginaAtual <= 1 || carregando}
            onClick={() => onTrocarPagina(paginaAtual - 1)}
            aria-label="Página anterior"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span>Página {paginaAtual} de {totalPaginas}</span>
          <Button
            variant="outline"
            size="sm"
            disabled={paginaAtual >= totalPaginas || carregando}
            onClick={() => onTrocarPagina(paginaAtual + 1)}
            aria-label="Próxima página"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
