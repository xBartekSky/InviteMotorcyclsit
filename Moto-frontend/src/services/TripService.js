import axiosClient from "./AxiosClient";

const getAllTrips = async () => {
  const response = await axiosClient.get("/trips");
  return response.data;
};

const createTrip = async (name, description, startPoint, endPoint) => {
  const response = await axiosClient.post("/trips", {
    name,
    description,
    startPoint,
    endPoint,
  });
  return response.data;
};

const joinTrip = async (tripId) => {
  const response = await axiosClient.post(`/trips/${tripId}/join`);
  return response.data;
};

export default {
  getAllTrips,
  createTrip,
  joinTrip,
};
