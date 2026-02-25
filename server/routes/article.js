const express = require('express');
const ArticleController = require('../controllers/article');
const { authRequired, roleRequired } = require('../utils/auth');

class ArticleRouter {
    constructor() {
        this.router = express.Router();
        this.controller = ArticleController;
        this.initRoutes();
    }

    initRoutes() {
        this.router.get('/', (req, res) => this.controller.getAllArticles(req, res));
        this.router.get('/create-article', authRequired, roleRequired('admin'), this.controller.showCreateForm);
        this.router.get('/article/edit/:id', authRequired, roleRequired('admin'), this.controller.showEditForm);
        this.router.get('/article/delete/:id', authRequired, roleRequired('admin'),this.controller.showDeleteForm);
        this.router.post('/article/create', authRequired, roleRequired('admin'), this.controller.createNewArticle);
        this.router.put('/article/edit/:id', authRequired, roleRequired('admin'), this.controller.updateArticle);
        this.router.delete('/article/delete/:id', authRequired, roleRequired('admin'), this.controller.deleteArticle);
        this.router.get('/article/:slug', (req, res) => this.controller.getArticleBySlug(req, res));
        this.router.get('/author/:authorId', (req, res) => this.controller.getArticlesByAuthor(req, res));
    }

    getRouter() {
        return this.router;
    }
}

module.exports = new ArticleRouter().getRouter();