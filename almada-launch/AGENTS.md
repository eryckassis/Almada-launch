# Orientações para o Almada Launch

## Projeto e comandos

- Aplicação React com TypeScript e Vite. Use pnpm para gerenciar dependências.
- `pnpm dev`: servidor de desenvolvimento; `pnpm build`: verificação TypeScript e build; `pnpm lint`: ESLint.
- Preserve alterações existentes e mantenha as mudanças dentro do escopo solicitado.

## Arquitetura

- Organize funcionalidades em `src/features`, mantendo componentes, hooks, tipos e dados específicos próximos de onde são usados.
- Use `src/components/ui` para componentes reutilizáveis e `src/components/layout` para estrutura compartilhada da página.
- `App.tsx` compõe a aplicação; `main.tsx` inicializa o React. Crie pastas e abstrações adicionais quando houver necessidade real.
- Prefira composição e responsabilidades claras. Mantenha estado próximo de quem o utiliza e evite dependências entre funcionalidades sem necessidade.

## Interface e movimento

- Use Tailwind CSS v4 nos componentes, com abordagem mobile-first. Centralize tokens de design compartilhados em `@theme` no `src/index.css` quando forem definidos.
- Reserve CSS global para configuração, fontes e estilos realmente globais. Reutilize tokens e componentes existentes antes de criar novos.
- Use Framer Motion para animações; mantenha variantes específicas perto do componente e compartilhe apenas quando houver reutilização. Respeite a preferência por movimento reduzido.
- Use HTML semântico, controles acessíveis por teclado, nomes acessíveis e indicadores de foco visíveis.

## Qualidade

- Use tipos explícitos nas interfaces públicas e evite `any` quando houver alternativa segura.
- Execute lint e build para alterações que afetem o código ou a configuração. Verifique a interface no navegador quando a mudança for visual e informe limitações de validação.
