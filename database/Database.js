import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('cidade.db');

export const createTable = () => {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS problemas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tipo TEXT,
      local TEXT,
      descricao TEXT
    );
  `);
};

export const insertProblema = (tipo, local, descricao) => {
  db.runSync(
    'INSERT INTO problemas (tipo, local, descricao) VALUES (?, ?, ?)',
    [tipo, local, descricao]
  );
};

export const getProblemas = (setDados) => {
  const result = db.getAllSync('SELECT * FROM problemas');
  setDados(result);
};

export const deleteProblema = (id) => {
  db.runSync('DELETE FROM problemas WHERE id = ?', [id]);
};
export const updateProblema = (id, tipo, local, descricao) => {
  db.runSync(
    'UPDATE problemas SET tipo=?, local=?, descricao=? WHERE id=?',
    [tipo, local, descricao, id]
  );
};
