# Showcase Hub

**Portfólio interativo de experiências digitais — MOTTA Labs**

O **Showcase Hub** é uma plataforma de apresentação de projetos e demonstrações de interfaces digitais desenvolvida pela **MOTTA Labs**.

Seu objetivo é apresentar, de forma visual e interativa, diferentes possibilidades de desenvolvimento web, demonstrando como identidade visual, experiência do usuário, arquitetura de informação e tecnologia podem ser combinadas para criar produtos digitais consistentes.

Mais do que uma galeria de layouts, o Showcase Hub funciona como uma vitrine de capacidades técnicas e criativas, permitindo explorar diferentes propostas visuais e soluções aplicadas a contextos de negócio distintos.

**Acesse a demonstração:**  
https://gabitob.github.io/Showcase-Hub/

---

## 1. Sobre o projeto

O Showcase Hub foi concebido como um ambiente de demonstração para apresentar diferentes abordagens de desenvolvimento de interfaces e experiências digitais.

Cada modelo possui identidade visual, estrutura, componentes e proposta próprios, permitindo visualizar como um mesmo processo de desenvolvimento pode atender a diferentes segmentos, objetivos e necessidades.

O projeto também serve como referência para novos trabalhos, experimentações visuais e evolução contínua do ecossistema de produtos digitais da MOTTA Labs.

### Objetivos principais

- Apresentar modelos de interfaces web com diferentes identidades visuais.
- Demonstrar possibilidades de desenvolvimento para diferentes segmentos.
- Explorar combinações de layout, tipografia, cores e componentes.
- Demonstrar adaptações para dispositivos móveis e desktops.
- Disponibilizar referências visuais para futuros projetos e soluções personalizadas.
- Consolidar a identidade e a apresentação institucional da MOTTA Labs.

---

## 2. Modelos disponíveis

O Showcase Hub reúne seis propostas de demonstração, cada uma desenvolvida com uma abordagem visual e funcional específica.

### 2.1. Clean Institucional

Uma proposta visual limpa, organizada e profissional, voltada para empresas, profissionais e marcas que precisam transmitir credibilidade e clareza.

**Aplicações possíveis:**
- Sites institucionais.
- Escritórios e consultorias.
- Prestadores de serviços.
- Marcas profissionais.
- Apresentações corporativas.

### 2.2. Editorial Sofisticado

Uma experiência visual orientada por composição editorial, tipografia expressiva e apresentação cuidadosa de conteúdo.

**Aplicações possíveis:**
- Marcas autorais.
- Moda e lifestyle.
- Portfólios criativos.
- Estúdios e profissionais independentes.
- Projetos de posicionamento de marca.

### 2.3. Alta Conversão

Uma proposta desenvolvida para destacar uma oferta, comunicar valor e direcionar a navegação para uma ação principal.

**Aplicações possíveis:**
- Landing pages.
- Campanhas digitais.
- Lançamentos de produtos.
- Divulgação de serviços.
- Páginas de captação de contatos.

### 2.4. Catálogo Local

Uma interface voltada à apresentação visual de produtos, categorias e informações comerciais, com foco em negócios que precisam organizar e divulgar seus itens.

**Aplicações possíveis:**
- Lojas locais.
- Empreendimentos gastronômicos.
- Catálogos de produtos.
- Pequenos negócios.
- Marcas com atendimento por canais digitais.

### 2.5. Corporativo Tech

Uma abordagem visual tecnológica e institucional, desenvolvida para comunicar estrutura, inovação e soluções digitais.

**Aplicações possíveis:**
- Empresas de tecnologia.
- Desenvolvimento de software.
- Consultorias tecnológicas.
- Plataformas digitais.
- Produtos e serviços B2B.

### 2.6. Experiencial — MOTTA Experience

Uma proposta de apresentação imersiva, com identidade visual marcante e organização de conteúdo voltada à divulgação de experiências e eventos.

**Aplicações possíveis:**
- Eventos e festivais.
- Experiências culturais.
- Shows e apresentações.
- Eventos corporativos.
- Projetos de entretenimento.

---

## 3. Personalização visual

Os modelos foram concebidos para permitir diferentes apresentações visuais sem depender de uma única identidade estética.

Cada demonstração possui cinco variações de paleta de cores, além de suporte aos modos claro e escuro.

**Configuração visual disponível:**
- 6 modelos de demonstração.
- 5 paletas por modelo.
- 2 modos de aparência: claro e escuro.
- 30 combinações de paleta.
- 60 estados visuais considerando as duas aparências.

As variações permitem explorar diferentes possibilidades de identidade visual e demonstrar como cores e contrastes influenciam a percepção de uma interface.

---

## 4. Tecnologias utilizadas

O projeto utiliza tecnologias modernas do ecossistema JavaScript e TypeScript para desenvolvimento de interfaces web.

| Tecnologia | Finalidade |
|---|---|
| React | Construção de interfaces e componentes |
| TypeScript | Tipagem estática e maior segurança no desenvolvimento |
| Vite | Ambiente de desenvolvimento e ferramenta de build |
| React Router | Gerenciamento de rotas e navegação |
| Tailwind CSS | Recursos de estilização |
| CSS | Estilos específicos e identidade visual dos modelos |
| ESLint | Análise estática e padronização do código |

As dependências e respectivas versões estão documentadas no arquivo `package.json`.

---

## 5. Estrutura do projeto

A organização do código busca separar configurações, componentes compartilhados, funcionalidades da página principal e implementações individuais dos modelos.

Estrutura conceitual:

```text
Showcase-Hub/
├── public/
├── src/
│   ├── assets/
│   ├── config/
│   ├── features/
│   │   └── hub/
│   ├── layouts/
│   ├── templates/
│   │   ├── shared/
│   │   ├── institucional/
│   │   ├── editorial/
│   │   ├── alta-conversao/
│   │   ├── catalogo/
│   │   ├── corporativo/
│   │   └── pulso/
│   ├── App.tsx
│   └── main.tsx
├── .github/
│   └── workflows/
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

*Observação: a estrutura acima é uma representação organizacional. Os nomes e caminhos devem acompanhar a estrutura efetiva do repositório.*

---

## 6. Executar localmente

Para executar o Showcase Hub em ambiente de desenvolvimento, é necessário ter o Node.js e o npm instalados.

### Pré-requisitos

- Node.js.
- npm.
- Git (opcional, para clonar o repositório).

### Clonar o repositório

```bash
git clone https://github.com/Gabitob/Showcase-Hub.git
```

Acessar a pasta:

```bash
cd Showcase-Hub
```

### Instalar dependências

```bash
npm install
```

### Iniciar o ambiente de desenvolvimento

```bash
npm run dev
```

O Vite disponibilizará o endereço local no terminal, normalmente:

```text
http://localhost:5173
```

### Gerar build de produção

```bash
npm run build
```

### Executar análise de código

```bash
npm run lint
```

---

## 7. Publicação

O projeto está publicado por meio do GitHub Pages.

**Endereço público:**  
https://gabitob.github.io/Showcase-Hub/

A configuração de publicação está associada ao repositório e ao workflow de implantação presente em `.github/workflows/`.

A configuração de caminho-base do Vite deve ser preservada para garantir o funcionamento correto das rotas e dos recursos estáticos no GitHub Pages.

---

## 8. MOTTA Labs

O Showcase Hub faz parte do ecossistema da **MOTTA Labs — Makers Of Thoughtful Technology & Applications**.

A MOTTA Labs é uma iniciativa voltada à criação e ao desenvolvimento de produtos e soluções digitais, abrangendo diferentes frentes de atuação:

- **MOTTA Apps:** aplicativos e produtos digitais próprios.
- **MOTTA Solution:** desenvolvimento de soluções personalizadas para clientes.
- **MOTTA Systems:** sistemas, plataformas e soluções SaaS.
- **MOTTA Games:** jogos e produtos de entretenimento digital.

O Showcase Hub integra esse ecossistema como uma vitrine de apresentação, demonstração e experimentação de interfaces e experiências digitais.

---

## 9. Evolução do projeto

O Showcase Hub é um projeto em evolução contínua.

Novos modelos, melhorias visuais, ajustes de responsividade, aperfeiçoamentos de componentes e novas experiências poderão ser incorporados conforme as necessidades do portfólio e a evolução das tecnologias utilizadas.

A prioridade é manter uma base organizada, consistente e sustentável, preservando a identidade individual de cada demonstração.

---

## 10. Autor e desenvolvimento

**Desenvolvido por MOTTA Labs**

Makers Of Thoughtful Technology & Applications.

GitHub: https://github.com/Gabitob

**Showcase Hub — experiências digitais construídas com propósito, identidade e tecnologia.**