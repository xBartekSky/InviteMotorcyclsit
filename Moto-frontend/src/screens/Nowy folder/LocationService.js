import axiosClient from "./AxiosClient";

const updateLocation = async (latitude, longitude) => {
  try {
    const response = await axiosClient.post("/locations", {
      latitude,
      longitude,
    });
  } catch (error) {
    throw error;
  }
};
export default { updateLocation };
