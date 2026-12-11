const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
).replace(/\/+$/, '');

/**
 * Shared fetch wrapper for REST API requests.
 * Normalizes backend error payloads and network failures into Error instances.
 *
 * @param {string} endpoint
 * @param {RequestInit} [options]
 * @returns {Promise<any>}
 */
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;

  let response;
  try {
    response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    });
  } catch {
    throw new Error(
      'Unable to reach the backend server. Please verify the API is running.'
    );
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok || (payload && payload.success === false)) {
    const fieldErrorSummary =
      payload?.errors && typeof payload.errors === 'object'
        ? Object.values(payload.errors).join(' ')
        : '';

    const message =
      fieldErrorSummary ||
      payload?.message ||
      `Request failed with status ${response.status}`;

    const error = new Error(message);
    error.status = response.status;
    error.fieldErrors = payload?.errors || null;
    throw error;
  }

  return payload;
};

/**
 * Saves a new loan calculation to the backend (POST /calculations).
 *
 * @param {{ amount: number, annualRate: number, tenureMonths: number }} calculationData
 */
export const saveCalculation = async (calculationData) => {
  return apiRequest('/calculations', {
    method: 'POST',
    body: JSON.stringify(calculationData),
  });
};

/**
 * Fetches the latest 10 saved calculations (GET /calculations).
 */
export const getCalculations = async () => {
  return apiRequest('/calculations', {
    method: 'GET',
  });
};

/**
 * Fetches a single saved calculation by ID (GET /calculations/:id).
 *
 * @param {string} id
 */
export const getCalculationById = async (id) => {
  return apiRequest(`/calculations/${encodeURIComponent(id)}`, {
    method: 'GET',
  });
};

/**
 * Deletes a saved calculation by ID (DELETE /calculations/:id).
 *
 * @param {string} id
 */
export const deleteCalculation = async (id) => {
  return apiRequest(`/calculations/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
};
