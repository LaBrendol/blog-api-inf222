const db = require('../models/database');

exports.getAllArticles = (req, res) => {
    db.all("SELECT * FROM articles", [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return ;
        }
        res.json({ articles: rows });
    });
};

exports.createArticle = (req, res) => {
    
    const { titre, auteur, contenu, tags , categorie } = req.body;

    if (!titre || !auteur || !categorie) {
        return res.status(400).json({ error: "le titre , l'auteur et la categorie sont obligatoire et ne peuvent pas etre vide." });
    }

    const date = new Date().toISOString().split('T')[0];

    const sql = `INSERT INTO articles (titre, auteur, date, contenu, tags, categorie) VALUES (?, ?, ?, ?, ?, ?)`;
    const params = [titre, auteur, date, contenu, tags, categorie];

    db.run(sql, params, function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: "Article créé avec succès !",
            id: this.lastID
        });
        
    });
};


exports.getArticleById = (req, res) => {
    const {id} = req.params;
    db.get("SELECT * FROM articles WHERE id = ?", [id], (err, row) => {

        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (!row) {
            return res.status(404).json({ error: "Article non trouvé" });
        }
        res.json(row);
    });
};        

exports.updateArticle = (req, res) => {
    const { id } = req.params;
    const { titre, categorie, auteur } = req.body;
    const sql = 'UPDATE articles SET titre = ?, categorie = ?, auteur = ? WHERE id = ?';
    
    db.run(sql, [titre, categorie, auteur, id], function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: "Article mis à jour avec succès", id: id });
    });
};

exports.deleteArticle = (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM articles WHERE id = ?';
    
    db.run(sql, id, function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: "Article supprimé avec succès", deletedId: id });
    });
};

exports.searchArticles = (req, res) => {
    const { q } = req.query; 
    
    const sql = "SELECT * FROM articles WHERE LOWER(titre) LIKE LOWER(?)";
    const params = [`%${q}%`]; 

    db.all(sql, params, (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ articles: rows });
    });
};