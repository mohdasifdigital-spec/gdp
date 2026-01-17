import { createContext, useContext, useReducer, useEffect } from 'react';

const AuthContext = createContext(null);

// Demo users for testing
const DEMO_USERS = [
    {
        id: 'admin-1',
        email: 'admin@globaldigitalprojects.com',
        password: 'admin123',
        name: 'Admin',
        role: 'admin',
        company: 'Global Digital Projects',
    },
    {
        id: 'emp-1',
        email: 'employee@globaldigitalprojects.com',
        password: 'emp123',
        name: 'Rahul Kumar',
        role: 'employee',
        company: 'Global Digital Projects',
    },
    {
        id: 'client-1',
        email: 'client@example.com',
        password: 'client123',
        name: 'John Smith',
        role: 'client',
        company: 'ABC Digital Agency',
        plan: 'gold',
        planExpiry: '2025-12-31',
        visibleFields: ['company_name', 'email', 'phone', 'owner_name', 'website'],
    },
];

const initialState = {
    user: null,
    users: [],
    isAuthenticated: false,
    loading: true,
};

function authReducer(state, action) {
    switch (action.type) {
        case 'INIT':
            return {
                ...state,
                user: action.payload.user,
                users: action.payload.users,
                isAuthenticated: !!action.payload.user,
                loading: false,
            };
        case 'LOGIN':
            return {
                ...state,
                user: action.payload,
                isAuthenticated: true,
            };
        case 'LOGOUT':
            return {
                ...state,
                user: null,
                isAuthenticated: false,
            };
        case 'UPDATE_USER':
            return {
                ...state,
                user: state.user?.id === action.payload.id ? action.payload : state.user,
                users: state.users.map(u => u.id === action.payload.id ? action.payload : u),
            };
        case 'ADD_USER':
            return {
                ...state,
                users: [...state.users, action.payload],
            };
        case 'DELETE_USER':
            return {
                ...state,
                users: state.users.filter(u => u.id !== action.payload),
            };
        default:
            return state;
    }
}

export function AuthProvider({ children }) {
    const [state, dispatch] = useReducer(authReducer, initialState);

    useEffect(() => {
        // Load from localStorage
        const savedUser = localStorage.getItem('gdp_user');
        const savedUsers = localStorage.getItem('gdp_users');

        let users = [];

        if (savedUsers) {
            try {
                users = JSON.parse(savedUsers);
                // Ensure demo users always exist (merge with saved users)
                DEMO_USERS.forEach(demoUser => {
                    const exists = users.some(u => u.id === demoUser.id);
                    if (!exists) {
                        users.push(demoUser);
                    }
                });
                // Persist the merged list back to localStorage
                localStorage.setItem('gdp_users', JSON.stringify(users));
            } catch (e) {
                console.error('Error parsing saved users, resetting to demo users');
                users = DEMO_USERS;
                localStorage.setItem('gdp_users', JSON.stringify(DEMO_USERS));
            }
        } else {
            // First time or cleared - initialize with demo users
            console.log('No saved users found, initializing with demo users');
            users = DEMO_USERS;
            localStorage.setItem('gdp_users', JSON.stringify(DEMO_USERS));
        }

        // If users were cleared but gdp_user remained (unlikely but possible), clear it
        let currentUser = null;
        if (savedUser) {
            try {
                currentUser = JSON.parse(savedUser);
                // Verify the user still exists in the list
                const stillExists = users.find(u => u.id === currentUser.id);
                if (!stillExists) {
                    console.warn('Session user not found in user list, clearing session');
                    localStorage.removeItem('gdp_user');
                    currentUser = null;
                }
            } catch (e) {
                localStorage.removeItem('gdp_user');
                currentUser = null;
            }
        }

        dispatch({
            type: 'INIT',
            payload: {
                user: currentUser,
                users,
            },
        });
    }, []);

    const login = (email, password) => {
        const user = state.users.find(
            u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
        );

        if (user) {
            const { password: _, ...userWithoutPassword } = user;
            localStorage.setItem('gdp_user', JSON.stringify(userWithoutPassword));
            dispatch({ type: 'LOGIN', payload: userWithoutPassword });
            return { success: true, user: userWithoutPassword };
        }

        return { success: false, error: 'Invalid email or password' };
    };

    const logout = () => {
        localStorage.removeItem('gdp_user');
        dispatch({ type: 'LOGOUT' });
    };

    const addUser = (userData) => {
        // Check if user already exists
        const exists = state.users.some(u => u.email.toLowerCase() === userData.email.toLowerCase());
        if (exists) {
            console.error('User with this email already exists:', userData.email);
            return { success: false, error: 'A user with this email already exists.' };
        }

        const newUser = {
            id: `user-${Date.now()}`,
            ...userData,
            createdAt: new Date().toISOString(),
        };

        const updatedUsers = [...state.users, newUser];
        localStorage.setItem('gdp_users', JSON.stringify(updatedUsers));
        dispatch({ type: 'ADD_USER', payload: newUser });

        console.log('User added successfully:', newUser);
        return { success: true, user: newUser };
    };

    const updateUser = (userId, updates) => {
        const user = state.users.find(u => u.id === userId);
        if (!user) return { success: false, error: 'User not found.' };

        // If email is being changed, check if new email is already taken
        if (updates.email && updates.email.toLowerCase() !== user.email.toLowerCase()) {
            const exists = state.users.some(u => u.email.toLowerCase() === updates.email.toLowerCase());
            if (exists) {
                return { success: false, error: 'This email is already taken by another user.' };
            }
        }

        const updatedUser = { ...user, ...updates };
        const updatedUsers = state.users.map(u => u.id === userId ? updatedUser : u);
        localStorage.setItem('gdp_users', JSON.stringify(updatedUsers));
        dispatch({ type: 'UPDATE_USER', payload: updatedUser });

        return { success: true, user: updatedUser };
    };

    const deleteUser = (userId) => {
        const updatedUsers = state.users.filter(u => u.id !== userId);
        localStorage.setItem('gdp_users', JSON.stringify(updatedUsers));
        dispatch({ type: 'DELETE_USER', payload: userId });
    };

    const getUsersByRole = (role) => {
        return state.users.filter(u => u.role === role);
    };

    const value = {
        ...state,
        login,
        logout,
        addUser,
        updateUser,
        deleteUser,
        getUsersByRole,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

export default AuthContext;
