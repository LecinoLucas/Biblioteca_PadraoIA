import fs from 'fs';
export function detectarTipoProjeto(diretorioAlvo) {
    if (!fs.existsSync(diretorioAlvo)) {
        return 'NOVO';
    }
    const itens = fs.readdirSync(diretorioAlvo).filter((item) => item !== '.git' && item !== '.DS_Store');
    if (itens.length === 0) {
        return 'NOVO';
    }
    const marcadoresProjeto = [
        'package.json',
        'requirements.txt',
        'pyproject.toml',
        'Pipfile',
        'go.mod',
        'pom.xml',
        'build.gradle',
        'Cargo.toml',
        'src',
        'app',
        'lib'
    ];
    const temMarcador = itens.some((item) => marcadoresProjeto.includes(item));
    return temMarcador || itens.length > 2 ? 'EXISTENTE' : 'NOVO';
}
