# Currículo Pronto

Aplicação web para criação guiada de currículos profissionais. O projeto foi
desenhado para permitir que pessoas sem conhecimento de design escolham um modelo,
preencham seus dados por etapas, acompanhem uma prévia e gerem um PDF A4 com texto
selecionável e links clicáveis.

## Acesso online

Use a aplicação diretamente em:

**https://olazarocs.github.io/curriculo-pronto/**

## Estado atual

O fluxo principal está implementado de ponta a ponta:

- galeria com miniaturas reais e visualização ampliada;
- seis modelos independentes: Clássico, Profissional, Moderno, Minimalista,
  Criativo e ATS;
- assistente com oito etapas e barra de progresso;
- informações pessoais, foto com enquadramento, perfil, experiências, formação,
  competências e todas as seções opcionais;
- cards editáveis, duplicáveis, removíveis e ordenáveis com dnd-kit;
- botões acessíveis para reordenação sem arrastar;
- seleção de fontes, cores e ordem das seções permitidas;
- prévia A4 em tempo real, zoom e modo de tela cheia em dispositivos móveis;
- PDF A4 com texto selecionável, links clicáveis e suporte a múltiplas páginas;
- salvamento automático local, migração, limpeza e novo currículo;
- validações, limites de caracteres, estados de erro e dados demonstrativos;
- testes de schemas, utilitários, interface, modelos, persistência e PDF.

## Tecnologias

- Next.js (App Router)
- React e TypeScript
- CSS global com tokens de design
- Zod
- Zustand
- dnd-kit
- `@react-pdf/renderer`
- Lucide React
- Vitest e Testing Library
- ESLint e Prettier

## Como instalar

Requer Node.js 24 e npm.

```bash
npm install
```

## Como executar

```bash
npm run dev
```

Abra `http://localhost:3000`.

Rotas disponíveis:

- `/` — apresentação do produto;
- `/modelos` — catálogo inicial e seleção do modelo;
- `/construtor` — base funcional do assistente, persistência e prévia.

## Verificações

```bash
npm run verify
```

Ou execute cada verificação separadamente:

```bash
npm run typecheck
npm run lint
npm test
npm run format:check
npm run build
```

O build de produção é iniciado com:

```bash
npm start
```

## Publicação na Vercel

Este projeto usa Next.js com App Router e não precisa de configuração personalizada
na Vercel.

1. Publique ou importe este repositório no GitHub.
2. No painel da Vercel, selecione **Add New > Project**.
3. Importe o repositório e mantenha o preset **Next.js**.
4. Não configure variáveis de ambiente: a aplicação não depende de serviços
   externos.
5. Clique em **Deploy**.

A versão do Node.js está fixada em `24.x` no `package.json`. A Vercel detecta o
`package-lock.json`, instala as dependências com npm e executa `npm run build`
automaticamente.

## Publicação no GitHub Pages

O workflow `.github/workflows/pages.yml` gera uma exportação estática com o prefixo
`/curriculo-pronto` e publica o conteúdo automaticamente após cada envio para a
branch `main`.

O site publicado fica disponível em:

```text
https://olazarocs.github.io/curriculo-pronto/
```

## Estrutura

```text
src/
  app/                  rotas, layout e estilos globais
  components/
    builder/            estrutura do assistente
    layout/             cabeçalho e rodapé
    templates/          galeria e seleção de modelos
    ui/                 componentes genéricos
  constants/            limites e catálogo dos modelos
  data/                 dados de demonstração
  schemas/              validações Zod
  store/                estado e persistência
  templates/            implementações visuais dos seis modelos
  pdf/templates/        implementações equivalentes para PDF
  test/                 configuração dos testes
  types/                contratos TypeScript
  utils/                funções puras
```

Cada modelo possui um componente de prévia e um componente de PDF registrados em
catálogos separados. A estrutura compartilhada concentra paginação, seções e
formatação de conteúdo sem espalhar condicionais pelo construtor.

## Modelo de dados

O contrato central é `ResumeData`, em `src/types/resume.ts`. Todos os itens
repetíveis possuem um `id` estável e não dependem da posição no array.

O schema de rascunho permite campos obrigatórios ainda vazios enquanto a pessoa
navega. O `finalResumeSchema` acrescenta as exigências necessárias para gerar o
arquivo final. Isso evita bloquear etapas intermediárias e mantém a validação de
PDF rigorosa.

## Limites dos campos

Os limites ficam centralizados em `src/constants/field-limits.ts`. Para alterar um
limite, edite `FIELD_LIMITS`; os schemas e os componentes de formulário consomem
esses valores.

Os campos longos devem sempre usar `maxLength` na interface e o limite equivalente
no schema. O CSS global inclui regras de quebra de palavras para impedir que links
ou termos longos estourem a prévia.

## Como adicionar uma fonte

1. Adicione o nome em `FONT_FAMILIES`, em `src/types/resume.ts`.
2. Inclua a fonte em `supportedFonts` dos modelos compatíveis.
3. Garanta que a fonte esteja disponível localmente ou empacotada pela aplicação.
4. Registre o arquivo da fonte no renderer de PDF e defina uma substituta segura.
5. Adicione um caso ao teste do schema.

Fontes externas desconhecidas não devem ser carregadas.

## Como adicionar um modelo

1. Inclua seus metadados em `TEMPLATE_CATALOG`.
2. Defina cores, fontes, ordem, seções permitidas e tokens.
3. Crie um componente de prévia em `src/templates/<id>`.
4. Crie o componente correspondente em `src/pdf/templates/<id>`.
5. Registre ambos em `src/templates/registry.ts` e `src/pdf/registry.ts`.
6. Teste dados curtos, longos e currículos com várias páginas.

Os metadados já ficam separados dos componentes para evitar condicionais grandes
espalhadas pela aplicação.

## Persistência local

A store usa a chave `curriculo-pronto:resume` e a versão definida em
`RESUME_STORAGE_VERSION`. Apenas os dados do currículo são persistidos; ações e
estados temporários ficam fora do armazenamento.

Na restauração:

1. o JSON é lido do navegador;
2. a migração recebe a versão salva;
3. o conteúdo é validado com Zod;
4. dados incompatíveis são substituídos por um currículo vazio;
5. a interface informa quando não foi possível restaurar o conteúdo.

Nenhum dado pessoal é enviado a APIs externas.

## Geração de PDF

A geração utiliza `@react-pdf/renderer`, sem captura de tela. Cada modelo aponta para
seu componente PDF e compartilha regras para controlar:

- A4 e margens seguras;
- paginação automática;
- blocos que devem permanecer juntos;
- texto selecionável;
- URLs clicáveis;
- múltiplas páginas sem sobreposição.

A função `sanitizeFileName` prepara nomes no formato
`curriculo-nome-da-pessoa.pdf`.

## Decisões técnicas

- **CSS em vez de utilitários:** tokens e CSS explícito mantêm a identidade visual
  fácil de revisar.
- **Rascunho e documento final separados:** preencher por etapas não deve exigir que
  todos os campos finais já estejam completos.
- **Registro central:** capacidades e restrições dos modelos vivem em um catálogo
  único.
- **Persistência validada:** conteúdo do navegador é tratado como entrada não
  confiável.
- **Sem HTML do usuário:** os textos são renderizados como conteúdo React comum,
  sem `dangerouslySetInnerHTML`.
- **Acessibilidade desde a base:** foco visível, link de salto, labels, mensagens
  anunciadas e respeito a `prefers-reduced-motion`.

## Limitações conhecidas

- a prévia HTML representa a composição A4 e o PDF é a fonte de verdade para a
  paginação final;
- fontes como Calibri dependem da disponibilidade no sistema para a prévia e usam
  Helvetica como substituta segura no PDF;
- os dados ficam vinculados ao navegador e dispositivo atuais, pois esta versão não
  possui conta ou sincronização.
