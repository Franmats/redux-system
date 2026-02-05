import { useAppDispatch, useAppSelector } from "../hooks";
import { authStart, authSuccess, authFailure, logout } from "../slices/auth.slice";

export function AuthPanel() {
  const dispatch = useAppDispatch();
  const { user, loading, error, isAuthenticated } = useAppSelector(s => s.auth);

  const handleLogin = async () => {
    dispatch(authStart());
    try {
      // ejemplo: llamada a tu API
      const userFromApi = { id: "1", email: "test@mail.com", name: "Franco" };
      dispatch(authSuccess({ user: userFromApi, token: null }));
    } catch {
      dispatch(authFailure("Credenciales inválidas"));
    }
  };

  return (
    <div>
      {isAuthenticated ? (
        <>
          <p>Hola {user?.name ?? user?.email}</p>
          <button onClick={() => dispatch(logout())}>Salir</button>
        </>
      ) : (
        <button onClick={handleLogin} disabled={loading}>
          {loading ? "Ingresando..." : "Ingresar"}
        </button>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
