import React from 'react';
import { TrendingUp, TrendingDown, Minus, Info, ChevronRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export interface KpiCardProps {
  titulo: string;
  valorFormatado: string;
  variacaoPercentual?: number;
  periodoComparacao?: string;
  tendencia?: 'alta' | 'baixa' | 'neutra';
  explicacaoTooltip?: string;
  aoClicarDrillDown?: () => void;
  carregando?: boolean;
}

export const KpiCard: React.FC<KpiCardProps> = ({
  titulo,
  valorFormatado,
  variacaoPercentual,
  periodoComparacao = 'vs mês anterior',
  tendencia = 'neutra',
  explicacaoTooltip,
  aoClicarDrillDown,
  carregando = false,
}) => {
  if (carregando) {
    return (
      <Card className="p-4 space-y-3 animate-pulse">
        <div className="h-4 bg-muted rounded w-1/2" />
        <div className="h-7 bg-muted rounded w-3/4" />
        <div className="h-3 bg-muted rounded w-1/3" />
      </Card>
    );
  }

  const obterIconeTendencia = () => {
    if (tendencia === 'alta') return <TrendingUp className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />;
    if (tendencia === 'baixa') return <TrendingDown className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400" />;
    return <Minus className="h-3.5 w-3.5 text-muted-foreground" />;
  };

  const obterCorVariacao = () => {
    if (tendencia === 'alta') return 'text-emerald-600 dark:text-emerald-400';
    if (tendencia === 'baixa') return 'text-rose-600 dark:text-rose-400';
    return 'text-muted-foreground';
  };

  return (
    <Card
      onClick={aoClicarDrillDown}
      className={`transition-all duration-200 ${
        aoClicarDrillDown ? 'cursor-pointer hover:border-primary/50 hover:shadow-sm' : ''
      }`}
    >
      <CardHeader className="flex flex-row items-center justify-between pb-1 space-y-0">
        <div className="flex items-center gap-1.5">
          <CardTitle className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {titulo}
          </CardTitle>
          {explicacaoTooltip && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Info className="h-3.5 w-3.5 text-muted-foreground/70 cursor-help" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="text-xs max-w-xs">{explicacaoTooltip}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
        </div>
        {aoClicarDrillDown && (
          <ChevronRight className="h-4 w-4 text-muted-foreground opacity-50" />
        )}
      </CardHeader>

      <CardContent className="pt-2">
        <div className="text-2xl font-bold tracking-tight">{valorFormatado}</div>
        {variacaoPercentual !== undefined && (
          <div className="flex items-center gap-1.5 mt-1 text-xs">
            <span className="flex items-center gap-0.5 font-semibold">
              {obterIconeTendencia()}
              <span className={obterCorVariacao()}>
                {variacaoPercentual > 0 ? `+${variacaoPercentual}%` : `${variacaoPercentual}%`}
              </span>
            </span>
            <span className="text-muted-foreground">{periodoComparacao}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
