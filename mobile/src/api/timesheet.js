import apiClient from './client';

export async function fetchTimesheetsApi() {
  return await apiClient.get('/technician/timesheets');
}
