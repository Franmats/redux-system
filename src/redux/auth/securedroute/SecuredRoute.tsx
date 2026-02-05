import { useAppSelector } from "../hooks";
import { AuthUI } from "../authui";



export default function SecuredRoute() {
const { token } = useAppSelector(state => state.auth);

if (!token) return <AuthUI />;

return <h2>Dashboard</h2>;
}
