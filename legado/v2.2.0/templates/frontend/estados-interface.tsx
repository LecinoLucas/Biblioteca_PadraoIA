import React from 'react';
import { Button } from '@/components/ui/button';
import { AlertCircle, Inbox, RefreshCw, ShieldAlert, WifiOff, CheckCircle2 } from 'lucide-react';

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
  titulo?: string;
  mensagem: string;
  onTentarNovamente?: () => void;
}

export const EstadoErro: React.FC<EstadoErroProps> = ({
  titulo = 'Não foi possível carregar as informações',
  mensagem,
  onTentarNovamente
}) => (
  <div className="flex flex-col items-center justify-center p-6 text-center border border-destructive/20 bg-destructive/10 rounded-lg text-destructive">
    <AlertCircle className="w-10 h-10 mb-2" aria-hidden="true" />
    <h4 className="font-semibold text-base mb-1">{titulo}</h4>
    <p className="text-sm font-medium mb-4 max-w-md">{mensagem}</p>
    {onTentarNovamente && (
      <Button variant="outline" size="sm" onClick={onTentarNovamente}>
        <RefreshCw className="w-4 h-4 mr-2" />
        Tentar Novamente
      </Button>
    )}
  </div>
);

/**
 * 4. Estado de Permissão Negada (Permission Denied)
 */
interface EstadoPermissaoNegadaProps {
  mensagem?: string;
  onVoltar?: () => void;
}

export const EstadoPermissaoNegada: React.FC<EstadoPermissaoNegadaProps> = ({
  mensagem = 'Você não possui permissão para acessar este recurso ou executar esta operação.',
  onVoltar
}) => (
  <div className="flex flex-col items-center justify-center p-8 text-center border border-amber-500/20 bg-amber-500/10 rounded-lg text-amber-700 dark:text-amber-400">
    <ShieldAlert className="w-12 h-12 mb-3" aria-hidden="true" />
    <h3 className="text-lg font-semibold mb-1">Acesso Restrito</h3>
    <p className="text-sm max-w-md mb-4">{mensagem}</p>
    {onVoltar && (
      <Button variant="outline" size="sm" onClick={onVoltar}>
        Voltar ao Início
      </Button>
    )}
  </div>
);

/**
 * 5. Estado Offline / Indisponível (Offline / Unavailable)
 */
interface EstadoOfflineProps {
  onReconectar?: () => void;
}

export const EstadoOffline: React.FC<EstadoOfflineProps> = ({ onReconectar }) => (
  <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-muted/60 text-muted-foreground">
    <div className="flex items-center space-x-3">
      <WifiOff className="w-5 h-5" aria-hidden="true" />
      <span className="text-sm">Conexão interrompida. Verifique sua internet para atualizar os dados.</span>
    </div>
    {onReconectar && (
      <Button variant="ghost" size="sm" onClick={onReconectar}>
        Reconectar
      </Button>
    )}
  </div>
);

/**
 * 6. Estado de Sucesso (Success Feedback)
 */
interface EstadoSucessoProps {
  mensagem: string;
}

export const EstadoSucesso: React.FC<EstadoSucessoProps> = ({ mensagem }) => (
  <div className="flex items-center space-x-2 p-3 border border-emerald-500/20 bg-emerald-500/10 rounded-lg text-emerald-700 dark:text-emerald-400 text-sm font-medium">
    <CheckCircle2 className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
    <span>{mensagem}</span>
  </div>
);

