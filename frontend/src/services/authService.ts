import { apiFetch } from "./api";

export const handleAuth = async (nickname: string, parentEmail: string, avatar: any) => {
  const data = await apiFetch("/signup", {
    method: "POST",
    body: JSON.stringify({ nickname, parentEmail, avatar }),
  });

  return data.uid; // повертаємо uid
};
