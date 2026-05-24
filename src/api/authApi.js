import axios from "axios";

const API_BASE_URL = "http://localhost:8000";

export const loginWithGoogle = () => {
  window.location.href = `${API_BASE_URL}/login/google`;
};

export const getCurrentUser = async () => {
  const response = await axios.get(`${API_BASE_URL}/me`, {
    withCredentials: true,
  });
  return response.data;
};

export const logoutUser = () => {
  window.location.href = `${API_BASE_URL}/logout`;
};