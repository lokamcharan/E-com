import { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

const USERS_KEY = 'local_users';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [token, setToken] = useState(localStorage.getItem('token') || null);

  const login = async (credentials) => {
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    let foundUser = null;
    if (credentials.email) {
      foundUser = users.find(u => u.email === credentials.email && u.password === credentials.password);
    }
    if (!foundUser && credentials.username) {
      foundUser = users.find(u => u.username === credentials.username && u.password === credentials.password);
    }
    if (!foundUser) {
      throw new Error('Login failed');
    }
    setUser(foundUser);
    localStorage.setItem('user', JSON.stringify(foundUser));
    // Generate a fake token
    const fakeToken = 'local-token-' + foundUser.username;
    setToken(fakeToken);
    localStorage.setItem('token', fakeToken);
    return { token: fakeToken };
  };

  const register = async (userData) => {
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    // Check for duplicate username or email
    if (users.some(u => u.username === userData.username)) {
      throw new Error('Username already exists');
    }
    if (users.some(u => u.email === userData.email)) {
      throw new Error('Email already exists');
    }
    // Add new user
    users.push(userData);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return userData;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);