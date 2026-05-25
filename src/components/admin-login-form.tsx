"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function AdminLoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPending(true);
    setError("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ password })
      });

      if (!response.ok) {
        throw new Error("Auth failed");
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Неверный пароль");
    } finally {
      setPending(false);
    }
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <p className="eyebrow">Админка</p>
      <h1>Вход для кондитера</h1>
      <label>
        Пароль
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Введите пароль"
        />
      </label>
      <button type="submit" className="primary-button" disabled={pending}>
        {pending ? "Вход..." : "Войти"}
      </button>
      {error ? <p className="field-error">{error}</p> : null}
    </form>
  );
}
