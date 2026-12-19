"use client";
import { useRef, useState } from "react";
export function Login({
  role,
  home,
  modal = false,
}: {
  role: string;
  home: string;
  modal?: boolean;
}) {
  const [error, set] = useState("");
  const [busy, wait] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  return (
    <form
      className="mx-auto w-full max-w-sm"
      onSubmit={async (e) => {
        e.preventDefault();
        wait(true);
        set("");
        try {
          const result = await fetch("/api/session", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ code: input.current?.value }),
          });
          if (!result.ok) {
            set(
              result.status === 401
                ? "Incorrect demo code"
                : "Demo access is disabled",
            );
            input.current?.select();
            return;
          }
          window.location.assign(home);
        } catch {
          set("Could not reach this app");
        } finally {
          wait(false);
        }
      }}
    >
      {!modal && <h2>{role} · Demo sign-in</h2>}
      <label>
        Please enter your code
        <input
          autoFocus
          ref={input}
          aria-label="Login code"
          type="password"
          inputMode="numeric"
          maxLength={4}
          minLength={4}
          required
          className="bg-orange-100! text-center tracking-widest"
        />
      </label>
      <button disabled={busy} className="primary">
        {busy ? "Checking…" : "Continue"}
      </button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
