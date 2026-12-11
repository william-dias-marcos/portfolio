# Portfólio — William Dias Marcos

[![Deploy to GitHub Pages](https://github.com/william-dias-marcos/portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/william-dias-marcos/portfolio/actions/workflows/deploy.yml)
![Angular](https://img.shields.io/badge/Angular-22-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)

Portfólio pessoal de **William Dias Marcos**, DevOps Engineer de Porto Alegre/RS.
O site tem visual dark inspirado em dashboards de observabilidade
(Grafana/Prometheus) — a mesma área em que ele trabalha — e foi construído
em Angular, tecnologia da sua trajetória como desenvolvedor front-end.

🔗 **Site:** https://william-dias-marcos.github.io/portfolio/
💼 **LinkedIn:** https://www.linkedin.com/in/william-dias-marcos
🐙 **GitHub:** https://github.com/william-dias-marcos

## Sobre

Minha trajetória começou em telecomunicações e passou pelo desenvolvimento
de software, especialmente pelo front-end. Ao longo desse caminho,
aproximei-me da infraestrutura e da automação, aprofundando meus
conhecimentos em CI/CD, Jenkins e Docker — experiência que me conduziu ao
universo DevOps.

Hoje trabalho com servidores Linux, redes, iptables, HAProxy, Traefik,
Docker, Jenkins e Ansible, além de ferramentas de observabilidade como
Prometheus, Grafana, Alertmanager e VictoriaMetrics. Possuo as certificações
**Oracle Cloud Infrastructure 2025 Certified Foundations Associate** e
**Magalu Cloud Fundamentos**, e participo de comunidades de tecnologia,
incluindo o DevOpsDays Porto Alegre.

## O que tem no site

- **Apresentação** — resumo profissional e links
- **Sobre** — trajetória do desenvolvimento ao DevOps
- **Projetos** — [devops-monitoring-lab](https://github.com/william-dias-marcos/devops-monitoring-lab)
  (stack de observabilidade como código) e
  [angular-rum-opentelemetry](https://github.com/william-dias-marcos/angular-rum-opentelemetry)
  (monitoramento RUM em Angular com OpenTelemetry)
- **Stack** — observabilidade, infraestrutura & automação e desenvolvimento
- **Certificações** — Oracle Cloud e Magalu Cloud
- **Contato** — GitHub e LinkedIn

## Tecnologias

- [Angular 22](https://angular.dev) com standalone components (sem NgModules)
- TypeScript
- CSS puro com variáveis — sem framework de UI e sem dependências extras
- GitHub Actions + GitHub Pages para CI/CD e deploy

Características: responsivo, acessível (HTML semântico, foco visível,
`prefers-reduced-motion`), bundle inicial enxuto (~39 kB transferidos) e
conteúdo centralizado em um único arquivo de dados.

## Como rodar localmente

Pré-requisitos: Node.js 24+ e npm.

```bash
git clone https://github.com/william-dias-marcos/portfolio.git
cd portfolio
npm install
npm start
```

Abra http://localhost:4200/ — a página recarrega automaticamente ao editar
os arquivos.

## Build de produção

```bash
npm run build
```

Os artefatos vão para `dist/portfolio/browser/`. Para conferir o build
servido localmente:

```bash
npx serve dist/portfolio/browser
```

## Deploy

O deploy é automatizado com GitHub Actions: a cada push na branch `main`,
o workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)
instala as dependências com `npm ci`, faz o build de produção com o
`base-href` correto (resolvido pelo `actions/configure-pages`) e publica no
GitHub Pages.

## Estrutura do projeto

```text
src/
  app/
    data/
      portfolio-data.ts   # todo o conteúdo (perfil, projetos, stack)
    components/
      header/             # navegação fixa estilo terminal
      hero/               # apresentação + painel decorativo
      about/              # trajetória: desenvolvimento → DevOps
      projects/           # projetos em destaque
      stack/              # ferramentas agrupadas
      credentials/        # certificações
      contact/            # contato + rodapé
    app.ts / app.html     # composição da página
  styles.css              # tema global (cores, tipografia, acessibilidade)
  index.html              # título, meta tags, lang pt-BR
public/
  favicon.svg             # ícone do site
.github/workflows/
  deploy.yml              # build + deploy no GitHub Pages
```

## Editando o conteúdo

Textos, projetos, stack e certificações ficam centralizados em
[`src/app/data/portfolio-data.ts`](src/app/data/portfolio-data.ts) — para
atualizar o portfólio, edite esse arquivo. A estrutura foi pensada para
facilitar uma futura versão em inglês: basta duplicar o objeto de conteúdo
por idioma.
