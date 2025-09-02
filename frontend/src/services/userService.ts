import { apiFetch } from "./api";

export const getUserProfile = async (uid: number) => {
  return apiFetch(`/profile?uid=${uid}`);
};

export const updateUserProfile = async (uid: number, profileData: any) => {
  return apiFetch(`/profile`, {
    method: "PUT",
    body: JSON.stringify({ uid, ...profileData }),
  });
};
