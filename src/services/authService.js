// Mock Auth Service

const STORAGE_KEY = 'football_app_user';

export const authService = {
    login: async (email, password) => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 800));

        // Mock validation
        if (!email || !password) {
            throw new Error('E-posta ve şifre gereklidir.');
        }

        // Mock user
        const user = {
            id: 'mock-user-id-' + Date.now(),
            email,
            username: email.split('@')[0],
            token: 'mock-jwt-token-' + Date.now()
        };

        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
        return user;
    },

    register: async (email, password, username) => {
        await new Promise(resolve => setTimeout(resolve, 800));

        if (!email || !password || !username) {
            throw new Error('Tüm alanlar gereklidir.');
        }

        const user = {
            id: 'mock-user-id-' + Date.now(),
            email,
            username,
            token: 'mock-jwt-token-' + Date.now()
        };

        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
        return user;
    },

    logout: () => {
        localStorage.removeItem(STORAGE_KEY);
    },

    getCurrentUser: () => {
        const userStr = localStorage.getItem(STORAGE_KEY);
        return userStr ? JSON.parse(userStr) : null;
    }
};
