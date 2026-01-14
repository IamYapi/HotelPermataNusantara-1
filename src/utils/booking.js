export const generateKodeBooking = () => {
  return "HPN-" + Math.random().toString(36).substring(2, 8).toUpperCase();
};

export const saveBooking = (data) => {
  localStorage.setItem("booking_terakhir", JSON.stringify(data));
};

export const getBooking = () => {
  return JSON.parse(localStorage.getItem("booking_terakhir"));
};

export const clearBooking = () => {
  localStorage.removeItem("booking_terakhir");
};
