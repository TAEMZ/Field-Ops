import apiClient from './client';

export async function fetchAssignedJobsApi(statusFilter = null) {
  const params = statusFilter ? { status: statusFilter } : {};
  return await apiClient.get('/technician/jobs', { params });
}

export async function getJobDetailApi(jobId) {
  return await apiClient.get(`/technician/jobs/${jobId}`);
}

export async function updateJobStatusApi(jobId, status, notes = null, finalCost = null) {
  return await apiClient.patch(`/technician/jobs/${jobId}/status`, {
    status,
    technician_notes: notes,
    final_cost: finalCost,
  });
}

export async function logJobTimeApi(jobId, type, action) {
  return await apiClient.post(`/technician/jobs/${jobId}/time-log`, {
    type,
    action,
  });
}

export async function fetchVanInventoryApi() {
  return await apiClient.get('/technician/inventory');
}

export async function addJobPartApi(jobId, inventoryItemId, quantity = 1) {
  return await apiClient.post(`/technician/jobs/${jobId}/parts`, {
    inventory_item_id: inventoryItemId,
    quantity,
  });
}

export async function removeJobPartApi(jobId, partId) {
  return await apiClient.delete(`/technician/jobs/${jobId}/parts/${partId}`);
}
