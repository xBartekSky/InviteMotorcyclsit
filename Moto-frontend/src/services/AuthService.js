import axiosClient from "./AxiosClient";

const handleError = (error) => {
  if (error.response) {
    throw new Error(error.response.data.message || "Błąd serwera");
  } else if (error.request) {
    throw new Error("Brak połączenia z serwerem");
  } else {
    throw new Error(error.message);
  }
};

const register = async (name, email, password, nickname, surname) => {
  try {
    const response = await axiosClient.post("/auth/register", {
      name,
      email,
      password,
      nickname,
      surname,
    });
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

const login = async (email, password) => {
  try {
    const respone = await axiosClient.post("/auth/authenticate", {
      email,
      password,
    });
    return respone.data;
  } catch (error) {
    handleError(error);
  }
};

const checkEmailExists = async (email) => {
  try {
    const url = `/auth/check-email?email=${email}`;
    console.log("Wysyłam zapytanie do:", axiosClient.defaults.baseURL + url); 

    const response = await axiosClient.get(url);
    return response.data;
  } catch (error) {
    console.log(
      "Błąd 403 - URL był:",
      error.request ? error.request.responseURL : "nieznany"
    );
    return false;
  }
};
const checkNicknameExists = async (nickname) => {
  try {
    const respone = await axiosClient.get(
      `/auth/check-nickname?nickname=${nickname}`
    );
    return respone.data;
  } catch (error) {
    console.log("Check nickname error", error);
    return false;
  }
};

export default { register, login, checkNicknameExists, checkEmailExists };
