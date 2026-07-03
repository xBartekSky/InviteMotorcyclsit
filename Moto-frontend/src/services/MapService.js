import axiosClient from "./AxiosClient";

const getNearbyRiders = async (radius = 200) => {
  try {
    const response = await axiosClient.get("/map/riders", {
      params: { radius },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching riders:", error);
    return [];
  }
};

export default {
  getNearbyRiders,
};
