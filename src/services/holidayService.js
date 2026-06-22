import axios from "axios";

const API_URL = "http://localhost:5000/api/holidays";

export const createHoliday = async (holidayData) => {
  const response = await axios.post(API_URL, holidayData);

  return response.data;
};

export const getHolidays = async () => {
  const response = await axios.get(API_URL);

  return response.data;
};
