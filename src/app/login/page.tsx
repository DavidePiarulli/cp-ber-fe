"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { loginSchema } from "@/lib/zodSchemas";
import { api } from "@/lib/api";
import { setToken } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("customer@centralparkberlin.demo");
  const [password, setPassword] = useState("Password123!");
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    setError(null);
    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }
    try {
      const res = await api<{ token: string }>("/auth/login", {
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
      <div className="text-lg font-semibold">Login</div>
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
        <Button onClick={submit}>Login</Button>
      </div>
    </Card>
  );
}