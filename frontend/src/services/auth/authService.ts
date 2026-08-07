import apiClient from "@/lib/apiClient";

export interface LoginRequest {
  username: string;
  password: string;
  organization: string;
}

export interface LoginResponse {
  success: boolean;
  token?: string;
  message: string;
}

class AuthService {
  async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await apiClient.post("/auth/login", data);

    return response.data;
  }
}

export const authService = new AuthService();