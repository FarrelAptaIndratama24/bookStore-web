import book from "../models/DataModel.js";

// export const login = async (req,res) => {

// }

export const getBook = async (req, res) => {
  console.log("mengambil book.....");
  try {
    const response = await book.findAll();
    res.status(200).json(response);
  } catch (error) {
    res.status(404).json({ msg: "book tidak ditemukan" });
  }
};

export const getBookById = async (req, res) => {
  console.log("mencari buku...");
  try {
    const response = await book.findOne({
      where: {
        id: req.params.id,
      },
    });

    // Cek jika buku tidak ditemukan
    if (!response) {
      return res.status(404).json({ msg: "Buku tidak ditemukan" });
    }

    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({
      msg: "Terjadi kesalahan saat mencari buku",
      error: error.message,
    });
  }
};

export const addBook = async (req, res) => {
  try {
    const newData = await book.create(req.body);
    res.status(201).json({
      msg: "Buku berhasil ditambahkan",
      data: newData,
    });
  } catch (error) {
    res
      .status(500)
      .json({ msg: "gagal menambahkan buku", error: error.message });
  }
};

export const updateBook = async (req, res) => {
  try {
    // Cek apakah buku dengan ID tersebut ada
    const existingBook = await book.findOne({
      where: {
        id: req.params.id,
      },
    });

    //validasi
    if (!existingBook) {
      return res.status(404).json({ msg: "Buku tidak ditemukan" });
    }

    // Update buku
    await book.update(req.body, {
      where: {
        id: req.params.id,
      },
    });

    // Ambil data buku yang sudah diupdate untuk response
    const updatedBook = await book.findOne({
      where: {
        id: req.params.id,
      },
    });

    res.status(200).json({
      msg: "Buku berhasil diupdate",
      data: updatedBook,
    });
  } catch (error) {
    res.status(500).json({
      msg: "Gagal mengupdate buku",
      error: error.message,
    });
  }
};

export const deleteBook = async (req, res) => {
  try {
    const existingBook = await book.findOne({
      where: {
        id: req.params.id,
      },
    });

    if (!existingBook) {
      return res.status(404).json({ msg: "buku tidak ditemukan" });
    }

    await book.destroy({
      where: {
        id: req.params.id,
      },
    });

    res.status(200).json({ msg: "buku berhasil dihapus" });
  } catch (error) {
    res.status(500).json({
      msg: "gagal menghapus buku",
      error: error.message,
    });
  }
};
