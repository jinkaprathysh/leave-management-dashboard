import axios from "axios";

const API_URL = "http://localhost:5000/api/auth";

export const loginUser = (data) => {
  return axios.post(`${API_URL}/login`, data);
};

export const changePassword = (password) => {
  const token = localStorage.getItem("token");

  return axios.put(
    `${API_URL}/change-password`,
    {
      password,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
};
