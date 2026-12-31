import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { registerUser as registerRequest, loginUser as loginRequest } from '../services/api';

function getErrorMessage(error) {
    const data = error.data;
    if (!data) {
        return error.message || 'Authentication failed. Please try again.';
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

const useAuthStore = create(
    persist(
        (set) => ({
            // Authentication state
            user: null,
            accessToken: null,
            refreshToken: null,
            isAuthenticated: false,

            // Registration state
            registerLoading: false,
            registerError: null,
            registerSuccess: null,

            // Login state
            loginLoading: false,
            loginError: null,

            // Registration
            registerUser: async (userData) => {
                set({
                    registerLoading: true,
                    registerError: null,
                    registerSuccess: null,
                });
                try {
                    await registerRequest(userData);
                    set({
                        registerLoading: false,
                        registerSuccess: 'Account created successfully. Please login!',
                    });
                } catch (error) {
                    set({
                        registerLoading: false,
                        registerError: getErrorMessage(error),
                    });
                    throw error;
                }
            },

            // Login
            loginUser: async (credentials) => {
                set({
                    loginLoading: true,
                    loginError: null,
                });
                try {
                    const data = await loginRequest(credentials);
                    const { access, refresh, user } = data;
                    localStorage.setItem('access_token', access);
                    localStorage.setItem('refresh_token', refresh);
                    set({
                        user,
                        accessToken: access,
                        refreshToken: refresh,
                        isAuthenticated: true,
                        loginLoading: false,
                    });
                    return data;
                } catch (error) {
                    set({
                        loginLoading: false,
                        loginError: getErrorMessage(error),
                    });
                    throw error;
                }
            },

            // Logout
            logoutUser: () => {
                localStorage.removeItem('access_token');
                localStorage.removeItem('refresh_token');
                set({
                    user: null,
                    accessToken: null,
                    refreshToken: null,
                    isAuthenticated: false,
                    loginError: null,
                });
            },

            resetRegistration: () => set({
                registerLoading: false,
                registerError: null,
                registerSuccess: null,
            }),

            resetLogin: () => set({
                loginLoading: false,
                loginError: null,
            }),
        }),

        {
            name: 'autoluxe-auth-storage',
            partialize: (state) => ({
                user: state.user,
                accessToken: state.accessToken,
                refreshToken: state.refreshToken,
                isAuthenticated: state.isAuthenticated,
            }),
        }
    )
);

export default useAuthStore;