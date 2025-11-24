import { Navigate } from "react-router-dom";//this whole component is to prevent users that
//are not currently logged in
export default function ProtectAdmin({children}){
    const token = localStorage.getItem("token");
    const userType = localStorage.getItem("userType");

    if(!token){
        return <Navigate to="/log-in" replace />
    }

    if(userType !== "Merchant"){
        return <Navigate to="/" replace />
    }

    return children;
}