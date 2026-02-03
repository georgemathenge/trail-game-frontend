// app/creator/layout.tsx
import { cookies } from "next/headers";
import CreatorLayoutClient from "./page";

export default async function CreatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // 1. Get the token from cookies (Server-side)
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  let role: "CREATOR" | "ADMIN" = "CREATOR"; 
  
  if (token) {
    try {
      // Base64 decode the payload
      const payload = JSON.parse(Buffer.from(token.split(".")[1], 'base64').toString());
      role = payload.role;
    } catch (e) {
      console.error("Token parse error", e);
    }
  }

  // 2. Pass everything to the Client Wrapper
  return (
    <CreatorLayoutClient role={role}>
      {children}
    </CreatorLayoutClient>
  );
}