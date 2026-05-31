let users = [
  { id: 1, name: "Admin", email: "admin@test.com", role: "admin" },
  { id: 2, name: "Rahul", email: "rahul@test.com", role: "operator" },
  { id: 3, name: "Akash", email: "akash@test.com", role: "viewer" },
];

export const getUsers = () => Promise.resolve(users);

export const addUser = (user) => {
  users.push({ id: Date.now(), ...user });
  return Promise.resolve();
};

export const deleteUser = (id) => {
  users = users.filter((u) => u.id !== id);
  return Promise.resolve();
};
