"use client";
import { useRouter } from "next/navigation";

import { authService } from "@/services/auth/authService";
import { useAuthStore } from "@/store/auth/authStore";

export default function LoginForm() {
  const router = useRouter();
 const {
username,
password,
organization,
isLoading,
setUsername,
setPassword,
setOrganization,
setLoading,
login,
} = useAuthStore();
  const handleLogin = async () => {
    if (!organization || !username || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const response = await authService.login({
        username,
        password,
        organization,
      });

      if (response.success) {

  login(response.token ?? "");

  if (response.token) {
    localStorage.setItem(
      "token",
      response.token
    );
  }

  if (response.user) {
    localStorage.setItem(
      "user",
      JSON.stringify(response.user)
    );
  }

  router.push("/dashboard");

}
  

  return (
    <div className="space-y-5">

      <div>
        <label className="mb-2 block font-medium">
          Organization
        </label>

        <input
          value={organization}
          onChange={(e) => setOrganization(e.target.value)}
          placeholder="Enter Organization"
          className="w-full rounded-lg border p-3"
        />
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Username
        </label>

        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter Username"
          className="w-full rounded-lg border p-3"
        />
      </div>
      <div>
  <label className="mb-2 block font-medium">
    Password
  </label>

  <input
    type="password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    placeholder="Enter Password"
    className="w-full rounded-lg border p-3"
  />
</div>

      <button
        onClick={handleLogin}
        disabled={isLoading}
        className="w-full rounded-lg bg-blue-700 p-3 text-white hover:bg-blue-800 disabled:bg-gray-400"
      >
        {isLoading ? "Logging In..." : "Login"}
      </button>

    </div>
  );
}