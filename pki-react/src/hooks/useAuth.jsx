import { useState, createContext, useContext } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState({
    name: '管理员',
    role: 'admin',
    organization: 'SecureCorp Inc.',
    avatar: null,
  });

  const login = (username) => {
    setUser({ name: username, role: 'admin', organization: 'SecureCorp Inc.', avatar: null });
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
