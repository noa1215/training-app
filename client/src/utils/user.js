export const initials = (name = "") =>
  name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("");

export const roleLabel = (role) => (role === "trainer" ? "מאמנת" : "מתאמנת");