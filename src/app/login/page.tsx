"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginAdminPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Password admin salah.");
      }

      router.push("/admin");
      router.refresh();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Gagal masuk.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md space-y-6 py-6">
      <div className="text-center">
        <span className="inline-block rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700">
          Akses Petugas
        </span>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
          Login Admin LaporKu
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Masuk untuk mengelola status laporan dan menulis tanggapan fasilitas sekolah.
        </p>
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {errorMsg}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
      >
        <div>
          <label htmlFor="password" className="block text-sm font-semibold text-slate-800">
            Password Admin
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Masukkan password admin"
            required
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-100"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-red-700 px-4 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Memverifikasi..." : "Masuk ke Panel Admin"}
        </button>
      </form>
    </div>
  );
}