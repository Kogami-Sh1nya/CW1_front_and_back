import { useEffect, useState } from "react";

export default function ProductModal({ isOpen, onClose, onSubmit, initialData }) {
  const [form, setForm] = useState({
    title: "",
    category: "",
    description: "",
    price: "",
    stock: "",
    rating: "",
    imageUrl: "",
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title || "",
        category: initialData.category || "",
        description: initialData.description || "",
        price: initialData.price || "",
        stock: initialData.stock || "",
        rating: initialData.rating || "",
        imageUrl: initialData.imageUrl || "",
      });
    } else {
      setForm({ title: "", category: "", description: "", price: "", stock: "", rating: "", imageUrl: "" });
    }
  }, [initialData, isOpen]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{initialData ? "Редактировать товар" : "Добавить товар"}</h2>
        <form onSubmit={handleSubmit}>
          <input name="title" placeholder="Название*" value={form.title} onChange={handleChange} required />
          <input name="category" placeholder="Категория*" value={form.category} onChange={handleChange} required />
          <textarea name="description" placeholder="Описание*" value={form.description} onChange={handleChange} required />
          <input name="price" type="number" placeholder="Цена*" value={form.price} onChange={handleChange} required />
          <input name="stock" type="number" placeholder="Кол-во на складе*" value={form.stock} onChange={handleChange} required />
          <input name="rating" type="number" step="0.1" placeholder="Рейтинг (0-5)" value={form.rating} onChange={handleChange} />
          <input name="imageUrl" placeholder="URL фото" value={form.imageUrl} onChange={handleChange} />
          <div className="modal-buttons">
            <button type="button" onClick={onClose}>Отмена</button>
            <button type="submit">Сохранить</button>
          </div>
        </form>
      </div>
    </div>
  );
}