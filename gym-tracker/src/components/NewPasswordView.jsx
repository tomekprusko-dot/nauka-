import { useState } from "react";
import Logo from "./Logo";
import { describeAuthError, setNewPassword } from "../sync/supabase";

// Ekran po kliknięciu linku "nowe hasło" z maila.
function NewPasswordView({ onDone }) {
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (password.length < 6) return setError("Hasło musi mieć co najmniej 6 znaków.");
    if (password !== repeat) return setError("Hasła nie są takie same.");
    setBusy(true);
    setError("");
    try {
      await setNewPassword(password);
      setSaved(true);
    } catch (authError) {
      setError(describeAuthError(authError));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="login">
      <div className="login-brand">
        <Logo size={72} />
        <h1>Ławka 120</h1>
      </div>

      {saved ? (
        <div className="login-form">
          <h2>Hasło zmienione</h2>
          <p>
            Jeśli masz appkę na ekranie głównym, otwórz ją teraz i zaloguj się nowym hasłem. Potem appka
            zapamięta Cię na stałe.
          </p>
          <button type="button" className="primary wide" onClick={onDone}>
            Przejdź do treningów tutaj
          </button>
        </div>
      ) : (
        <form className="login-form" onSubmit={handleSubmit}>
          <h2>Ustaw nowe hasło</h2>
          <label htmlFor="new-password">Nowe hasło</label>
          <input
            id="new-password"
            type="password"
            autoComplete="new-password"
            minLength={6}
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <label htmlFor="new-password-repeat">Powtórz hasło</label>
          <input
            id="new-password-repeat"
            type="password"
            autoComplete="new-password"
            minLength={6}
            required
            value={repeat}
            onChange={(event) => setRepeat(event.target.value)}
          />
          {error && <p className="form-error">{error}</p>}
          <button type="submit" className="primary wide" disabled={busy}>
            {busy ? "Chwila…" : "Zapisz hasło"}
          </button>
        </form>
      )}
    </div>
  );
}

export default NewPasswordView;
