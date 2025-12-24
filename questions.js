// questions.js

const FLASHCARDS = [
  {
    front: "O que é AWS?",
    back: "Conjunto de serviços de nuvem sob demanda. Você aluga recursos (computação, storage, rede) em vez de comprar datacenter."
  },
  {
    front: "Benefício-chave: pagamento",
    back: "Paga só pelo que usa, sem grandes investimentos iniciais (CapEx vira OpEx). Pense sempre em 'pay-as-you-go'."
  },
  {
    front: "IaaS em 1 frase",
    back: "Infraestrutura como serviço: você gerencia SO e app; a AWS cuida de hardware, rede e virtualização. Exemplo: EC2."
  },
  {
    front: "PaaS em 1 frase",
    back: "Plataforma como serviço: você foca no código, a plataforma cuida de servidor, SO e runtime. Exemplo: Elastic Beanstalk."
  },
  {
    front: "SaaS em 1 frase",
    back: "Software como serviço: aplicativo pronto entregue pela internet. Você só usa. Ex.: Amazon WorkMail, aplicativos gerenciados."
  },
  {
    front: "Modelo de responsabilidade",
    back: "AWS: segurança DA nuvem (DC, hardware, rede). Cliente: segurança NA nuvem (dados, apps, IAM, configs)."
  },
  {
    front: "IAM – porteiro da conta",
    back: "IAM cria usuários, grupos e roles. Regra mental: sempre menor privilégio, dê apenas o que a pessoa/serviço precisa."
  },
  {
    front: "EC2 – servidor coringa",
    back: "Quando a questão fala de controlar SO, instalar pacotes, escolher tipo de instância → provavelmente é EC2."
  },
  {
    front: "S3 – disco infinito",
    back: "Armazena objetos em buckets com 11 noves de durabilidade. Ideal para backups, logs, imagens, estáticos de site."
  },
  {
    front: "Classes de storage S3",
    back: "Frequente → Standard. Acesso raro → IA. Arquivo/backup longo prazo → Glacier. Use a palavra-chave 'acesso' para lembrar."
  },
  {
    front: "RDS – SQL gerenciado",
    back: "Banco relacional gerenciado (MySQL, PostgreSQL, etc.). AWS cuida de patch, backup e replicação multi-AZ."
  },
  {
    front: "DynamoDB – NoSQL turbo",
    back: "Banco NoSQL chave-valor, totalmente gerenciado, latência milissegundos. Use quando ler 'escala massiva' e 'baixa latência'."
  },
  {
    front: "Desacoplamento com SNS/SQS",
    back: "SNS = megafone (pub/sub). SQS = fila organizada. Juntos, conectam serviços de forma assíncrona e tolerante a falhas."
  },
  {
    front: "Auto Scaling + ELB",
    back: "Auto Scaling ajusta quantidade de instâncias; Elastic Load Balancing distribui o tráfego entre elas. Pense em 'escala automática'."
  },
  {
    front: "CloudWatch x CloudTrail",
    back: "CloudWatch = métricas/logs/alarme. CloudTrail = trilha de auditoria de chamadas de API (quem fez o quê e quando)."
  },
  {
    front: "VPC – sua rede na AWS",
    back: "VPC é uma rede virtual isolada. Subnets públicas expõem recursos à internet; privadas não. Use SG e NACL para filtrar tráfego."
  },
  {
    front: "Security Group x NACL",
    back: "SG é firewall stateful de instância (lembra conexões). NACL é firewall stateless de subnet (precisa regra de ida e volta)."
  },
  {
    front: "CloudFront – CDN da prova",
    back: "Se aparecer 'performance global', 'cache perto do usuário', 'reduzir latência', a resposta costuma ser CloudFront."
  },
  {
    front: "KMS – chaves na nuvem",
    back: "AWS KMS gerencia chaves de criptografia para dados em repouso. Pense nele quando ler 'customer-managed keys'."
  },
  {
  front: "Regiões x AZs",
  back: "Região = localização geográfica (ex.: us-east-1). AZ = datacenters dentro da região. Alta disponibilidade = usar múltiplas AZs."
},
{
  front: "Multi-AZ x Multi-Region",
  back: "Multi-AZ protege contra falha de datacenter. Multi-Região protege contra falha da região inteira e melhora latência global."
},
{
  front: "Quando usar Reserved Instances",
  back: "Workloads estáveis, previsíveis, rodando quase 24/7. Pense em 'aplicação sempre ligada' = reserva compensa."
},
{
  front: "Quando usar Spot Instances",
  back: "Jobs flexíveis e tolerantes a interrupção (batch, big data, testes). Se puder parar no meio, use Spot para economizar."
},
{
  front: "Savings Plans na cabeça",
  back: "Compromisso em US$/hora por 1 ou 3 anos, aplicando desconto automático em compute (EC2, Fargate, Lambda)."
},
{
  front: "Well-Architected Framework",
  back: "Cinco pilares: Operacional, Segurança, Confiabilidade, Performance, Otimização de custos. Use isso para responder perguntas de boas práticas."
},
{
  front: "AWS Organizations",
  back: "Gerencia múltiplas contas com políticas centralizadas (SCPs) e faturamento consolidado. Ideal para ambientes corporativos."
},
{
  front: "GuardDuty em 1 frase",
  back: "Radar de ameaças: analisa logs (VPC Flow, CloudTrail, DNS) e alerta sobre atividades suspeitas automaticamente."
},
{
  front: "WAF na mente",
  back: "Firewall de aplicação web. Bloqueia SQL injection, XSS e padrões maliciosos antes de chegar na sua aplicação HTTP/HTTPS."
},
{
  front: "Shield Standard x Advanced",
  back: "Standard = proteção DDoS básica e gratuita. Advanced = proteção avançada + suporte especializado + relatórios detalhados."
},
{
  front: "Elastic Beanstalk para prova",
  back: "Se o enunciado falar 'subir app rapidamente, sem gerenciar infraestrutura', Beanstalk é forte candidato."
},
{
  front: "AWS Lambda – limite mental",
  back: "Pense em funções pequenas, orientadas a evento, cobradas por milissegundo de execução, sem servidor gerenciado."
},
{
  front: "Step Functions",
  back: "Orquestrador visual de fluxos serverless. Junta várias Lambdas e serviços em um fluxo com estados e retries."
},
{
  front: "Amazon EFS",
  back: "Sistema de arquivos elástico e compartilhado para múltiplas EC2. Use quando precisar de NFS gerenciado."
},
{
  front: "Amazon EBS",
  back: "Disco de bloco anexado à EC2. Ideal para SO, bancos de dados e dados que exigem baixa latência de bloco."
},
{
  front: "Amazon FSx",
  back: "Soluções de arquivos específicas (Windows, Lustre, NetApp). Use quando o requisito for um sistema de arquivos compatível legado."
},
{
  front: "Config Rules",
  back: "AWS Config monitora configurações e compara com regras de conformidade. Lembre quando aparecer 'compliance automático'."
},
{
  front: "Trusted Advisor",
  back: "Consultor automático: sugere melhorias de custo, performance, segurança e fault tolerance com base na sua conta."
},
{
  front: "AWS Budgets",
  back: "Cria alertas proativos de custo e uso. Lembre quando a pergunta falar de 'receber e‑mail se estourar X dólares'."
},
{
  front: "Cost Explorer",
  back: "Ferramenta visual para analisar histórico de gastos, identificar picos e serviços mais caros ao longo do tempo."
},{
  front: "Route 53 em 1 frase",
  back: "Serviço de DNS gerenciado. Use quando a questão falar de registrar domínio, resolver nomes ou fazer roteamento inteligente de tráfego."
},
{
  front: "Tipos de roteamento Route 53",
  back: "Simples, Failover, Weighted, Latency, Geolocation, Geoproximity, Multi-Value. Associe sempre a cenários de distribuição de tráfego."
},
{
  front: "Direct Connect",
  back: "Link dedicado entre seu datacenter e a AWS. Use quando a prova falar de baixa latência, conexão privada e throughput previsível."
},
{
  front: "Site‑to‑Site VPN",
  back: "Túnel criptografado via internet entre sua rede on‑premises e a VPC. Mais rápido de configurar que Direct Connect, porém menos estável."
},
{
  front: "Client VPN",
  back: "VPN gerenciada para usuários remotos acessarem recursos na AWS ou on‑premises, como se estivessem na rede interna."
},
{
  front: "Elasticache em 1 ideia",
  back: "Cache em memória (Redis/Memcached) para reduzir latência de leitura. Quando ler 'diminuir carga do banco' e 'resposta mais rápida', lembre dele."
},
{
  front: "Redshift – data warehouse",
  back: "Banco analítico em colunas para BI e relatórios pesados. Ideal para consultar terabytes de dados de forma rápida."
},
{
  front: "Kinesis Streams",
  back: "Processamento contínuo de dados em tempo real (logs, cliques, IoT). Pense em 'streaming de dados' e 'consumidores paralelos'."
},
{
  front: "S3 Lifecycle",
  back: "Regras automáticas para mover ou expirar objetos (ex.: Standard → IA → Glacier). Use para otimizar custo com o tempo."
},
{
  front: "Glacier para a prova",
  back: "Arquivo de longo prazo, acesso eventual. Palavras‑chave: 'backup compliance', 'retenção de anos', 'custo mínimo'."
},
{
  front: "Tagging inteligente",
  back: "Use tags para custo, dono, ambiente (prod/dev). Na prova, tags aparecem como base para relatórios e governança."
},
{
  front: "CloudFormation Stack",
  back: "Conjunto de recursos criado a partir de um template. Pense em 'subir tudo de uma vez' e 'repetir ambiente facilmente'."
},
{
  front: "CodePipeline – esteira CI/CD",
  back: "Orquestra build, teste e deploy automaticamente sempre que há mudança no código. Palavras‑chave: 'automação de entrega'."
},
{
  front: "CodeBuild",
  back: "Serviço gerenciado para compilar, testar e gerar artefatos de build sem precisar manter servidores de CI."
},
{
  front: "CodeDeploy",
  back: "Faz deploy automatizado em EC2, on‑premises ou Lambda, com estratégias como blue/green e rolling updates."
},
{
  front: "S3 Versioning",
  back: "Permite manter múltiplas versões do mesmo objeto. Use quando ler 'proteger contra exclusão acidental' ou 'recuperar versões antigas'."
},
{
  front: "S3 Encryption",
  back: "Server‑side (SSE‑S3, SSE‑KMS, SSE‑C) ou client‑side. Na prova, SSE‑KMS aparece quando o cliente quer controle de chave no KMS."
},
{
  front: "Multi‑Factor Authentication (MFA)",
  back: "Camada extra de segurança (token/app). Lembre para proteger root account, IAM users e operações sensíveis como excluir versões de S3."
},
{
  front: "IAM Roles",
  back: "Identidade temporária para serviços e usuários federados. Pense em ‘EC2 acessar S3 sem chave hardcoded’ → role anexada à instância."
},
{
  front: "Cognito – identidade de usuários",
  back: "Gerencia login de usuários finais (apps web/mobile) com signup, login social e integração com IAM via identity pools."
}
,
  {
    front: "Estratégia para a prova",
    back: "Leia a pergunta procurando pistas de serviço (palavras-chave). Elimine duas erradas, depois escolha a mais alinhada ao benefício de nuvem."
  }
];
