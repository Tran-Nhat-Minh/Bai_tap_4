import axios from './axios.customize';

// Auth APIs
const createUserApi = (name, email, password) => {
  const URL_API = "/v1/api/register";
  const data = {
    name, email, password
  }
  return axios.post(URL_API, data)
}

const loginApi = (email, password) => {
  const URL_API = "/v1/api/login";
  const data = {
    email, password
  }
  return axios.post(URL_API, data)
}

const getUserApi = () => {
  const URL_API = "/v1/api/user";
  return axios.get(URL_API)
}

const getAccountApi = () => {
  const URL_API = "/v1/api/account";
  return axios.get(URL_API)
}

const updateUserProfileApi = (data) => {
  const URL_API = "/v1/api/user/profile";
  return axios.put(URL_API, data)
}

// Product APIs
const getProductsApi = (skip = 0, limit = 20, categoryId = null) => {
  let URL_API = `/v1/api/products?skip=${skip}&limit=${limit}`;
  if (categoryId) {
    URL_API += `&categoryId=${categoryId}`;
  }
  return axios.get(URL_API)
}

const getProductByIdApi = (id) => {
  const URL_API = `/v1/api/products/${id}`;
  return axios.get(URL_API)
}

const createProductApi = (data) => {
  const URL_API = "/v1/api/products";
  return axios.post(URL_API, data)
}

const updateProductApi = (id, data) => {
  const URL_API = `/v1/api/products/${id}`;
  return axios.put(URL_API, data)
}

const deleteProductApi = (id) => {
  const URL_API = `/v1/api/products/${id}`;
  return axios.delete(URL_API)
}

const searchProductsApi = (params) => {
  const URL_API = "/v1/api/products/search";
  return axios.get(URL_API, { params })
}

// Category APIs
const getCategoriesApi = () => {
  const URL_API = "/v1/api/categories";
  return axios.get(URL_API)
}

const getCategoryByIdApi = (id) => {
  const URL_API = `/v1/api/categories/${id}`;
  return axios.get(URL_API)
}

const getCategoryProductsApi = (id, skip = 0, limit = 20) => {
  const URL_API = `/v1/api/categories/${id}/products?skip=${skip}&limit=${limit}`;
  return axios.get(URL_API)
}

const createCategoryApi = (data) => {
  const URL_API = "/v1/api/categories";
  return axios.post(URL_API, data)
}

const updateCategoryApi = (id, data) => {
  const URL_API = `/v1/api/categories/${id}`;
  return axios.put(URL_API, data)
}

const deleteCategoryApi = (id) => {
  const URL_API = `/v1/api/categories/${id}`;
  return axios.delete(URL_API)
}

export {
  createUserApi, loginApi, getUserApi, getAccountApi, updateUserProfileApi,
  getProductsApi, getProductByIdApi, createProductApi, updateProductApi, deleteProductApi, searchProductsApi,
  getCategoriesApi, getCategoryByIdApi, getCategoryProductsApi, createCategoryApi, updateCategoryApi, deleteCategoryApi
}