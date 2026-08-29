import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

interface FaturaCardProps {
  id: string;
  codigoIdentificador: string;
  valorTotal: number;
  status: 'PENDENTE' | 'PAGO' | 'CANCELADO';
  onPagar?: (id: string) => void;
  estaDesabilitado?: boolean;
}

/**
 * Componente funcional de exemplo no padrão LES
 */
export const FaturaCard: React.FC<FaturaCardProps> = ({
  id,
  codigoIdentificador,
  valorTotal,
  status,
  onPagar,
  estaDesabilitado = false
}) => {
  const statusCores = {
    PENDENTE: 'text-amber-600 bg-amber-50 dark:bg-amber-950',
    PAGO: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950',
    CANCELADO: 'text-rose-600 bg-rose-50 dark:bg-rose-950'
  };

  return (
    <Card className="w-full transition-all hover:shadow-md">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-medium">
          Fatura #{codigoIdentificador}
        </CardTitle>
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusCores[status]}`}>
          {status}
        </span>
      </CardHeader>
      <CardContent className="flex items-center justify-between pt-2">
        <div>
          <p className="text-xs text-muted-foreground">Valor Total</p>
          <p className="text-lg font-bold">
            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valorTotal)}
          </p>
        </div>
        {status === 'PENDENTE' && onPagar && (
          <Button
            variant="default"
            size="sm"
            onClick={() => onPagar(id)}
            disabled={estaDesabilitado}
            aria-label={`Pagar fatura ${codigoIdentificador}`}
          >
            Pagar Agora
          </Button>
        )}
      </CardContent>
    </Card>
  );
};
