import { Sequelize } from "sequelize";
import db from "../config/db.js";

const { DataTypes } = Sequelize;

// const user = db.define(
//   "user"
//   {
//     username: {
//       type: DataTypes.STRING
//     },

// })

const Book = db.define(
  "buku",
  {
    judul: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    penulis: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    penerbit: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    harga: {
      type: DataTypes.FLOAT, // bisa juga DECIMAL
      allowNull: false,
    },
    stok: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    jumlahHalaman: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    freezeTableName: true,
  }
);

export default Book;

// Sinkronisasi tabel
(async () => {
  await db.sync({ alter: true });
})();
