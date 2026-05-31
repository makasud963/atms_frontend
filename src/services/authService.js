




// 🔑 LOGIN API
export const login = async ({ email, password }) => {
  try {
    const response = await fetch(
      "http://localhost:9097/auth/login",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          userEmail: email,
          password: password,
          machineId: "DESKTOP-HP-001",
        }),
      }
    );

    const result = await response.json();

    // ❌ Login failed
    if (!response.ok || !result.success) {
      throw result.message || "Login failed 123";
    }

    // ✅ Save tokens
    localStorage.setItem(
      "token",
      result.data.accessToken
    );

    localStorage.setItem(
      "refreshToken",
      result.data.refreshToken
    );

    // Optional user info save
    localStorage.setItem(
      "user",
      JSON.stringify({
        email,
      })
    );

    return result;

  } catch (err) {
    throw err.message || err;
  }
};




export const logout = async () => {

  try {

    // 🔑 token nikalo
    const token = localStorage.getItem("token");

    localStorage.removeItem(
        "roleMenus"
    );

    // 🔥 logout API call
    await fetch(
      "http://localhost:9097/auth/logout",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",

          // 🔑 token in header
          Authorization: `Bearer ${token}`,
        },
      }
    );

  } catch (err) {

    console.log("Logout API Error:", err);

  } finally {

    // 🧹 clear local storage
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");

    localStorage.removeItem("user");
    localStorage.removeItem("atms_logs");

    localStorage.removeItem("theme");

    // 🔄 refresh page
    window.location.reload();
  }
};


// 👤 GET CURRENT USER
export const getCurrentUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

// 🔍 CHECK AUTH
export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

export const register = async (data) => {
  try {
    console.log(data)
    const response = await fetch(
      "http://localhost:9097/auth/register",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          userName:
            `${data.firstName} ${data.middleName} ${data.lastName}`.trim(),

          userEmail: data.email,

          password: data.password,

          role: data.role
        }),
      }
    );

    const result = await response.text();

    // ❌ Error
    if (!response.ok) {
      throw result || "Registration Failed";
    }

    // ✅ Success
    return result;

  } catch (err) {
    throw err.message || err;
  }
};
