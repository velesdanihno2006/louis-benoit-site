import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE_NAME = "pastry_admin_session";

export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD ?? "sweet-admin-2026";
}

export async function isAdminAuthenticated() {
  const store = await cookies();
  return store.get(COOKIE_NAME)?.value === "authorized";
}

export async function requireAdminAuth() {
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    redirect("/admin/login");
  }
}

export { COOKIE_NAME };
