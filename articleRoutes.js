const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleControllers');
const swaggerJSDoc = require('swagger-jsdoc');


/**
 * @swagger
 * /api/articles:
 *   post:
 *     summary: Créer un nouvel article
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titre:
 *                 type: string
 *               auteur:
 *                 type: string
 *               date:
 *                 type: string
 *               contenu:
 *                 type: string
 *               tags:
 *                 type: string
 *               categorie:
 *                 type: string
 * 
 *     responses:
 *       201:
 *         description:creation reussie
 *       400:
 *         descrition:champs manquant              
*/

/** 
 * @swagger
 * /api/articles:
 *  get:
 *    summary: Récupérer tous les articles
 *    responses:
 *      200:
 *        description: Liste de tous articles du blog
*/

/**
 * @swagger
 * /api/articles/{id}:
 *  get:
 *    summary: Récupérer un seul article par son ID
 *    parameters:
 *      - in: path
 *        name: id
 *        required: true
 *        schema:
 *          type: integer
 *    responses:
 *      201:
 *        description: details de l'article trouver
 *      404:
 *        description: Article non trouvé
*/

/**
 * @swagger
 * /api/articles/{id}:
 *  put:
 *    summary: Modifier un article existant
 *    parameters:
 *      - in: path
 *        name: id
 *        required: true
 *        schema:
 *          type: integer
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            type: object
 *            properties:
 *              titre:
 *                type: string
 *              auteur:
 *                type: string
 *              date:
 *                type: string
 *              categorie:
 *                type: string
 *    responses:
 *      200:
 *        description: Article modifié
 *      404:
 *        description: Article non trouvé
*/

/**
 * @swagger
 * /api/articles/{id}:
 *  delete:
 *    summary: Supprimer un article par son ID
 *    parameters:
 *      - in: path
 *        name: id
 *        required: true
 *        schema:
 *          type: integer
 *    responses:
 *      200:
 *        description: Article supprimer avec succes
 *      404:
 *        description: Article non trouvé
*/

/**
 * @swagger
 * /api/articles/search:
 *   get:
 *     summary: Rechercher des articles par titre
 *     parameters:
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *         description: Le mot-clé à rechercher dans le titre
 *     responses:
 *       200:
 *         description: Liste des articles correspondants
 *       500:
 *         description: Erreur serveur
*/

router.get('/articles', articleController.getAllArticles);
router.post('/articles', articleController.createArticle);
router.get('/articles/search', articleController.searchArticles);
router.get('/articles/:id', articleController.getArticleById);
router.put('/articles/:id', articleController.updateArticle);
router.delete('/articles/:id', articleController.deleteArticle);

module.exports = router;