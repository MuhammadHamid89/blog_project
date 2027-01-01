import api from "../api/axios";

export const loginUser = async (loginData) => {
  const res = await api.post("/user/login", loginData);
  return res.data;
};

export const registerUser = async (signupData) => {
  const res = await api.post("/user/register", signupData);
  return res.data;
};
