import axios from "axios";
const api = axios.create({
  baseURL: "http://localhost:4000/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});
export async function getJobs(params = {}) {
  const response = await api.get("/jobs", {
    params,
  });
  console.log("response",response.data.data)
  return response.data;
}
export async function deleteJobs(id){
  const response=await api.delete(`/jobs/${id}`);
  return response;
}
export async function createJobs(payload){
  const response=await api.post("/jobs/",payload);
  return response.data;
}