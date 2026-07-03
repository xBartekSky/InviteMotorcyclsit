import axiosClient from "./AxiosClient";

const getUserMotorcycles = async () => {
  try {
    const response = await axiosClient.get("/motorcycles");
    return response.data;
  } catch (error) {
    throw error;
  }
};

const addMotorcycle = async (motorcycleData) => {
  try {
    const response = await axiosClient.post("/motorcycles", motorcycleData);

    return response.data;
  } catch (error) {
    throw error;
  }
};

const setActiveMotorcycle = async (id) => {
  try {
    const response = await axiosClient.patch(`/motorcycles/set-active/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export default {
  getUserMotorcycles,
  addMotorcycle,
  setActiveMotorcycle,
};
