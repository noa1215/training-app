import { useState } from "react";

const read = () => {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
};

export default function useCurrentUser() {
  const [user] = useState(read);
  return user;
}