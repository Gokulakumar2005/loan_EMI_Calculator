const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
).replace(/\/+$/, '');

export const calculateEmi = async (calculation, signal) => {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}/calculate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(calculation),
      signal,
    });
  } catch (error) {
    if (error.name === 'AbortError') {
      throw error;
    }
    throw new Error('Unable to reach the backend. Check that it is running.');
  }

  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new Error('The backend returned an invalid response.');
  }

  if (!response.ok || payload?.success !== true) {
    const fieldErrors =
      payload?.errors && typeof payload.errors === 'object'
        ? Object.values(payload.errors).join(' ')
        : '';
    throw new Error(
      fieldErrors ||
        payload?.message ||
        `Calculation failed with status ${response.status}.`
    );
  }

  if (!payload.data || typeof payload.data !== 'object') {
    throw new Error('The backend response did not contain a calculation.');
  }

  return payload.data;
};
