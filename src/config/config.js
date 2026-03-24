const sqlite3 = require('sqlite3').verbose();

const path = require('path');

//Caminho do arquivo do banco de dados
//_dirmane = diretório atual do arquivo

const dbPath = path.resolve(__dirname, './database.db');
//Criar/abrir a conexão com o banco

const db = new sqlite3.Database(dbPath, (erro) => {
    if (erro) {
        console.error('Erro ao conectar.', erro);
    } else {
        console.log('Conectado ao SQLite');
    }
});