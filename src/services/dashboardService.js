import axios from "axios";

const API_URL = "http://localhost:5000/api/leaves";

export const getDashboardData = (email) => {
  return axios.get(`${API_URL}/dashboard/${email}`);
};
export const getLeaveUsage = (email) => {
  return axios.get(`http://localhost:5000/api/leaves/usage/${email}`);
};
export const getUpcomingHolidays = () => {
  return axios.get("http://localhost:5000/api/holidays");
};
export const getHrDashboard = () => {
  return axios.get("http://localhost:5000/api/leaves/hr-dashboard");
};
