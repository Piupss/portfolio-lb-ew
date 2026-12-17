# Migração para outro computador

## Dependências
- Node.js 20 ou mais novo (desenvolvido com Node 24.16 / npm 12). Sem outras ferramentas.
- `npm install` instala tudo a partir do `package-lock.json`. **Não copie `node_modules/` nem `dist/`**: têm binários do macOS (esbuild, rollup, tailwind) e são recriados sozinhos.
- Stack: Vite 6, React 19, Tailwind 4, motion, lucide-react.
- `express`, `dotenv` e `@google/genai` estão no `package.json`, mas o código em `src/` não os usa (sobra do template do AI Studio).

## Variáveis do `.env` (só nomes)
O site funciona **sem `.env`**: nada em `src/` lê variáveis. O `.env.example` lista:
- `GEMINI_API_KEY` (não usada pelo código atual)
- `APP_URL` (não usada pelo código atual)
- `DISABLE_HMR` (opcional, lida em `vite.config.ts`; só para o AI Studio)

Se criar um `.env.local`, ele já é ignorado pelo git.

## Rodar
```
npm install
npm run dev      # http://localhost:3000
npm run build    # gera dist/
npm run lint     # tsc --noEmit
```

## Windows
- `npm run clean` usa `rm -rf`: não funciona no PowerShell/cmd. Use Git Bash, ou apague `dist/` à mão (ou `rimraf dist`).
- O `dev` usa `--host=0.0.0.0` e a porta 3000. Se a 3000 estiver ocupada, o Vite avisa; troque com `npm run dev -- --port 3001`.
- Quebras de linha: o `.gitattributes` força LF (`* text=auto eol=lf`) e marca png/jpg/webp/pdf/ico/woff como binários, então o checkout no Windows não gera CRLF nem diffs enormes.
- Nada mais é exclusivo do Mac (sem scripts `.sh`, sem caminhos absolutos no código).
- `redesign/` e `.git` não precisam de nada especial, mas as capturas somam ~24 MB.
