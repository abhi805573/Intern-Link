import api from "./api";

const studentService = {
  getProfile: async () => {
    const { data } = await api.get("/students/profile");
    return data;
  },

  updateProfile: async (profile) => {
    const { data } = await api.put("/students/profile", profile);
    return data;
  },

  getInternships: async () => {
    const { data } = await api.get("/students/internships");
    return data;
  },

  applyInternship: async (internshipId) => {
    const { data } = await api.post(`/students/applications/${internshipId}`);
    return data;
  },
};

export default studentService;
