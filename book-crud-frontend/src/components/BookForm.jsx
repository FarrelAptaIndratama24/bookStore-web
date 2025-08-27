// src/components/BookForm.jsx
import React, { useState, useEffect } from "react";

const BookForm = ({ book, onSubmit, onCancel, isLoading }) => {
  const [formData, setFormData] = useState({
    judul: "",
    penulis: "",
    penerbit: "",
    harga: "",
    stok: "",
    jumlahHalaman: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (book) {
      setFormData({
        judul: book.judul || "",
        penulis: book.penulis || "",
        penerbit: book.penerbit || "",
        harga: book.harga || "",
        stok: book.stok || "",
        jumlahHalaman: book.jumlahHalaman || "",
      });
    } else {
      setFormData({
        judul: "",
        penulis: "",
        penerbit: "",
        harga: "",
        stok: "",
        jumlahHalaman: "",
      });
    }
  }, [book]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.judul.trim()) newErrors.judul = "Judul harus diisi";
    if (!formData.penulis.trim()) newErrors.penulis = "Penulis harus diisi";
    if (!formData.penerbit.trim()) newErrors.penerbit = "Penerbit harus diisi";
    if (!formData.harga || formData.harga <= 0)
      newErrors.harga = "Harga harus lebih dari 0";
    if (!formData.stok || formData.stok < 0)
      newErrors.stok = "Stok tidak boleh negatif";
    if (!formData.jumlahHalaman || formData.jumlahHalaman <= 0)
      newErrors.jumlahHalaman = "Jumlah halaman harus lebih dari 0";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const submitData = {
        ...formData,
        harga: parseFloat(formData.harga),
        stok: parseInt(formData.stok),
        jumlahHalaman: parseInt(formData.jumlahHalaman),
      };
      onSubmit(submitData);
    }
  };

  const inputFields = [
    {
      name: "judul",
      label: "Judul Buku",
      type: "text",
      placeholder: "Masukkan judul buku",
    },
    {
      name: "penulis",
      label: "Penulis",
      type: "text",
      placeholder: "Masukkan nama penulis",
    },
    {
      name: "penerbit",
      label: "Penerbit",
      type: "text",
      placeholder: "Masukkan nama penerbit",
    },
    {
      name: "harga",
      label: "Harga (Rp)",
      type: "number",
      placeholder: "0",
      step: "0.01",
    },
    { name: "stok", label: "Stok", type: "number", placeholder: "0" },
    {
      name: "jumlahHalaman",
      label: "Jumlah Halaman",
      type: "number",
      placeholder: "0",
    },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {inputFields.map((field) => (
        <div key={field.name}>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {field.label}
          </label>
          <input
            type={field.type}
            name={field.name}
            value={formData[field.name]}
            onChange={handleChange}
            placeholder={field.placeholder}
            step={field.step}
            className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all duration-200 ${
              errors[field.name]
                ? "border-red-300 focus:ring-red-500"
                : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
            }`}
          />
          {errors[field.name] && (
            <p className="text-red-500 text-sm mt-1">{errors[field.name]}</p>
          )}
        </div>
      ))}

      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-6 rounded-xl hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              {book ? "Mengupdate..." : "Menyimpan..."}
            </div>
          ) : book ? (
            "Update Buku"
          ) : (
            "Tambah Buku"
          )}
        </button>
        <button
          type="button"
          onClick={onCancel}
          disabled={isLoading}
          className="flex-1 bg-gray-100 text-gray-700 py-3 px-6 rounded-xl hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-all duration-200 font-medium disabled:opacity-50"
        >
          Batal
        </button>
      </div>
    </form>
  );
};

export default BookForm;
