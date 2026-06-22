import axios from "axios";

const API_URL = "http://localhost:5000/api/leaves";

export const createLeave = async (leaveData) => {
  const response = await axios.post(API_URL, leaveData);

  return response.data;
};

export const getLeaves = async () => {
  const response = await axios.get(API_URL);

  return response.data;
};
export const updateLeave = async (id, data) => {
  const response = await axios.put(`${API_URL}/${id}`, data);

  return response.data;
};

export const deleteLeave = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);

  return response.data;
};

export const updateLeaveStatus = async (id, status) => {
  const response = await axios.patch(`${API_URL}/status/${id}`, { status });

  return response.data;
};
