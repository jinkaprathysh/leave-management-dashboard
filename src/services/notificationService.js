import axios from "axios";

const API_URL = "http://localhost:5000/api/notifications";

export const getNotifications = async () => {
  const response = await axios.get(API_URL);

  return response.data;
};

export const markAsRead = async (id) => {
  const response = await axios.patch(`${API_URL}/${id}`);

  return response.data;
};
