"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AccountPage() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  async function changePw(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await authClient.changePassword({ currentPassword, newPassword });
    setMsg(error ? (error.message ?? "Failed") : "Password changed");
  }

  async function signOut() {
    await authClient.signOut();
    window.location.href = "/admin/login";
  }

  return (
    <div className="space-y-6 max-w-md">
      <h1 className="text-2xl font-semibold">Account</h1>
      <form onSubmit={changePw} className="space-y-4">
        <div><Label>Current password</Label><Input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} /></div>
        <div><Label>New password</Label><Input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} /></div>
        {msg ? <p className="text-sm">{msg}</p> : null}
        <Button type="submit">Change password</Button>
      </form>
      <Button variant="destructive" onClick={signOut}>Sign out</Button>
    </div>
  );
}