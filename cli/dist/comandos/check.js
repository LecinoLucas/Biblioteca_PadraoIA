import path from 'path';
import fs from 'fs';
import { banner, logSucesso, logAviso, cores } from '../utilitarios/formatador.js';
export async function executarCheck(opcoes = {}) {
    banner();
    const dir = opcoes.cwd || process.cwd();
    console.log(`${cores.negrito}Executando Quality Gate LES:${cores.reset}\n`);
    const checks = [
        { nome: 'Arquitetura Modular', status: fs.existsSync(path.join(dir, 'docs', 'arquitetura.md')) },
        { nome: 'Contrato de Agentes (AGENTS.md)', status: fs.existsSync(path.join(dir, 'AGENTS.md')) },
        { nome: 'Segurança & Secrets fora do Git', status: !fs.existsSync(path.join(dir, '.env')) || fs.existsSync(path.join(dir, '.gitignore')) },
        { nome: 'Governança & ADRs', status: fs.existsSync(path.join(dir, 'docs', 'decisoes')) }
    ];
    let todosPassaram = true;
    for (const c of checks) {
        if (c.status) {
            logSucesso(c.nome);
        }
        else {
            logAviso(`Pendente: ${c.nome}`);
            todosPassaram = false;
        }
    }
    console.log(`\n${cores.negrito}Resultado:${cores.reset} ${todosPassaram ? `${cores.verde}APROVADO${cores.reset}` : `${cores.amarelo}RESSALVAS ENCONTRADAS${cores.reset}`}`);
}
