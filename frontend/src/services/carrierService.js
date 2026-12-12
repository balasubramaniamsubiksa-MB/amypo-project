import api from "./api";

export const getAllCarriers = () =>
  api.get("/carriers");

export const createCarrier = (
  payload
) =>
  api.post(
    "/carriers",
    payload
  );

export const deleteCarrier = (
  id
) =>
  api.delete(
    `/carriers/${id}`
  );