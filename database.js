const sqlite3 = require ('sqlite3').verbose();
const path = require('path');

const dbpath = path.resolve(__dirname, '../..blog.db');
const db = new sqlite3.Database(dbpath, (err) => {
    if (err){
        console.error("erreur de connexion : " + err.message);
    } else {
        console.log("connecte a la base de donnees SQLite:", dbpath);
    }
});

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS articles (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titre TEXT NOT NULL,
        auteur TEXT NOT NULL,
        date TEXT,
        contenu TEXT,
        tags TEXT,
        categorie TEXT
    )`);

});

module.exports = db;