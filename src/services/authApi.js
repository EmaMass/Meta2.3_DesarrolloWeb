export async function getUsuario() {
  const csrf = getCSRF();

  const response = await fetch("http://localhost:3000/api/usuario", {
    credentials: "include",
    headers: {
      "x-csrf": csrf
    }
  });

  return await response.json();
}

export function getCSRF() {
  const match = document.cookie
    .split("; ")
    .find(row => row.startsWith("csrf_token="));

  return match ? match.split("=")[1] : "";
}
