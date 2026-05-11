import { useEffect, useState } from "react";
import { getProducts, createProduct, updateProduct, deleteProduct } from "./api/productsApi";
import ProductCard from "./components/ProductCard";
import ProductModal from "./components/ProductModal";
import "./index.css";

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const data = await getProducts();
      setProducts(data);
      setError("");
    } catch (err) {
      setError(err.message || "Ошибка загрузки");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleCreate = async (data) => {
    try {
      await createProduct(data);
      await loadProducts();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleUpdate = async (data) => {
    try {
      await updateProduct(editingProduct.id, data);
      await loadProducts();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Удалить товар?")) {
      try {
        await deleteProduct(id);
        await loadProducts();
      } catch (err) {
        setError(err.message);
      }
    }
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  const openCreateModal = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingProduct(null);
  };

  const handleSubmit = (data) => {
    if (editingProduct) {
      handleUpdate(data);
    } else {
      handleCreate(data);
    }
    closeModal();
  };

  return (
    <div className="app">
      <header>
        <h1>🛒 Интернет-магазин</h1>
        <button className="btn-add" onClick={openCreateModal}>+ Добавить товар</button>
      </header>
      <main>
        {loading && <p>Загрузка...</p>}
        {error && <p className="error">{error}</p>}
        <div className="products-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} onEdit={openEditModal} onDelete={handleDelete} />
          ))}
        </div>
      </main>
      <ProductModal
        isOpen={modalOpen}
        onClose={closeModal}
        onSubmit={handleSubmit}
        initialData={editingProduct}
      />
    </div>
  );
}