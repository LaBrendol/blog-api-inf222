const express = require('express');
const app = express();
const PORT = 3000;
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: ' blog d\'API sur les articles ',
            version: '1.0.0',
            description: 'Documentation de mon API de blog pour le tp INF222',
        },
        servers: [{ url: 'http://localhost:3000' }],
    },
    apis: ['./src/routes/*.js'],
};  

const swaggerDocs = swaggerJsdoc(swaggerOptions);

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        message: "API blog INF 222 operationnelle !",
        statut: "success"
    });

});

const articleRoutes = require('./routes/articleRoutes');
app.use('/api', articleRoutes);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

app.listen(PORT, () => {
    console.log(`serveur disponible sur: http://localhost:${PORT}`);
});

