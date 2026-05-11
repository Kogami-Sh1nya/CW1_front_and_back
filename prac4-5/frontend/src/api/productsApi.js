import { api } from "./apiClient";

export async function getProducts() {
  const response = await api.get("/products");
  return response.data;
}

export async function getProductById(id) {
  const response = await api.get(`/products/${id}`);
  return response.data;
}

export async function createProduct(product) {
  const response = await api.post("/products", product);
  return response.data;
}

export async function updateProduct(id, updatedData) {
  const response = await api.patch(`/products/${id}`, updatedData);
  return response.data;
}

export async function deleteProduct(id) {
  const response = await api.delete(`/products/${id}`);
  return response.data;
}