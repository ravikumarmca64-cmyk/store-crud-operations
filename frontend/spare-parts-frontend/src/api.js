import axios from "axios";

const API_URL = "http://localhost:5000/api/spareparts";

export const getSpareParts = () => axios.get(API_URL);
export const getSparePartById = (id) => axios.get(`${API_URL}/${id}`);
export const addSparePart = (data) => axios.post(API_URL, data);
export const updateSparePart = (id, data) => axios.put(`${API_URL}/${id}`, data);
export const deleteSparePart = (id) => axios.delete(`${API_URL}/${id}`);
