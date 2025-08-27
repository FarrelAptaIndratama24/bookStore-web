import express from "express";

import {
  getBook,
  addBook,
  getBookById,
  updateBook,
  deleteBook,
} from "../controllers/DataController.js";

const route = express.Router();

route.get("/book", getBook);
route.get("/book/:id", getBookById);
route.post("/book", addBook);
route.patch("/book/:id", updateBook);
route.delete("/book/:id", deleteBook);

export default route;
