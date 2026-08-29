import React from 'react';
import { Button } from '@/components/ui/button';
import { AlertCircle, Inbox, RefreshCw } from 'lucide-react';

/**
 * 1. Estado de Carregamento (Loading Skeleton)
 */
export const SkeletonLista: React.FC = () => (
  <div className="space-y-3 w-full animate-pulse" role="status" aria-label="Carregando conteúdo">
    <div className="h-16 bg-muted rounded-lg w-full" />
    <div className="h-16 bg-muted rounded-lg w-full" />
    <div className="h-16 bg-muted rounded-lg w-full" />
  </div>
);

/**
 * 2. Estado Vazio (Empty State)
 */
interface EstadoVazioProps {
  titulo: string;
  descricao: string;
  textoAcao?: string;
  onAcao?: () => void;
}

export const EstadoVazio: React.FC<EstadoVazioProps> = ({
  titulo,
  descricao,
  textoAcao,
  onAcao
}) => (
  <div className="flex flex-col items-center justify-center p-8 text-center border border-dashed rounded-lg bg-card/50">
    <Inbox className="w-12 h-12 text-muted-foreground mb-4" aria-hidden="true" />
    <h3 className="text-lg font-semibold mb-1">{titulo}</h3>
    <p className="text-sm text-muted-foreground max-w-sm mb-4">{descricao}</p>
    {textoAcao && onAcao && (
      <Button onClick={onAcao}>{textoAcao}</Button>
    )}
  </div>
);

/**
 * 3. Estado de Erro (Error State)
 */
interface EstadoErroProps {
  mensagem: string;
  onTentarNovamente?: () => void;
}

export const EstadoErro: React.FC<EstadoErroProps> = ({
  mensagem,
  onTentarNovamente
}) => (
  <div className="flex flex-col items-center justify-center p-6 text-center border border-destructive/20 bg-destructive/10 rounded-lg text-destructive">
    <AlertCircle className="w-10 h-10 mb-2" aria-hidden="true" />
    <p className="text-sm font-medium mb-4">{mensagem}</p>
    {onTentarNovamente && (
      <Button variant="outline" size="sm" onClick={onTentarNovamente}>
        <RefreshCw className="w-4 h-4 mr-2" />
        Tentar Novamente
      </Button>
    )}
  </div>
);
