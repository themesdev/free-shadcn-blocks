import { AuthHazelmere } from "@/blocks/auth-22";
import { AuthLowband } from "@/blocks/auth-04";

export default function AuthPage() {
  return (
    <main className="divide-y divide-border">
      <AuthHazelmere />
      <AuthLowband />
    </main>
  );
}
