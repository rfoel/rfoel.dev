<p class="lede">Em novembro, todos os meus projetos rodaram na AWS por US$ 6,13: site, API, banco, email e arquivos de seis domínios. Metade disso é a taxa fixa do DNS. Não pago Vercel, Railway, Render, Supabase, Resend nem SendGrid. Este post mostra a fatura linha por linha, a stack que se repete em todo projeto e por que ficou fácil montar isso com infraestrutura como código e IA.</p>

Quem começa um projeto hoje costuma juntar uma plataforma de deploy, um banco gerenciado e um serviço de email. Cada um tem um plano grátis, e cada plano grátis tem um degrau: quando o projeto passa do limite, a conta pula para uns US$ 20 por mês. Três serviços, três degraus.

A AWS cobra por uso desde a primeira requisição, sem plano e sem degrau. Para projeto pequeno, esse uso dá centavos.

## A fatura de novembro

A conta tem saci.cc, Pegada, Retrucada, Kaitenmate, Gatobu, este site e alguns projetos menores. Hoje são 18 distribuições do CloudFront, 11 APIs e 14 tabelas. A fatura de novembro, em dólares:

| Serviço                                | O que rodou                                   | Custo    |
| -------------------------------------- | --------------------------------------------- | -------- |
| Route 53                               | 6 zonas de DNS e 151 mil consultas            | 3,06     |
| S3                                     | arquivos e 163 mil gravações                  | 1,32     |
| SES                                    | 5.372 emails recebidos, menos de 100 enviados | 0,56     |
| API Gateway                            | 419 mil requisições                           | 0,45     |
| DynamoDB                               | 378 mil escritas e 572 mil leituras           | 0,38     |
| CloudFront                             | 18 sites, pouco mais de 1 GB de tráfego       | 0,28     |
| Cost Explorer                          | 5 consultas à fatura pela API                 | 0,05     |
| Lambda                                 | 63 mil GB-segundo, dentro da franquia         | 0,02     |
| **Total** (as linhas são arredondadas) |                                               | **6,13** |

Duas coisas ficam fora desse total, porque existiriam em qualquer lugar: o registro de um domínio (US$ 16 naquele mês) e o imposto (US$ 3,48). Com elas, a fatura fechou em US$ 25,61.

Os meses anteriores, na mesma conta:

| Mês      | Uso, sem domínio e imposto |
| -------- | -------------------------- |
| Setembro | US$ 1,40                   |
| Outubro  | US$ 1,98                   |
| Novembro | US$ 6,13                   |

O salto de novembro tem dois motivos. As zonas de DNS passaram de 2 para 6, porque lancei projetos com domínio próprio, e cada zona custa US$ 0,50 por mês. O resto é uso: as requisições na API foram de 68 mil para 419 mil, e a conta delas subiu de 7 para 45 centavos.

Meu tráfego é baixo, e é esse o ponto. A maioria dos projetos passa a vida inteira com tráfego baixo, e não faz sentido pagar US$ 20 por mês por algo que usa 40 centavos.

## A stack

Todo projeto meu usa as mesmas peças:

| Peça     | Serviço              | Quanto custa                                                                       |
| -------- | -------------------- | ---------------------------------------------------------------------------------- |
| Site     | S3 + CloudFront      | 1 TB de tráfego e 10 milhões de requisições por mês de graça, para sempre          |
| Código   | Lambda               | 1 milhão de requisições e 400 mil GB-segundo por mês de graça, para sempre         |
| API      | API Gateway (HTTP)   | US$ 1,00 por milhão de requisições                                                 |
| Banco    | DynamoDB sob demanda | US$ 0,625 por milhão de escritas, US$ 0,125 por milhão de leituras, 25 GB de graça |
| Email    | SES                  | US$ 0,10 por mil emails, enviados ou recebidos                                     |
| Arquivos | S3                   | US$ 0,023 por GB por mês                                                           |
| DNS      | Route 53             | US$ 0,50 por zona por mês                                                          |

Os preços são da região us-east-1. Em São Paulo (sa-east-1) quase tudo custa uns 50% a mais, o que ainda dá centavos.

Nada disso fica ligado esperando. Sem visita, a Lambda não roda, o DynamoDB não cobra e o projeto não é pausado por inatividade. O único custo fixo da lista é a zona de DNS.

Vale notar que parte do que se paga nas plataformas é esta mesma infraestrutura com outra embalagem: as funções da Vercel rodam em Lambda, e o Resend entrega pelo SES.

## Um arquivo descreve tudo

Eu uso [SST](https://sst.dev). A infraestrutura inteira de um projeto cabe num arquivo, e o deploy é um comando. Um projeto com site, API, banco e email fica assim:

```ts
export default $config({
  app(input) {
    return {
      name: "meu-app",
      home: "aws",
      removal: input?.stage === "production" ? "retain" : "remove",
      protect: input?.stage === "production",
    };
  },
  async run() {
    const table = new sst.aws.Dynamo("Table", {
      fields: { pk: "string", sk: "string" },
      primaryIndex: { hashKey: "pk", rangeKey: "sk" },
      ttl: "expiresAt",
    });

    const email = new sst.aws.Email("Email", { sender: "meu-app.com" });

    const api = new sst.aws.ApiGatewayV2("Api", { domain: "api.meu-app.com" });
    api.route("$default", {
      handler: "server/lambda.handler",
      link: [table, email],
    });

    new sst.aws.StaticSite("Web", {
      build: { command: "pnpm build", output: "dist" },
      domain: { name: "meu-app.com", redirects: ["www.meu-app.com"] },
      environment: { VITE_API_URL: api.url },
    });
  },
});
```

Com `npx sst deploy --stage production`, o SST cria a tabela, verifica o domínio no SES, emite os certificados, aponta o DNS e publica o site. O `link` dá à Lambda a permissão de usar a tabela e o email, e só eles.

O deploy roda no GitHub Actions sem nenhuma chave guardada. Escrevi o passo a passo em [Deploy na AWS pelo GitHub Actions com OIDC](/blog/deploy-github-actions-oidc/).

## Onde a IA entra

A AWS sempre foi barata assim. O que afastava as pessoas era a curva: IAM, certificados, regras de DNS, modelar dados no DynamoDB. As plataformas cobram para esconder essa parte.

Hoje um agente de IA faz essa parte, e a infraestrutura como código é o que torna isso possível. O agente não clica em console: ele lê o `sst.config.ts`, entende o projeto inteiro e muda o que precisa. Eu uso para quase tudo:

- **Escrever a infraestrutura.** Descrevo o que quero ("recebe email neste domínio e guarda o anexo por 7 dias") e reviso o arquivo que volta.
- **Fazer deploy e ler os logs.** Com o AWS CLI na máquina, o agente acha o erro no log da Lambda sem eu abrir o console.
- **Modelar o DynamoDB.** A parte que mais assusta quem vem do SQL. O agente propõe as chaves a partir das consultas que a tela faz.
- **Olhar a fatura.** Os números deste post saíram de consultas do agente ao Cost Explorer. Cada consulta custa um centavo: os US$ 0,05 da tabela lá em cima são cinco delas.

Continuo lendo o que vai para produção. O `protect` e o `retain` no exemplo existem para um deploy errado não apagar uma tabela.

## O que saiu do esperado

Só uma linha da fatura me surpreendeu: o S3. Um projeto salvava o JSON de uma API de tempos em tempos, um arquivo por vez. No S3, guardar é barato e gravar é a operação cara: US$ 0,005 por mil gravações. Foram 163 mil gravações em novembro, 91 centavos, a maior linha de uso da conta.

Não é dinheiro, mas é o tipo de coisa que cresce sem avisar. Com o detalhe por tipo de uso, deu para achar em uma consulta.

## Antes de copiar

- **A AWS não tem teto de gasto.** Um laço errado gasta até alguém perceber. Crie um orçamento com alerta por email antes do primeiro deploy.
- **O SES começa em sandbox.** Conta nova só envia para endereços verificados, até você pedir a liberação.
- **Conta nova começa com créditos e prazo.** Desde julho de 2025, a conta nova entra num plano gratuito com data para acabar. Para o projeto ficar no ar, passe para o plano pago. As franquias permanentes continuam valendo nele.
- **A primeira requisição demora mais.** Depois de um tempo parada, a Lambda leva algumas centenas de milissegundos a mais para responder.

## Quando não serve

- **Banco relacional.** Se o projeto precisa de Postgres, a conta muda: um banco ligado o tempo todo tem custo fixo.
- **Servidor ligado o tempo todo.** Tarefas longas e processos que não podem parar não cabem numa Lambda, que roda no máximo 15 minutos.
- **Time que não quer cuidar de infraestrutura.** Preview por pull request e painel pronto têm valor. Se alguém paga por isso com gosto, tudo bem.

A maioria dos projetos não está em nenhum desses casos. Um site, uma API, uma tabela e um email de login resolvem muita coisa.

## Para comparar

Os pisos das plataformas, em dezembro de 2026:

- **Vercel Pro:** US$ 20 por mês. O plano grátis não vale para uso comercial.
- **Railway:** US$ 5 por mês no Hobby, US$ 20 no Pro.
- **Render:** o serviço grátis desliga depois de 15 minutos sem tráfego e leva cerca de um minuto para voltar.
- **SendGrid:** não tem mais plano grátis. O primeiro plano custa US$ 19,95 por mês.

Nenhum deles é caro para um produto que fatura. O problema é pagar o piso de cada um por projetos que ainda não têm usuário.

## Resumo

- Seis domínios, com site, API, banco, email e arquivos, por US$ 6,13 em novembro. US$ 3 são zonas de DNS.
- A stack é sempre a mesma: S3 e CloudFront, Lambda, API Gateway, DynamoDB e SES.
- Um arquivo do SST descreve tudo, e um agente de IA escreve e mantém esse arquivo.
- O risco é a falta de teto de gasto. Um alerta de orçamento resolve.

Sai quase de graça até o projeto ter usuários de verdade. E esse é o problema que todo mundo quer ter.
