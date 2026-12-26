/// <reference path="./.sst/platform/config.d.ts" />

// Conta pessoal (perfil "default"). O app vive em us-east-1 desde o primeiro deploy, então a
// região fica fixa aqui: sem ela, cada máquina usaria a região do próprio perfil.
export default $config({
  app(input) {
    return {
      name: "rfoel",
      removal: input?.stage === "production" ? ("retain" as const) : ("remove" as const),
      protect: ["production"].includes(input?.stage),
      home: "aws" as const,
      providers: {
        // no GitHub Actions as credenciais vêm do OIDC (DeployRole), não do perfil
        aws: {
          // a versão que o app já usa (o tipo do SST pede uma quando o provider tem opções)
          version: "7.20.0",
          region: "us-east-1" as const,
          profile: process.env.GITHUB_ACTIONS ? undefined : "default",
        },
      },
    };
  },
  async run() {
    const isProd = $app.stage === "production";

    // Os posts do blog (um .md por post), para a função do CloudFront saber quais endereços
    // existem. Lidos da pasta, e não importando o posts.ts: importar ele muda o código que o SST
    // empacota com os seus providers e faz o deploy recriar os registros de DNS do domínio.
    const { readdirSync } = await import("node:fs");
    const slugs = readdirSync("apps/website/src/blog/posts")
      .filter((file) => file.endsWith(".md"))
      .map((file) => file.slice(0, -".md".length));
    const { notFoundEdge } = await import("./infra/not-found.ts");
    const notFound = notFoundEdge(slugs);

    const site = new sst.aws.StaticSite("Website", {
      path: "apps/website",
      build: {
        command: "vp run build",
        output: "dist",
      },
      // Endereço que não existe: a 404.html (prerender.mjs, com noindex). É o indexPage, e não o
      // errorPage: sem Router, o CloudFront busca a página de erro na origem fixa da distribuição,
      // que no SST é só um placeholder, e responde 502. O status 404 e os endereços dentro de
      // /blog, que o SST manda direto para o S3, ficam com as funções abaixo (infra/not-found.ts).
      indexPage: "404.html",
      edge: {
        viewerRequest: { injection: notFound.request },
        viewerResponse: { injection: notFound.response },
      },
      domain: isProd ? "rfoel.dev" : undefined,
    });

    // play.rfoel.dev: o hub dos jogos sem domínio próprio (apps/play) e o roteador que cada jogo usa.
    // Cada jogo fica no seu repositório (remanso, kaitenmate, gatobu, arado) e publica sozinho a sua pasta,
    // com uma rota neste roteador; o id dele sai no parâmetro /play/router, em sa-east-1, onde os
    // jogos moram. Jogo novo: a rota no sst.config.ts dele e um cartão no apps/play/index.html.
    const play = new sst.aws.Router("Play", {
      domain: isProd ? "play.rfoel.dev" : undefined,
    });
    new sst.aws.StaticSite("PlayHub", {
      path: "apps/play",
      build: { command: "vp run build", output: "dist" },
      // indexPage, e não errorPage, pelo mesmo motivo do Website: no roteador a errorPage não funciona
      indexPage: "404.html",
      router: { instance: play },
    });
    if (isProd) {
      new aws.ssm.Parameter("PlayRouterId", {
        name: "/play/router",
        type: "String",
        value: play.distributionID,
        region: "sa-east-1",
      });
    }

    // O Release (.github/workflows/release.yml) faz o deploy de produção com este papel. O SST cria e
    // muda todo tipo de recurso (papéis do IAM inclusive), então ele tem AdministratorAccess; quem
    // protege é a confiança: só jobs no environment "production" do repositório.
    // O provedor OIDC do GitHub já existe na conta (criado pelo saci.cc), então só é procurado.
    let deployRole: aws.iam.Role | undefined;
    if (isProd) {
      const github = aws.iam.getOpenIdConnectProviderOutput({
        url: "https://token.actions.githubusercontent.com",
      });
      deployRole = new aws.iam.Role("DeployRole", {
        description:
          "rfoel.dev production deploys (GitHub Actions, rfoel/rfoel.dev, production environment)",
        maxSessionDuration: 3600,
        assumeRolePolicy: github.arn.apply((arn) =>
          JSON.stringify({
            Version: "2012-10-17",
            Statement: [
              {
                Effect: "Allow",
                Principal: { Federated: arn },
                Action: "sts:AssumeRoleWithWebIdentity",
                Condition: {
                  StringEquals: {
                    "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
                    // sujeito imutável do GitHub (dono e repositório com os ids numéricos); com
                    // environment, o sujeito leva o environment e não a branch
                    "token.actions.githubusercontent.com:sub":
                      "repo:rfoel@19496473/rfoel.dev@1185670554:environment:production",
                  },
                },
              },
            ],
          }),
        ),
      });
      new aws.iam.RolePolicyAttachment("DeployAdmin", {
        role: deployRole.name,
        policyArn: "arn:aws:iam::aws:policy/AdministratorAccess",
      });
    }

    return {
      url: site.url,
      play: play.url,
      // Para a variável AWS_DEPLOY_ROLE no GitHub (release.yml)
      deployRole: deployRole?.arn,
    };
  },
});
