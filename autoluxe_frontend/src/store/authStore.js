
import { create } from 'zustand';
import api from '../services/api';

function getErrorMessage(error) {
    const data = error.data;
    if (!data) {
        return error.message || 'Registration failed. Please try again.';
    }
    if (data.detail) {
        return data.detail;
    }
    if (typeof data === 'string') {
        return data;
    }

    return Object.entries(data)
        .map(([field, messages]) => {
            const message = Array.isArray(messages)
                ? messages.join(' ')
                : typeof messages === 'object'
                    ? JSON.stringify(messages)
                    : String(messages);
            return `${field}: ${message}`;
        })
        .join(' ');
}

const useAuthStore = create((set) => ({
    registerLoading: false,
    registerError: null,
    registerSuccess: null,

    registerUser: async (userData) => {
        set({
            registerLoading: true,
            registerError: null,
            registerSuccess: null,
        });

        try {
            const response = await api.post(
                '/api/accounts/register/',
                userData
            );
            set({
                registerLoading: false,
                registerSuccess: 'Account created successfully. Please login!',
            });
            return response;
        } catch (error) {
            set({
                registerLoading: false,
                registerError: getErrorMessage(error),
            });
            throw error;
        }
    },

    resetRegistration: () => set({
        registerLoading: false,
        registerError: null,
        registerSuccess: null,
    }),
}));

export default useAuthStore;