const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Caminho do arquivo do banco de dados
const dbPath = path.resolve(__dirname, '../config/database.db');

// Criar/abrir a conexão com o banco
const db = new sqlite3.Database(dbPath, (erro) => {
  if (erro) {
    console.error('❌ Erro ao conectar:', erro);
  } else {
    console.log('✅ Conectado ao SQLite!');
  }
});

// Criar a tabela se não existir
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS clientes (
      id        INTEGER PRIMARY KEY AUTOINCREMENT,
      nome      VARCHAR(100) NOT NULL,
      cpf       VARCHAR(14)  NOT NULL UNIQUE,
      email     VARCHAR(100) NOT NULL,
      telefone  VARCHAR(20),
      endereco  TEXT
    )
  `, (erro) => {
    if (erro) {
      console.error('❌ Erro ao criar tabela clientes:', erro);
    } else {
      console.log('✅ Tabela clientes verificada/criada');
    }
  });
});

// Exportar o objeto 'db'
module.exports = db;
