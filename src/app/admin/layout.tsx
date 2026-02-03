// app/admin/layout.tsx
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AdminLayoutClient from "./AdminLayoutClient";

// Dummy decode function - replace with your real JWT logic
const decodeToken = (token: string | undefined) => {
  if (!token) return null;
  try {
    return JSON.parse(Buffer.from(token.split(".")[1], "base64").toString());
  } catch (e) {
    return null;
  }
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value; // Use your actual cookie name
  
  const user = decodeToken(token); 

  // Security: Kick non-admins out before they even load the JS
  if (!user || user.role !== 'ADMIN') {
    redirect('/creator/dashboard'); 
  }

  return (
    <AdminLayoutClient>
      {children}
    </AdminLayoutClient>
  );
}