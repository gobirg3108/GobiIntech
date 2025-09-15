import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000" });

// OE APIs
export const fetchOEsWithFEs = () => API.get("/oedata/with-fe/all");
export const createOE = (data) => API.post("/oedata", data);

// FE APIs
export const fetchFEs = () => API.get("/fedata");
export const createFE = (data) => API.post("/fedata", data);

export default API;
