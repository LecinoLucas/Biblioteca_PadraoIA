import React, { useState } from 'react';
import { 
  Settings, 
  Users, 
  Shield, 
  Bell, 
  Plug, 
  Lock, 
  Palette, 
  Save 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export interface AbaConfiguracao {
  id: string;
  rotulo: string;
  icone: React.ReactNode;
  descricao?: string;
  conteudo: React.ReactNode;
}

export interface ConfiguracaoPaginaProps {
  titulo?: string;
  descricao?: string;
  abas?: AbaConfiguracao[];
  onSalvar?: () => Promise<void> | void;
  salvando?: boolean;
}

export const ConfiguracaoPaginaBase: React.FC<ConfiguracaoPaginaProps> = ({
  titulo = 'Configurações do Sistema',
  descricao = 'Gerencie preferências globais, integrações e parâmetros da organização.',
  abas,
  onSalvar,
  salvando = false,
}) => {
  const abasPadrao: AbaConfiguracao[] = abas || [
    {
      id: 'geral',
      rotulo: 'Geral',
      icone: <Settings className="h-4 w-4" />,
      descricao: 'Parâmetros básicos de identificação e timezone.',
      conteudo: (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">Configurações gerais da aplicação.</p>
        </div>
      ),
    },
    {
      id: 'usuarios',
      rotulo: 'Usuários & Acesso',
      icone: <Users className="h-4 w-4" />,
      descricao: 'Gerencie membros e convites da equipe.',
      conteudo: (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">Listagem e permissões de usuários.</p>
        </div>
      ),
    },
    {
      id: 'permissoes',
      rotulo: 'Perfis e Papéis',
      icone: <Shield className="h-4 w-4" />,
      descricao: 'Matriz de permissões granulares por perfil.',
      conteudo: (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">Configuração de papéis de acesso (RBAC).</p>
        </div>
      ),
    },
    {
      id: 'notificacoes',
      rotulo: 'Notificações',
      icone: <Bell className="h-4 w-4" />,
      descricao: 'Canais de e-mail, alertas do sistema e webhooks.',
      conteudo: (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">Regras e canais de notificação.</p>
        </div>
      ),
    },
    {
      id: 'integracoes',
      rotulo: 'Integrações',
      icone: <Plug className="h-4 w-4" />,
      descricao: 'APIs externas, gateways de pagamento e serviços fiscais.',
      conteudo: (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">Chaves e credenciais de integração.</p>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">{titulo}</h2>
          <p className="text-sm text-muted-foreground mt-1">{descricao}</p>
        </div>
        {onSalvar && (
          <Button onClick={onSalvar} disabled={salvando} className="gap-2 self-start sm:self-auto">
            <Save className="h-4 w-4" />
            <span>{salvando ? 'Salvando...' : 'Salvar Alterações'}</span>
          </Button>
        )}
      </div>

      <Tabs defaultValue={abasPadrao[0].id} className="w-full">
        <TabsList className="grid grid-flow-col auto-cols-fr w-full max-w-3xl overflow-x-auto">
          {abasPadrao.map((aba) => (
            <TabsTrigger key={aba.id} value={aba.id} className="gap-2">
              {aba.icone}
              <span className="truncate">{aba.rotulo}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {abasPadrao.map((aba) => (
          <TabsContent key={aba.id} value={aba.id} className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">{aba.rotulo}</CardTitle>
                {aba.descricao && <CardDescription>{aba.descricao}</CardDescription>}
              </CardHeader>
              <CardContent className="space-y-4">{aba.conteudo}</CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};
