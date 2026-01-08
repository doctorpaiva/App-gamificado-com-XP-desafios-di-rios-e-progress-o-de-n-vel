const API_URL = 'http://192.168.1.3:8000';

export async function getUserProgress(userId: string) {
  const res = await fetch(`${API_URL}/user/${userId}`);
  return res.json();
}

export async function addXp(userId: string, action: string) {
  const res = await fetch(
    `${API_URL}/user/${userId}/xp/${action}`,
    { method: 'POST' }
  );
  return res.json();
}
