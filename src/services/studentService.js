import api from "./api";

const companyService = {
  getProfile: async () => {
    const { data } = await api.get("/companies/profile");
    return data;
  },

  updateProfile: async (profile) => {
    const { data } = await api.put("/companies/profile", profile);
    return data;
  },

  postInternship: async (internship) => {
    const { data } = await api.post("/companies/internships", internship);
    return data;
  },

  getApplicants: async (internshipId) => {
    const { data } = await api.get(`/companies/internships/${internshipId}/applicants`);
    return data;
  },
};

export default companyService;
