import { useAppDispatch, useAppSelector } from "./hooks";

//useAppdispatch ---> para disparar acciones
//useAppSelector ---> para leer del estado
import { useNavigate } from "react-router-dom";
import { loginThunk } from "./authThunks";
export function AuthUI() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      await dispatch(
        loginThunk({
          email: "test@mail.com",
          password: "123456",
        })
      ).unwrap();

      // ✅ solo si salió bien
      navigate("/dashboard");
    } catch (error) {
      // ❌ error real del thunk
      alert(error);
    }
  };
  
  return (
    
  
  
  <button onClick={handleLogin}>Login</button>);
}
