"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { registerSchema } from "@/lib/zodSchemas";
import { api } from "@/lib/api";
import { setToken } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    setError(null);
    const parsed = registerSchema.safeParse({ email, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }
    try {
      const res = await api<{ token: string }>("/auth/register", {
        method: "POST",
        body: JSON.stringify(parsed.data)
      });
      setToken(res.token);
      router.push("/customer/bookings");
    } catch (e: any) {
      setError(e.message);
    }
  }

  return (
    <Card className="max-w-md">
      <div className="text-lg font-semibold">Register</div>
      <div className="mt-4 space-y-3">
        <div>
          <div className="mb-1 text-xs text-gray-600">Email</div>
          <Input value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <div className="mb-1 text-xs text-gray-600">Password</div>
          <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {error && <div className="text-sm text-red-600">{error}</div>}
        <Button onClick={submit}>Create account</Button>
      </div>
    </Card>
  );
}