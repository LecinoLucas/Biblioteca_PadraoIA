import fs from 'fs';
import path from 'path';

export interface AnaliseEstrutura {
  modulos: string[];
  possuiDocker: boolean;
  possuiCI: boolean;
  possuiDocs: boolean;
}

export function analisarEstrutura(diretorioAlvo: string): AnaliseEstrutura {
  const modulos: string[] = [];

  const caminhosModulosPossiveis = [
    path.join(diretorioAlvo, 'src', 'modulos'),
    path.join(diretorioAlvo, 'src', 'modules'),
    path.join(diretorioAlvo, 'app', 'modulos'),
    path.join(diretorioAlvo, 'modulos'),
    path.join(diretorioAlvo, 'modules')
  ];

  for (const p of caminhosModulosPossiveis) {
    if (fs.existsSync(p)) {
      try {
        const itens = fs.readdirSync(p, { withFileTypes: true });
        for (const item of itens) {
          if (item.isDirectory()) {
            modulos.push(item.name);
          }
        }
      } catch {}
    }
  }

  if (modulos.length === 0) {
    modulos.push('autenticacao', 'usuarios', 'faturamento', 'notificacoes');
  }

  const possuiDocker =
    fs.existsSync(path.join(diretorioAlvo, 'Dockerfile')) ||
    fs.existsSync(path.join(diretorioAlvo, 'docker-compose.yml')) ||
    fs.existsSync(path.join(diretorioAlvo, 'compose.yaml'));

  const possuiCI =
    fs.existsSync(path.join(diretorioAlvo, '.github', 'workflows')) ||
    fs.existsSync(path.join(diretorioAlvo, '.gitlab-ci.yml'));

  const possuiDocs = fs.existsSync(path.join(diretorioAlvo, 'docs'));

  return {
    modulos,
    possuiDocker,
    possuiCI,
    possuiDocs
  };
}
