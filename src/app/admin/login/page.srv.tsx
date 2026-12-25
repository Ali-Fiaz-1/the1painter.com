import { redirect } from "next/navigation";
import { session } from "@/lib/cms/auth";
import LoginForm from "@/components/admin/LoginForm";
import { login } from "../actions.srv";

export default async function LoginPage() {
  if (await session()) redirect("/admin");
  return (
    <div className="grid min-h-screen place-items-center px-4">
      <LoginForm action={login} />
    </div>
  );
}
