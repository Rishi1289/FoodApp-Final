import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3000",
  headers: { "Content-Type": "application/json" },
});

export type FoodItUser = {
  id: string;
  name: string;
  email: string;
  password: string;
};

export type FoodItSession = Pick<FoodItUser, "id" | "name" | "email">;

export function getSavedUser(): FoodItSession | null {
  try {
    return JSON.parse(localStorage.getItem("foodit-user") || "null");
  } catch {
    return null;
  }
}

export function saveLoggedInUser(user: FoodItUser) {
  const { id, name, email } = user;
  localStorage.setItem("foodit-user", JSON.stringify({ id: String(id), name, email }));
  window.dispatchEvent(new Event("foodit-auth"));
}

export function clearLoggedInUser() {
  localStorage.removeItem("foodit-user");
  window.dispatchEvent(new Event("foodit-auth"));
}
