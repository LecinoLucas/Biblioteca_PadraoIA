import fs from 'fs';
import path from 'path';
import { lerArquivoTexto } from '../utilitarios/arquivo.js';
export function detectarStack(diretorioAlvo) {
    const stack = {
        linguagem: 'TypeScript / Node.js',
        backend: 'Node.js (Fastify / Express)',
        frontend: 'React + Next.js + Tailwind CSS',
        banco: 'PostgreSQL',
        orm: 'Prisma / Kysely',
        testes: 'Vitest + Playwright'
    };
    const packageJsonPath = path.join(diretorioAlvo, 'package.json');
    const reqTxtPath = path.join(diretorioAlvo, 'requirements.txt');
    const pyprojectPath = path.join(diretorioAlvo, 'pyproject.toml');
    if (fs.existsSync(packageJsonPath)) {
        const raw = lerArquivoTexto(packageJsonPath);
        if (raw) {
            try {
                const pkg = JSON.parse(raw);
                const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
                // Linguagem
                if (deps['typescript']) {
                    stack.linguagem = 'TypeScript';
                }
                else {
                    stack.linguagem = 'JavaScript (Node.js)';
                }
                // Frontend
                if (deps['next']) {
                    stack.frontend = 'Next.js (React) + Tailwind CSS + shadcn/ui';
                }
                else if (deps['react']) {
                    stack.frontend = 'React + Vite + Tailwind CSS';
                }
                else if (deps['vue']) {
                    stack.frontend = 'Vue.js + Tailwind CSS';
                }
                // Backend
                if (deps['@nestjs/core']) {
                    stack.backend = 'NestJS';
                }
                else if (deps['fastify']) {
                    stack.backend = 'Fastify';
                }
                else if (deps['express']) {
                    stack.backend = 'Express';
                }
                // ORM / Banco
                if (deps['prisma'] || deps['@prisma/client']) {
                    stack.orm = 'Prisma ORM';
                }
                else if (deps['typeorm']) {
                    stack.orm = 'TypeORM';
                }
                else if (deps['drizzle-orm']) {
                    stack.orm = 'Drizzle ORM';
                }
                else if (deps['kysely']) {
                    stack.orm = 'Kysely';
                }
                // Testes
                if (deps['vitest']) {
                    stack.testes = 'Vitest + Supertest + Playwright';
                }
                else if (deps['jest']) {
                    stack.testes = 'Jest + Supertest + Playwright';
                }
            }
            catch {
                // Fallback silencioso para padrões
            }
        }
    }
    else if (fs.existsSync(reqTxtPath) || fs.existsSync(pyprojectPath)) {
        stack.linguagem = 'Python 3.12+';
        stack.backend = 'FastAPI';
        stack.frontend = 'React + Tailwind CSS';
        stack.banco = 'PostgreSQL';
        stack.orm = 'SQLAlchemy / Alembic';
        stack.testes = 'Pytest + HTTPX + Playwright';
        const reqContent = (lerArquivoTexto(reqTxtPath) || '') + (lerArquivoTexto(pyprojectPath) || '');
        if (reqContent.includes('django')) {
            stack.backend = 'Django / Django REST Framework';
            stack.orm = 'Django ORM';
        }
    }
    return stack;
}
