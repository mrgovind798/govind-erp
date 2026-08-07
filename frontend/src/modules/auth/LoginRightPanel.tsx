"use client";

import { useAuthStore } from "@/store/auth/authStore";

export default function LoginRightPanel() {
  const {
    username,
    organization,
    setUsername,
    setOrganization,
    login,
  } = useAuthStore();

  const handleLogin = () => {
    console.log({
      username,
      organization,
    });

    login();
  };

  return (
    <div className="flex w-full lg:w-1/2 items-center justify-center bg-gray-100 p-10 rounded-r-3xl">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">

        <h2 className="text-3xl font-bold text-gray-800">
          Sign In
        </h2>

        <p className="mt-2 text-gray-500">
          Login to continue to Govind ERP
        </p>

        <div className="mt-8 space-y-5">

          {/* Organization */}

          <div>

            <label className="mb-2 block text-sm font-medium">
              Organisation
            </label>

            <select
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              className="w-full rounded-lg border p-3"
            >
              <option value="">Select Organisation</option>
              <option value="Govind ERP Pvt Ltd">
                Govind ERP Pvt Ltd
              </option>

              <option value="ABC Industries">
                ABC Industries
              </option>

            </select>

          </div>

          {/* Username */}

          <div>

            <label className="mb-2 block text-sm font-medium">
              Username
            </label>

            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              type="text"
              placeholder="Enter username"
              className="w-full rounded-lg border p-3"
            />

          </div>

          {/* Password */}

          <div>

            <label className="mb-2 block text-sm font-medium">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              className="w-full rounded-lg border p-3"
            />

          </div>

          {/* Remember */}

          <div className="flex items-center justify-between">

            <label className="flex items-center gap-2">

              <input type="checkbox" />

              Remember Me

            </label>

            <button className="text-blue-600">

              Forgot Password?

            </button>

          </div>

          {/* Login */}

          <button
            onClick={handleLogin}
            className="w-full rounded-lg bg-blue-700 p-3 font-semibold text-white hover:bg-blue-800"
          >
            Login
          </button>

        </div>

      </div>
    </div>
  );
}