"use server";

import { authService } from "@/services/auth.service";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function loginAction(prevState: any, formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const result = await authService.signIn({ email, password });


  if (!result.success || !result.data?.token) {
    return { error: result.message || "Invalid credentials" };
  }

  // 1. Set HTTP-only Cookie (This is the secret sauce!)
  const cookieStore = await cookies();
  cookieStore.set("auth_token", result.data.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });

  // 2. Redirect based on role
  const role = result.data.user?.role; // e.g., 'ADMIN' or 'CREATOR'
  
  if (role === "ADMIN") {
    redirect("/admin");
  } else {
    redirect("/creator/dashboard");
  }
}