import * as SQLite from 'expo-sqlite';


const db = SQLite.openDatabaseSync('journal_voyage_v3.db');

export const initDB = async () => {
  try {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nom TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        mot_de_passe TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS voyages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        lieu TEXT NOT NULL,
        description TEXT NOT NULL,
        date TEXT NOT NULL,
        images TEXT
      );
    `);
   
    try{
          await db.execAsync(`ALTER TABLE voyages ADD COLUMN pays TEXT DEFAULT '';`);
    }catch(e){}


        } catch (error) {
    throw error;
  }
};

// ─── AUTH ──────────────────────────────────────────────────────────────────

// Ajouter un utilisateur
export const addUser = async (nom, email, mot_de_passe) => {
  try {
    const result = await db.runAsync(
      'INSERT INTO users (nom, email, mot_de_passe) VALUES (?, ?, ?);',
      [nom, email, mot_de_passe]
    );
    return result;
  } catch (error) {
    throw error;
  }
};

// Récupérer un utilisateur par email
export const getUserByEmail = async (email) => {
  try {
    const result = await db.getFirstAsync(
      'SELECT * FROM users WHERE email = ?;',
      [email]
    );
    return result || null;
  } catch (error) {
    throw error;
  }
};

// ─── VOYAGES ───────────────────────────────────────────────────────────────

// Récupérer les voyages d'un utilisateur avec le  filtre par user_id
export const getVoyages = async (userId) => {
  try {
    const result = await db.getAllAsync(
      'SELECT * FROM voyages WHERE user_id = ? ORDER BY id DESC;',
      [userId]
    );
    const rows = result.map(row => ({
      ...row,

      images: row.images ? JSON.parse(row.images) : [], // remplace juste images
    
    }));
 
    return rows;
  } catch (error) {
    throw error;
  }
};

// Ajouter un voyage — accepte userId en premier paramètre
export const addVoyage = async (userId, lieu, description, date, images,pays) => {
  try {
    const result = await db.runAsync(
      'INSERT INTO voyages (user_id, lieu, description, date, images) VALUES (?, ?, ?, ?, ?,?);',
      [userId, lieu, description, date, JSON.stringify(images),pays]
          // JSON.stringify → convertit le tableau images en string
    );
    return result;
  } catch (error) {
    throw error;
  }
};

// Modifier un voyage existant
export const updateVoyage = async (id, lieu, description, date, images,pays) => {
  try {
    const result = await db.runAsync(
      'UPDATE voyages SET lieu = ?,pays=?, description = ?, date = ?, images = ? WHERE id = ?;',
      [lieu,pays, description, date, JSON.stringify(images), id]
    );
    return result;
  } catch (error) {
    throw error;
  }
};

// Supprimer un voyage
export const deleteVoyage = async (id) => {
  try {
    const result = await db.runAsync(
      'DELETE FROM voyages WHERE id = ?;',
      [id]
    );
    return result;
  } catch (error) {
    throw error;
  }
};