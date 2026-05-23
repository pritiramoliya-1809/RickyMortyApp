import { open } from 'react-native-quick-sqlite';

export const db = open({
  name: 'rickmorty.db',
});

export const initializeDatabase = () => {
  db.execute(`
    CREATE TABLE IF NOT EXISTS favourites (
      id INTEGER PRIMARY KEY NOT NULL
    )
  `);
};