import swaggerJSDoc from 'swagger-jsdoc'

export const swaggerSpec = swaggerJSDoc({
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'GoDutch API',
            version: '1.0.0',
            description: 'API documentation for GoDutch',
        }
    },
    apis: ['./src/routes/*.ts'],

})