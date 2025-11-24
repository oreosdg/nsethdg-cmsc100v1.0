import { Link, Outlet, useNavigate } from "react-router-dom";

export default function Dashboard(){
    const navigate = useNavigate();

    function logout(){//we put the logout button within the Dashboard.jsx since this is what the users will see
        localStorage.removeItem("token");
        navigate("/log-in");
    }

    return(
        <>
            <header>
                <button onClick={logout}>Logout</button>
            </header>

            <section>
                <h1>Dashboard</h1>
                <ul>
                    <li><Link to={`/dashboard/monitor-customers`}>Monitor All Customers</Link></li>
                    <li><Link to={`/dashboard/product-list`}>See All Products</Link></li>
                </ul>
            </section>
            <Outlet />
        </>
    )
}