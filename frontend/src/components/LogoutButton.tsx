"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {

  const router = useRouter();

  function logout() {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    router.replace("/");

  }

  return (

    <button
      onClick={logout}
      className="rounded bg-red-600 px-4 py-2 text-white"
    >
      Logout
    </button>

  );

}