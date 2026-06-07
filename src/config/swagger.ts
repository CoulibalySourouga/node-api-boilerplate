import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Node API Boilerplate',
      version: '1.0.0',
      description: 'A production-ready Node.js REST API with JWT Auth, Prisma, PostgreSQL & AI integration',
    },
    servers: [
      { url: 'http://localhost:3000', description: 'Development server' },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
  apis: ['./src/**/*.routes.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);