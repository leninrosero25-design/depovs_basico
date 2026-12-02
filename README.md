# 📚 Sistema de Biblioteca Digital

API en TypeScript para la gestión de una Biblioteca Digital.

![[CI Pipeline](https://github.com/leninrosero25-design/depovs_basico/actions/workflows/ci.yml/badge.svg)](https://github.com/leninrosero25-design/depovs_basico/actions/workflows/ci.yml)
![[codecov](https://codecov.io/gh/leninrosero25-design/depovs_basico/graph/badge.svg)](https://codecov.io/gh/leninrosero25-design/depovs_basico)
![[Node.js](https://img.shields.io/badge/Node.js-22-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
![[TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

## 🚀 Flujo de Calidad (CI/CD)

Cada commit es verificado localmente y cada push dispara el pipeline en la nube:

- **Pre-commit (Husky + lint-staged):** formatea y verifica solo los archivos modificados con ESLint y Prettier.
- **Pre-push (Husky):** ejecuta `type-check` y la suite completa de tests.
- **CI Pipeline (GitHub Actions):** en cada push a `main` o `develop` y cada PR a `main`, ejecuta en secuencia:
  1. `lint` - ESLint
  2. `test` - Vitest con cobertura + subida a Codecov
  3. `build` - Compilación con TypeScript

Si un job falla, los siguientes no se ejecutan y no se puede hacer merge.

## 🛠️ Stack

- Node.js 22
- TypeScript
- Vitest
- ESLint + Prettier
- Husky + lint-staged
- GitHub Actions + Codecov

## ▶️ Comandos

```bash
npm install
npm run lint
npm run type-check
npm test
npm run build
```
