import swaggerJsdoc from "swagger-jsdoc";

export const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API Usuários - UC13 | TDS 242N",
      version: "1.0.0",
      description: `
API RESTful desenvolvida na Unidade Curricular 13 (UC13) do curso Técnico em Desenvolvimento de Sistemas – Turma 242N.

Esta aplicação tem como finalidade demonstrar, de forma prática e arquiteturalmente organizada, a construção de uma API utilizando Node.js com TypeScript, seguindo o padrão MVC (Model-View-Controller) e aplicando boas práticas de desenvolvimento backend.

A API realiza operações de gerenciamento de usuários (CRUD), integrando-se a um banco de dados MySQL por meio do ORM TypeORM, garantindo abstração da camada de persistência, organização das entidades e mapeamento objeto-relacional eficiente.

Tecnologias e conceitos aplicados:
• Node.js – ambiente de execução JavaScript no servidor  
• TypeScript – tipagem estática e maior robustez no código  
• Express – framework para criação de APIs REST  
• TypeORM – ORM para mapeamento objeto-relacional  
• MySQL – sistema de gerenciamento de banco de dados relacional  
• dotenv – gerenciamento de variáveis de ambiente  
• Swagger (OpenAPI 3.0) – documentação interativa da API  

A aplicação demonstra:
• Estruturação em camadas (Routes, Controllers, Services, Entities, Database)
• Separação de responsabilidades
• Integração com banco relacional
• Padrões REST
• Documentação padronizada com OpenAPI

Este projeto possui caráter didático e profissional, servindo como base para aplicações backend escaláveis e organizadas.
`,
    },
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
  },
  apis: ["./src/routes/*.ts"],
});