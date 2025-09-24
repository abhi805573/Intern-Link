import api from "./api";

const authService = {
  login: async (credentials) => {
    const { data } = await api.post("/auth/login", credentials);

    if (data.token) {
      // पूरे user object को save करें (token + role + name वगैरह)
      localStorage.setItem("user", JSON.stringify(data));
    }

    return data;
  },

  register: async (userData) => {
    const { data } = await api.post("/auth/register", userData);
    return data;
  },

  logout: () => {
    // logout पर पूरे user को clear करें
    localStorage.removeItem("user");
  },
};

export default authService;
