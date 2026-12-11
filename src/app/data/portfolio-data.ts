/**
 * Conteúdo do portfólio centralizado para facilitar manutenção
 * e uma futura tradução (pt-BR hoje; basta duplicar este objeto
 * por idioma e selecionar a versão ativa).
 */

export interface Project {
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  url: string;
}

export interface StackGroup {
  title: string;
  items: string[];
}

export const profile = {
  name: 'William Dias Marcos',
  role: 'DevOps Engineer',
  location: 'Porto Alegre/RS',
  summary:
    'Trabalho com observabilidade, automação e infraestrutura como código, ' +
    'conectando desenvolvimento e operações para construir ambientes mais ' +
    'confiáveis e eficientes. Minha trajetória começou em telecomunicações e ' +
    'passou pelo desenvolvimento de software, especialmente pelo front-end. ' +
    'Essa experiência me conduziu ao universo DevOps, no qual busco promover ' +
    'visibilidade e confiabilidade de ponta a ponta, desde a interação do ' +
    'usuário até a execução dos containers em produção. Também participo de ' +
    'comunidades de tecnologia e estou envolvido com o DevOpsDays Porto Alegre.',
  github: 'https://github.com/william-dias-marcos',
  linkedin: 'https://www.linkedin.com/in/william-dias-marcos',
};

export const about = {
  paragraphs: [
    'Minha trajetória começou em telecomunicações e passou pelo desenvolvimento de software, especialmente pelo front-end, onde construí interfaces e compreendi melhor como os usuários interagem com as aplicações. Ao longo desse caminho, aproximei-me da infraestrutura e da automação, aprofundando meus conhecimentos em CI/CD, Jenkins e Docker. Essa experiência me conduziu ao universo DevOps.',
    'Hoje atuo como DevOps Engineer, trabalhando com servidores Linux, redes, iptables, HAProxy, Traefik, Docker, Jenkins e Ansible, além de ferramentas de observabilidade como Prometheus, Grafana, Alertmanager e VictoriaMetrics.',
    'Em meus projetos pessoais, exploro arquiteturas completas de monitoramento, integrando coleta de métricas, gerenciamento de alertas e dashboards provisionados como código.',
    'Possuo duas certificações na área de Cloud: Oracle Cloud Infrastructure 2025 Certified Foundations Associate e Magalu Cloud Fundamentos. Atualmente, sigo ampliando meus conhecimentos em computação em nuvem, Infrastructure as Code com Terraform e orquestração de containers com Kubernetes.',
    'Tenho interesse em automação, observabilidade, Cloud, infraestrutura como código e engenharia de plataformas, buscando construir ambientes cada vez mais automatizados, escaláveis e confiáveis.',
  ],
};

export const projects: Project[] = [
  {
    name: 'devops-monitoring-lab',
    tagline: 'Stack de observabilidade completa, provisionada como código',
    description:
      'Métricas, alertas e dashboards para host Linux e containers Docker, ' +
      'subindo inteira com Docker Compose — sem nenhuma configuração manual.',
    highlights: [
      'Dashboards, datasource e regras de alerta versionados no Git',
      'Healthchecks com depends_on: service_healthy para ordem de inicialização',
      'Rede Docker dedicada: exporters não publicam portas no host',
      'Reload a quente do Prometheus e dead man\'s switch no pipeline de alertas',
      'Runbook de alertas documentado e notificações via Telegram',
    ],
    stack: [
      'Prometheus 3.9.1',
      'Grafana 12.3.1',
      'Alertmanager 0.30.1',
      'cAdvisor 0.55.1',
      'Node Exporter 1.10.2',
      'Docker Compose',
    ],
    url: 'https://github.com/william-dias-marcos/devops-monitoring-lab',
  },
  {
    name: 'angular-rum-opentelemetry',
    tagline: 'Monitoramento RUM em Angular com OpenTelemetry',
    description:
      'Plataforma de Real User Monitoring que coleta a experiência real do usuário ' +
      'no navegador e leva a telemetria até dashboards de observabilidade.',
    highlights: [
      'Instrumentação do front-end Angular com OpenTelemetry',
      'Coleta de Core Web Vitals a partir de sessões reais de uso',
      'Telemetria de chamadas à API do GitHub',
      'Métricas expostas para Prometheus e visualizadas no Grafana',
    ],
    stack: ['Angular', 'TypeScript', 'OpenTelemetry', 'Prometheus', 'Grafana'],
    url: 'https://github.com/william-dias-marcos/angular-rum-opentelemetry',
  },
];

export const stackGroups: StackGroup[] = [
  {
    title: 'Observabilidade',
    items: ['Prometheus', 'Grafana', 'Alertmanager', 'VictoriaMetrics', 'OpenTelemetry', 'Uptime Kuma'],
  },
  {
    title: 'Infraestrutura & automação',
    items: [
      'Servidores Linux',
      'Redes',
      'Docker',
      'Jenkins',
      'Ansible',
      'iptables',
      'HAProxy',
      'Traefik',
      'CI/CD',
      'GitHub Actions',
      'Cloud',
      'Terraform (IaC)',
      'Kubernetes',
    ],
  },
  {
    title: 'Desenvolvimento',
    items: ['Git', 'Angular', 'TypeScript', 'Node.js', 'Java', 'PostgreSQL'],
  },
];

export interface Certification {
  name: string;
  issuer: string;
  area: string;
}

export const certifications: Certification[] = [
  {
    name: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate',
    issuer: 'Oracle',
    area: 'cloud',
  },
  {
    name: 'Magalu Cloud Fundamentos',
    issuer: 'Magalu Cloud',
    area: 'cloud',
  },
];
