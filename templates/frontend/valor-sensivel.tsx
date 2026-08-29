import React, { useState, useEffect } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type TipoDadoSensivel = 'moeda' | 'cpf' | 'cnpj' | 'cartao' | 'texto';

export interface ValorSensivelProps {
  valor: number | string;
  tipo?: TipoDadoSensivel;
  chaveStorage?: string;
  className?: string;
}

export const ValorSensivel: React.FC<ValorSensivelProps> = ({
  valor,
  tipo = 'moeda',
  chaveStorage,
  className = '',
}) => {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    if (chaveStorage && typeof window !== 'undefined') {
      const salvo = localStorage.getItem(`les_visibilidade_${chaveStorage}`);
      if (salvo !== null) {
        setVisivel(salvo === 'true');
      }
    }
  }, [chaveStorage]);

  const alternarVisibilidade = () => {
    const novoValor = !visivel;
    setVisivel(novoValor);
    if (chaveStorage && typeof window !== 'undefined') {
      localStorage.setItem(`les_visibilidade_${chaveStorage}`, String(novoValor));
    }
  };

  const formatarValorReal = (): string => {
    if (tipo === 'moeda') {
      const num = typeof valor === 'number' ? valor : parseFloat(valor) || 0;
      return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(num);
    }
    return String(valor);
  };

  const formatarValorMascarado = (): string => {
    switch (tipo) {
      case 'moeda':
        return 'R$ ••••••••';
      case 'cpf':
        return '•••.•••.•••-••';
      case 'cnpj':
        return '••.•••.•••/••••-••';
      case 'cartao':
        return '•••• •••• •••• ' + String(valor).slice(-4);
      default:
        return '••••••••';
    }
  };

  return (
    <span className={`inline-flex items-center gap-1.5 font-medium ${className}`}>
      <span className="select-none transition-all">
        {visivel ? formatarValorReal() : formatarValorMascarado()}
      </span>
      <Button
        variant="ghost"
        size="icon"
        onClick={alternarVisibilidade}
        className="h-6 w-6 text-muted-foreground hover:text-foreground"
        aria-label={visivel ? 'Ocultar valor sensível' : 'Mostrar valor sensível'}
        title={visivel ? 'Ocultar' : 'Mostrar'}
      >
        {visivel ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
      </Button>
    </span>
  );
};
