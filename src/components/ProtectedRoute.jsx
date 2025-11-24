import { Navigate } from "react-router-dom";//this whole component is to prevent users that
//are not currently logged in
export default function ProtectedRoute({children}){
    const token = localStorage.getItem("token");

    if(!token){
        return <Navigate to="/log-in" replace />
    }

    return children;
}