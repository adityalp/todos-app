import Cookies from "js-cookie";

export const logout = () => {
  Cookies.remove("userToken");
  Cookies.remove("userData");
  window.location.href = "/login";
}
