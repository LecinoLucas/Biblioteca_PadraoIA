import React, { useState } from 'react';
import { Plus, Check, ChevronsUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';

export interface OpcaoSeletor {
  valor: string;
  rotulo: string;
  descricaoSecundaria?: string;
}

export interface SeletorContextualProps {
  rotuloCampo: string;
  placeholder?: string;
  opcoes: OpcaoSeletor[];
  valorSelecionado?: string;
  onSelecionar: (valor: string) => void;
  temPermissaoCadastro?: boolean;
  textoBotaoCadastro?: string;
  tituloModalCadastro?: string;
  renderizarFormularioCadastro?: (onSalvarSucesso: (novaOpcao: OpcaoSeletor) => void) => React.ReactNode;
  desabilitado?: boolean;
  obrigatorio?: boolean;
}

export const SeletorContextual: React.FC<SeletorContextualProps> = ({
  rotuloCampo,
  placeholder = 'Selecione uma opção...',
  opcoes,
  valorSelecionado,
  onSelecionar,
  temPermissaoCadastro = true,
  textoBotaoCadastro = '+ Cadastrar novo...',
  tituloModalCadastro = 'Cadastrar Novo Registro',
  renderizarFormularioCadastro,
  desabilitado = false,
  obrigatorio = false,
}) => {
  const [abertoPopover, setAbertoPopover] = useState(false);
  const [modalCadastroAberto, setModalCadastroAberto] = useState(false);

  const opcaoAtiva = opcoes.find((o) => o.valor === valorSelecionado);

  const handleSalvarNovo = (novaOpcao: OpcaoSeletor) => {
    // 1. Fecha o modal de cadastro
    setModalCadastroAberto(false);
    // 2. Seleciona automaticamente o novo item criado
    onSelecionar(novaOpcao.valor);
    // 3. Fecha o popover do seletor
    setAbertoPopover(false);
  };

  return (
    <div className="space-y-1.5 w-full">
      <label className="text-sm font-medium text-foreground">
        {rotuloCampo} {obrigatorio && <span className="text-destructive">*</span>}
      </label>

      <Popover open={abertoPopover} onOpenChange={setAbertoPopover}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={abertoPopover}
            disabled={desabilitado}
            className="w-full justify-between font-normal"
          >
            <span className="truncate">
              {opcaoAtiva ? opcaoAtiva.rotulo : placeholder}
            </span>
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full min-w-[280px] p-0" align="start">
          <Command>
            <CommandInput placeholder={`Buscar ${rotuloCampo.toLowerCase()}...`} />
            <CommandList>
              <CommandEmpty>Nenhum resultado encontrado.</CommandEmpty>
              <CommandGroup>
                {opcoes.map((opcao) => (
                  <CommandItem
                    key={opcao.valor}
                    value={opcao.rotulo}
                    onSelect={() => {
                      onSelecionar(opcao.valor);
                      setAbertoPopover(false);
                    }}
                    className="flex items-center justify-between"
                  >
                    <div>
                      <div className="font-medium">{opcao.rotulo}</div>
                      {opcao.descricaoSecundaria && (
                        <div className="text-xs text-muted-foreground">{opcao.descricaoSecundaria}</div>
                      )}
                    </div>
                    {valorSelecionado === opcao.valor && (
                      <Check className="h-4 w-4 text-primary" />
                    )}
                  </CommandItem>
                ))}
              </CommandGroup>

              {/* Botão Contextual de Cadastro In-Place */}
              {temPermissaoCadastro && renderizarFormularioCadastro && (
                <>
                  <CommandSeparator />
                  <CommandGroup>
                    <CommandItem
                      onSelect={() => {
                        setAbertoPopover(false);
                        setModalCadastroAberto(true);
                      }}
                      className="text-primary font-medium cursor-pointer hover:bg-primary/10"
                    >
                      <Plus className="mr-2 h-4 w-4" />
                      {textoBotaoCadastro}
                    </CommandItem>
                  </CommandGroup>
                </>
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {/* MODAL IN-PLACE DE CADASTRO RÁPIDO */}
      {modalCadastroAberto && renderizarFormularioCadastro && (
        <Dialog open={modalCadastroAberto} onOpenChange={setModalCadastroAberto}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{tituloModalCadastro}</DialogTitle>
            </DialogHeader>
            {renderizarFormularioCadastro(handleSalvarNovo)}
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};
