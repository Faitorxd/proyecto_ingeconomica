// utils/auth.js
export const register = (cedula, password) => {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  
  if (users.find(user => user.cedula === cedula)) {
    return false; // Usuario ya existe
  }
  
  users.push({ cedula, password });
  localStorage.setItem('users', JSON.stringify(users));
  localStorage.setItem('currentUser', cedula);
  return true;
};

export const login = (cedula, password) => {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const user = users.find(user => user.cedula === cedula && user.password === password);
  
  if (user) {
    localStorage.setItem('currentUser', cedula);
    return true;
  }
  
  return false;
};

export const logout = () => {
  localStorage.removeItem('currentUser');
};

export const isLoggedIn = () => {
  return localStorage.getItem('currentUser') !== null;
};

export const getCurrentUser = () => {
  return localStorage.getItem('currentUser');
};