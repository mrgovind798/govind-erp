"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import LogoutButton from "@/components/LogoutButton";

export default function DashboardPage() {
  return (
    <ProtectedRoute>

      <div className="min-h-screen bg-gray-100 p-10">

        <div className="flex justify-between items-center">

          <h1 className="text-4xl font-bold text-blue-700">
            Govind ERP Dashboard
          </h1>

          <LogoutButton />

        </div>

        <p className="mt-5">
          Login Successful 🚀
        </p>

      </div>

    </ProtectedRoute>
  );
}