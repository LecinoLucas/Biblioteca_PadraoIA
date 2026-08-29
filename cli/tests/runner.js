import fs from 'fs';
import path from 'path';
import os from 'os';
import assert from 'assert';
import { detectarTipoProjeto } from '../dist/analisadores/detector-projeto.js';
import { detectarStack } from '../dist/analisadores/detector-stack.js';
import { analisarEstrutura } from '../dist/analisadores/analisador-estrutura.js';
import { executarInit } from '../dist/comandos/init.js';
import { executarCheck } from '../dist/comandos/check.js';
import { executarAudit } from '../dist/comandos/audit.js';
import { executarUpdate } from '../dist/comandos/update.js';
import { LES_VERSAO } from '../dist/constantes.js';

console.log('\x1b[36m\x1b[1m=== EXECUTANDO SUÍTE DE TESTES DA CLI LES ===\x1b[0m\n');

function criarDiretorioTemporario(prefixo) {
  const tmpDir = path.join(os.tmpdir(), `les-test-${prefixo}-${Date.now()}-${Math.random().toString(36).slice(2)}`);
  fs.mkdirSync(tmpDir, { recursive: true });
  return tmpDir;
}

// Teste 1: Detecção de Projeto Novo
console.log('Teste 1: Detecção de Projeto Novo em pasta vazia...');
const dirNovo = criarDiretorioTemporario('novo');
assert.strictEqual(detectarTipoProjeto(dirNovo), 'NOVO', 'Deve detectar pasta vazia como NOVO');
console.log('  ✔ Passou!');

// Teste 2: Detecção de Projeto Existente (Node.js)
console.log('Teste 2: Detecção de Projeto Existente com package.json...');
const dirNode = criarDiretorioTemporario('node');
fs.writeFileSync(path.join(dirNode, 'package.json'), JSON.stringify({ name: 'meu-app-node', dependencies: { express: '^4.18.0', prisma: '^5.0.0' } }));
assert.strictEqual(detectarTipoProjeto(dirNode), 'EXISTENTE', 'Deve detectar package.json como EXISTENTE');
const stackNode = detectarStack(dirNode);
assert.strictEqual(stackNode.backend, 'Express', 'Deve detectar backend Express');
assert.strictEqual(stackNode.orm, 'Prisma ORM', 'Deve detectar Prisma ORM');
console.log('  ✔ Passou!');

// Teste 3: Detecção de Projeto Python
console.log('Teste 3: Detecção de Projeto Python com requirements.txt...');
const dirPython = criarDiretorioTemporario('python');
fs.writeFileSync(path.join(dirPython, 'requirements.txt'), 'fastapi==0.110.0\nsqlalchemy==2.0.0\n');
assert.strictEqual(detectarTipoProjeto(dirPython), 'EXISTENTE', 'Deve detectar requirements.txt como EXISTENTE');
const stackPy = detectarStack(dirPython);
assert.strictEqual(stackPy.linguagem, 'Python 3.12+', 'Deve detectar Python');
assert.strictEqual(stackPy.backend, 'FastAPI', 'Deve detectar FastAPI');
console.log('  ✔ Passou!');

// Teste 4: Execução completa do comando init e geração de arquivos
console.log('Teste 4: Execução do comando init gerando AGENTS.md, CLAUDE.md, docs/arquitetura.md e .les/manifest.json...');
const dirInit = criarDiretorioTemporario('init-exec');
await executarInit({ cwd: dirInit, yes: true });

const agentsPath = path.join(dirInit, 'AGENTS.md');
const claudePath = path.join(dirInit, 'CLAUDE.md');
const arqPath = path.join(dirInit, 'docs', 'arquitetura.md');
const manifestPath = path.join(dirInit, '.les', 'manifest.json');

assert(fs.existsSync(agentsPath), 'AGENTS.md deve ter sido criado');
assert(fs.existsSync(claudePath), 'CLAUDE.md deve ter sido criado');
assert(fs.existsSync(arqPath), 'docs/arquitetura.md deve ter sido criado');
assert(fs.existsSync(manifestPath), '.les/manifest.json deve ter sido criado');

const conteudoAgents = fs.readFileSync(agentsPath, 'utf-8');
assert(conteudoAgents.includes(`LES_VERSION`), 'AGENTS.md deve conter o campo LES_VERSION');
assert(conteudoAgents.includes(LES_VERSAO), 'AGENTS.md deve conter o número da versão do LES');
assert(conteudoAgents.includes('## 1. Projeto'), 'AGENTS.md deve conter a seção 1. Projeto');
assert(conteudoAgents.includes('Frontend & UX'), 'AGENTS.md deve conter a seção de Frontend & UX');
assert(conteudoAgents.includes('Definition of Done'), 'AGENTS.md deve conter a seção de Definition of Done');
console.log('  ✔ Passou!');

// Teste 5: Proteção contra sobrescrita com criação de backup
console.log('Teste 5: Proteção contra sobrescrita gerando backup .bak...');
fs.appendFileSync(agentsPath, '\n// Customizacao de teste');
await executarInit({ cwd: dirInit, yes: true });

const backups = fs.readdirSync(dirInit).filter(f => f.startsWith('AGENTS.md.bak-'));
assert(backups.length > 0, 'Backup .bak deve ter sido gerado para AGENTS.md existente');
console.log('  ✔ Passou!');

// Teste 6: Execução determinística do comando check
console.log('Teste 6: Execução determinística de check em projeto inicializado...');
await executarCheck({ cwd: dirInit });
console.log('  ✔ Passou!');

// Teste 7: Execução transparente do comando audit
console.log('Teste 7: Execução da auditoria categorizada audit...');
await executarAudit({ cwd: dirInit });
console.log('  ✔ Passou!');

// Teste 8: Execução do comando update
console.log('Teste 8: Execução do comando update verificando manifest e versão...');
await executarUpdate({ cwd: dirInit });
console.log('  ✔ Passou!');

// Limpeza de diretórios temporários de teste
fs.rmSync(dirNovo, { recursive: true, force: true });
fs.rmSync(dirNode, { recursive: true, force: true });
fs.rmSync(dirPython, { recursive: true, force: true });
fs.rmSync(dirInit, { recursive: true, force: true });

console.log('\n\x1b[32m\x1b[1mTODOS OS 8 TESTES AUTOMATIZADOS DA CLI FORAM EXECUTADOS COM SUCESSO!\x1b[0m');

