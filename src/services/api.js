import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8081/api"
});

export const groupApi = {
  create: (data) => api.post("/groups", data),
  getAll: () => api.get("/groups"),
  getById: (groupId) => api.get(`/groups/${groupId}`),
  update: (groupId, data) => api.put(`/groups/${groupId}`, data),
  remove: (groupId) => api.delete(`/groups/${groupId}`)
};

export const sprintApi = {
  create: (data) => api.post("/sprints", data),
  getAll: () => api.get("/sprints"),
  getById: (sprintId) => api.get(`/sprints/${sprintId}`),
  update: (sprintId, data) => api.put(`/sprints/${sprintId}`, data),
  remove: (sprintId) => api.delete(`/sprints/${sprintId}`)
};

export const marksApi = {
  create: (data) => api.post("/marks", data),
  getAll: () => api.get("/marks"),
  getById: (marksId) => api.get(`/marks/${marksId}`),
  getByGroup: (groupId) => api.get(`/marks/group/${groupId}`),
  update: (marksId, data) => api.put(`/marks/${marksId}`, data),
  remove: (marksId) => api.delete(`/marks/${marksId}`)
};

export const memberApi = {
  create: (data) => api.post("/members", data),
  getByGroup: (groupId) => api.get(`/members/group/${groupId}`),
  update: (memberId, data) => api.put(`/members/${memberId}`, data),
  remove: (memberId) => api.delete(`/members/${memberId}`)
};

export const leaderboardApi = {
  getTopGroups: () => api.get("/leaderboard")
};

export default api;
