
import { Navigate } from "react-router-dom";
import useAuth from "../Hooks/useAuth";

function ProtectedRoute({ children }) {
    const { loggedUser } = useAuth();

    if (!loggedUser) {
        return <Navigate to="/login" />;
    }

    return children;
}

export default ProtectedRoute;
