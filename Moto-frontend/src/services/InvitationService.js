import axiosClient from "./AxiosClient";


const sendInvitation = async (receiverId) => {
  return await axiosClient.post(`/invitations/${receiverId}`);
};

const checkPending = async () => {
  const response = await axiosClient.get("/invitations/pending");
  return response.data;
};

const acceptInvitation = async (id) => {
  return await axiosClient.put(`/invitations/${id}/accept`);
};

const declineInvitation = async (id) => {
  return await axiosClient.put(`/invitations/${id}/decline`);
};


export default {
  sendInvitation, 
  checkPending,
  acceptInvitation,
  declineInvitation,
};
