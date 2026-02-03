"use server";

import { authService } from "@/services/auth.service";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function registerAction(prevState: any, formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const lastName = formData.get("last_name") as string;
  const firstName = formData.get("first_name") as string;

  const result = await authService.signUp({ email , firstName, lastName,  password });

 if (!result.success || !result.data?.token) {
    return { 
      error: result.message || "Registration failed. Please try again." 
    };
  }

  // 4. Set Secure HTTP-only Cookie
  try {
    const cookieStore = await cookies();
    cookieStore.set("auth_token", result.data.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax", // Protects against CSRF while allowing navigation
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 1 week
    });
  } catch (error) {
    return { error: "Failed to create session. Please enable cookies." };
  }
  // 2. Redirect based on role
  const role = result.data.user?.role; // e.g., 'ADMIN' or 'CREATOR'
  
  if (role === "ADMIN") {
    redirect("/admin");
  } else {
    redirect("/creator/dashboard");
  }
}