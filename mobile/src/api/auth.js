import apiClient, { setAuthToken } from './client';

export async function loginApi(email, password) {
  const response = await apiClient.post('/login', { email, password });
  if (response.token) {
    setAuthToken(response.token);
  }
  return response;
}

export async function getProfileApi() {
  return await apiClient.get('/user');
}

export async function logoutApi() {
  try {
    await apiClient.post('/logout');
  } finally {
    setAuthToken(null);
  }
}
