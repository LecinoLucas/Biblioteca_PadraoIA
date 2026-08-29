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
    const temPackageJson = fs.existsSync(packageJsonPath);
    const temPython = fs.existsSync(reqTxtPath) || fs.existsSync(pyprojectPath);
    // 1. Detecção de Python (Backend)
    if (temPython) {
        stack.linguagem = 'Python 3.12+';
        stack.backend = 'FastAPI';
        stack.orm = 'SQLAlchemy / Alembic';
        stack.testes = 'Pytest + HTTPX';
        const reqContent = (lerArquivoTexto(reqTxtPath) || '') + (lerArquivoTexto(pyprojectPath) || '');
        if (reqContent.toLowerCase().includes('django')) {
            stack.backend = 'Django / Django REST Framework';
            stack.orm = 'Django ORM';
        }
        else if (reqContent.toLowerCase().includes('flask')) {
            stack.backend = 'Flask';
            stack.orm = 'SQLAlchemy';
        }
    }
    // 2. Detecção de Node / Frontend / TypeScript
    if (temPackageJson) {
        const raw = lerArquivoTexto(packageJsonPath);
        if (raw) {
            try {
                const pkg = JSON.parse(raw);
                const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
                // Linguagem
                if (temPython) {
                    stack.linguagem = deps['typescript'] ? 'Python 3.12+ (Backend) + TypeScript (Frontend)' : 'Python 3.12+ (Backend) + JavaScript (Frontend)';
                }
                else {
                    stack.linguagem = deps['typescript'] ? 'TypeScript' : 'JavaScript (Node.js)';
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
                // Backend (se não for Python)
                if (!temPython) {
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
                else {
                    // Projeto híbrido: compor testes
                    if (deps['playwright'] || deps['@playwright/test']) {
                        stack.testes = 'Pytest + Playwright';
                    }
                }
            }
            catch {
                // Fallback silencioso
            }
        }
    }
    return stack;
}
