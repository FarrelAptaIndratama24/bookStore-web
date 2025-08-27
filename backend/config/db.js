import { Sequelize } from "sequelize";

const db = new Sequelize("toko_buku", "root", "", {
  host: "localhost",
  dialect: "mysql",
});

export default db;
