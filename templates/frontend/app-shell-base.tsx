import React, { useState } from 'react';
import { 
  Menu, 
  ChevronLeft, 
  ChevronRight, 
  Search, 
  Bell, 
  Moon, 
  Sun, 
  Building2, 
  User, 
  LogOut, 
  Settings 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export interface ItemNavegacao {
  id: string;
  rotulo: string;
  icone: React.ReactNode;
  rota: string;
  ativo?: boolean;
  permissao?: string;
  contador?: number;
}

export interface AppShellBaseProps {
  nomeSistema: string;
  logo?: React.ReactNode;
  itensNavegacao: ItemNavegacao[];
  empresaAtiva?: { id: string; nome: string; filial?: string };
  empresasDisponiveis?: { id: string; nome: string; filial?: string }[];
  onTrocarEmpresa?: (empresaId: string) => void;
  usuario: { nome: string; email: string; avatarUrl?: string };
  trilhaBreadcrumb?: { rotulo: string; rota?: string }[];
  tituloPagina: string;
  descricaoPagina?: string;
  acaoPrincipal?: React.ReactNode;
  children: React.ReactNode;
}

export const AppShellBase: React.FC<AppShellBaseProps> = ({
  nomeSistema,
  logo,
  itensNavegacao,
  empresaAtiva,
  empresasDisponiveis = [],
  onTrocarEmpresa,
  usuario,
  trilhaBreadcrumb = [],
  tituloPagina,
  descricaoPagina,
  acaoPrincipal,
  children,
}) => {
  const [sidebarColapsada, setSidebarColapsada] = useState(false);
  const [menuMobileAberto, setMenuMobileAberto] = useState(false);
  const [temaEscuro, setTemaEscuro] = useState(false);

  const alternarTema = () => {
    setTemaEscuro(!temaEscuro);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className="flex h-screen w-full bg-background text-foreground overflow-hidden">
      {/* 1. SIDEBAR DESKTOP */}
      <aside
        className={`hidden md:flex flex-col border-r border-border bg-card transition-all duration-300 ${
          sidebarColapsada ? 'w-16' : 'w-64'
        }`}
      >
        <div className="flex h-16 items-center justify-between px-4 border-b border-border">
          {!sidebarColapsada && (
            <div className="flex items-center gap-2 font-bold text-lg truncate">
              {logo}
              <span>{nomeSistema}</span>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarColapsada(!sidebarColapsada)}
            aria-label={sidebarColapsada ? 'Expandir menu lateral' : 'Colapsar menu lateral'}
            className="ml-auto"
          >
            {sidebarColapsada ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>

        <nav className="flex-1 overflow-y-auto p-2 space-y-1" aria-label="Menu principal">
          {itensNavegacao.map((item) => (
            <a
              key={item.id}
              href={item.rota}
              title={sidebarColapsada ? item.rotulo : undefined}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                item.ativo
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              }`}
            >
              <span className="flex-shrink-0">{item.icone}</span>
              {!sidebarColapsada && <span className="truncate">{item.rotulo}</span>}
              {!sidebarColapsada && item.contador !== undefined && (
                <span className="ml-auto text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                  {item.contador}
                </span>
              )}
            </a>
          ))}
        </nav>
      </aside>

      {/* 2. ÁREA PRINCIPAL */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* HEADER SUPERIOR */}
        <header className="flex h-16 items-center justify-between border-b border-border bg-card px-4 md:px-6 gap-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMenuMobileAberto(!menuMobileAberto)}
              aria-label="Abrir menu mobile"
            >
              <Menu className="h-5 w-5" />
            </Button>

            {/* Seletor Multiempresa (quando aplicável) */}
            {empresaAtiva && empresasDisponiveis.length > 0 && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="hidden sm:flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    <span className="truncate max-w-[150px]">{empresaAtiva.nome}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  <DropdownMenuLabel>Empresas e Filiais</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {empresasDisponiveis.map((emp) => (
                    <DropdownMenuItem
                      key={emp.id}
                      onClick={() => onTrocarEmpresa && onTrocarEmpresa(emp.id)}
                      className={emp.id === empresaAtiva.id ? 'font-bold' : ''}
                    >
                      {emp.nome} {emp.filial ? `(${emp.filial})` : ''}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>

          {/* Ferramentas Globais */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="hidden lg:flex items-center gap-2 text-muted-foreground"
              aria-label="Busca global"
            >
              <Search className="h-4 w-4" />
              <span>Buscar...</span>
              <kbd className="text-[10px] bg-muted px-1.5 py-0.5 rounded border border-border">⌘K</kbd>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={alternarTema}
              aria-label={temaEscuro ? 'Ativar modo claro' : 'Ativar modo escuro'}
            >
              {temaEscuro ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>

            {/* Menu de Usuário */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                    {usuario.nome.slice(0, 2).toUpperCase()}
                  </div>
                  <span className="hidden md:inline-block text-sm font-medium">{usuario.nome}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>
                  <div className="flex flex-col">
                    <span>{usuario.nome}</span>
                    <span className="text-xs text-muted-foreground font-normal">{usuario.email}</span>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem><User className="mr-2 h-4 w-4" /> Meu Perfil</DropdownMenuItem>
                <DropdownMenuItem><Settings className="mr-2 h-4 w-4" /> Configurações</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive"><LogOut className="mr-2 h-4 w-4" /> Sair</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* CONTEÚDO PRINCIPAL COM SCROLL */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          {/* Breadcrumb */}
          {trilhaBreadcrumb.length > 0 && (
            <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground flex items-center gap-1.5">
              {trilhaBreadcrumb.map((item, idx) => (
                <React.Fragment key={idx}>
                  {idx > 0 && <span>/</span>}
                  {item.rota ? (
                    <a href={item.rota} className="hover:text-foreground">{item.rotulo}</a>
                  ) : (
                    <span className="text-foreground font-medium">{item.rotulo}</span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          )}

          {/* Page Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">{tituloPagina}</h1>
              {descricaoPagina && <p className="text-sm text-muted-foreground mt-1">{descricaoPagina}</p>}
            </div>
            {acaoPrincipal && <div className="flex items-center gap-2">{acaoPrincipal}</div>}
          </div>

          {/* Área de Conteúdo da Página */}
          {children}
        </main>
      </div>
    </div>
  );
};
