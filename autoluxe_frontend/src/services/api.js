const API_BASE_URL = (
    import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'
).replace(/\/+$/, '');

async function apiRequest(endpoint, options = {}) {
    const accessToken = localStorage.getItem('access_token');
    const isFormData = options.body instanceof FormData;
    const headers = {
        ...(!isFormData && {
            'Content-Type': 'application/json',
        }),
        ...options.headers,
    };

    if (accessToken) {
        headers.Authorization = `Bearer ${accessToken}`;
    }

    let response;

    try {
        response = await fetch(`${API_BASE_URL}${endpoint}`, {
            ...options,
            headers,
        });
    } catch (error) {
        const networkError = new Error(
            'Unable to connect to the server.'
        );
        networkError.status = null;
        networkError.data = null;
        throw networkError;
    }

    const contentType = response.headers.get('content-type');
    let data = null;
    if (response.status !== 204) {
        if (contentType?.includes('application/json')) {
            data = await response.json().catch(() => null);
        } else {
            data = await response.text().catch(() => null);
        }
    }

    if (!response.ok) {
        const error = new Error(
            data?.detail ||
            data?.message ||
            'Request failed.'
        );
        error.status = response.status;
        error.data = data;
        throw error;
    }
    return data;
}

export function registerUser(userData) {
    return apiRequest('/api/accounts/register/', {
        method: 'POST',
        body: JSON.stringify(userData),
    });
}

export function loginUser(credentials) {
    return apiRequest('/api/accounts/login/', {
        method: 'POST',
        body: JSON.stringify(credentials),
    });
}