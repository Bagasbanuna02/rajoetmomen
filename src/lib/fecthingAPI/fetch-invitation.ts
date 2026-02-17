export async function apiGetInvitation({ id }: { id: string }) {
  const response = await fetch(`/api/invitation/${id}`);
  const data = await response.json();
  return data;
}
