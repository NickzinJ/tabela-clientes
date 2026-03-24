// Importar a conexão com o banco de dados
const db = require('../config/database');

// ============================================================
// FUNÇÃO: listarTodos
// DESCRIÇÃO: Retorna todos os clientes do banco
// RETORNO: Promise que resolve com array de clientes
// ============================================================
function listarTodos() {
  return new Promise((resolve, reject) => {
    // SQL: SELECT busca todos os registros da tabela clientes
    const sql = 'SELECT * FROM clientes';
    
    db.all(sql, [], (erro, linhas) => {
      if (erro) {
        reject(erro);
      } else {
        resolve(linhas);
      }
    });
  });
}

// ============================================================
// FUNÇÃO: buscarPorId
// DESCRIÇÃO: Busca um cliente específico pelo ID
// PARÂMETRO: id (número) - identificador do cliente
// RETORNO: Promise que resolve com o cliente ou undefined
// ============================================================
function buscarPorId(id) {
  return new Promise((resolve, reject) => {
    const sql = 'SELECT * FROM clientes WHERE id = ?';
    
    db.get(sql, [id], (erro, linha) => {
      if (erro) {
        reject(erro);
      } else {
        resolve(linha);
      }
    });
  });
}

// ============================================================
// FUNÇÃO: criar
// DESCRIÇÃO: Insere um novo cliente no banco
// PARÂMETRO: dados (objeto) - contém nome, cpf, email, telefone, endereco
// RETORNO: Promise que resolve com o cliente criado (com ID)
// ============================================================
function criar(dados) {
  return new Promise((resolve, reject) => {
    // Desestruturar os novos campos de cliente
    const { nome, cpf, email, telefone, endereco } = dados;
    
    const sql = `
      INSERT INTO clientes (nome, cpf, email, telefone, endereco)
      VALUES (?, ?, ?, ?, ?)
    `;
    
    db.run(sql, [nome, cpf, email, telefone, endereco], function(erro) {
      if (erro) {
        reject(erro);
      } else {
        // Retorna o objeto completo com o ID gerado pelo SQLite
        resolve({
          id: this.lastID,
          nome,
          cpf,
          email,
          telefone,
          endereco
        });
      }
    });
  });
}

// ============================================================
// FUNÇÃO: atualizar
// DESCRIÇÃO: Atualiza todos os dados de um cliente
// PARÂMETROS:
//   - id (número): identificador do cliente
//   - dados (objeto): novos dados (nome, cpf, email, etc)
// RETORNO: Promise com cliente atualizado ou null
// ============================================================
function atualizar(id, dados) {
  return new Promise((resolve, reject) => {
    const { nome, cpf, email, telefone, endereco } = dados;
    
    const sql = `
      UPDATE clientes 
      SET nome = ?, cpf = ?, email = ?, telefone = ?, endereco = ?
      WHERE id = ?
    `;
    
    db.run(sql, [nome, cpf, email, telefone, endereco, id], function(erro) {
      if (erro) {
        reject(erro);
      } else if (this.changes === 0) {
        resolve(null); // Cliente não encontrado
      } else {
        resolve({ id, nome, cpf, email, telefone, endereco });
      }
    });
  });
}

// ============================================================
// FUNÇÃO: deletar
// DESCRIÇÃO: Remove um cliente do banco
// PARÂMETRO: id (número) - identificador do cliente
// RETORNO: Promise com true (sucesso) ou false (não encontrado)
// ============================================================
function deletar(id) {
  return new Promise((resolve, reject) => {
    const sql = 'DELETE FROM clientes WHERE id = ?';
    
    db.run(sql, [id], function(erro) {
      if (erro) {
        reject(erro);
      } else {
        resolve(this.changes > 0);
      }
    });
  });
}

// ============================================================
// FUNÇÃO: buscarPorCategoria (Adaptada para buscar por Nome ou CPF)
// DESCRIÇÃO: Busca clientes por parte do nome ou CPF
// PARÂMETRO: termo (string)
// RETORNO: Promise com array de clientes
// ============================================================
function buscarPorCategoria(termo) {
  return new Promise((resolve, reject) => {
    // Adaptado para buscar no nome ou no CPF
    const sql = 'SELECT * FROM clientes WHERE nome LIKE ? OR cpf LIKE ?';
    
    db.all(sql, [`%${termo}%`, `%${termo}%`], (erro, linhas) => {
      if (erro) {
        reject(erro);
      } else {
        resolve(linhas);
      }
    });
  });
}

// ============================================================
// EXPORTAR TODAS AS FUNÇÕES
// ============================================================
module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  buscarPorCategoria
};
