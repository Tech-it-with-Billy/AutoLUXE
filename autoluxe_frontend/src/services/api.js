const API_BASE_URL = (
    import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'
).replace(/\/+$/, "");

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
        const networkError = new Error('Unable to connect to the server.');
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

<<<<<<< HEAD
export function registerUser(userData) {
    return apiRequest('/api/accounts/register/', {
        method: 'POST',
        body: JSON.stringify(userData)
    })
}
||||||| 7e14ade
export function registerUser(userData) {
    return apiRequest('/api/users/register/', {
        method: 'POST',
        body: JSON.stringify(userData)
    })
}
=======
export const api = {
    get: (endpoint, options = {}) =>
        apiRequest(endpoint, {
            ...options,
            method: 'GET',
        }),
    
    post: (endpoint, body, options = {}) =>
        apiRequest(endpoint, {
            ...options,
            method: 'POST',
            body: body instanceof FormData
                ? body
                : JSON.stringify(body),
        }),
    
    put: (endpoint, body, options = {}) =>
        apiRequest(endpoint, {
            ...options,
            method: 'PUT',
            body: body instanceof FormData
                ? body
                : JSON.stringify(body),
        }),
    
    patch: (endpoint, body, options = {}) =>
        apiRequest(endpoint, {
            ...options,
            method: 'PATCH',
            body: body instanceof FormData
                ? body
                : JSON.stringify(body),
        }),
    
    delete: (endpoint, options = {}) =>
        apiRequest(endpoint, {
            ...options,
            method: 'DELETE',
        }),
};
>>>>>>> main

<<<<<<< HEAD
export function loginUser(credentials) {
    return apiRequest('/api/accounts/login/', {
        method: 'POST',
        body: JSON.stringify(credentials)
    })
}
||||||| 7e14ade
export function loginUser(credentials) {
    return apiRequest('/api/users/login/', {
        method: 'POST',
        body: JSON.stringify(credentials)
    })
}
=======
export default api;
>>>>>>> main
