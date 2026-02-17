/* eslint-disable @typescript-eslint/no-explicit-any */
export async function apiGetCategories() {
  const response = await fetch("/api/master/category");
  const data = await response.json();
  return data;
}

export async function apiCreatedInvitation({ data }: { data: any }) {
  const response = await fetch("/api/setup", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  const dataResponse = await response.json();
  return dataResponse;
}
