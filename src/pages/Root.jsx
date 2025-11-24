import { Link, Outlet, useNavigate} from 'react-router-dom';//import line

export default function Root(){//root links need to be always connected and correct
    const navigate = useNavigate();

    function logout(){//we put the logout button within the Root.jsx since this is what the users will see
        localStorage.removeItem("token");
        navigate("/log-in");
    }

    return (
        <>
            <section>{/* Navbar Here probs*/}
                <button onClick={logout}>Logout</button>
                <ul>
                    <li><Link to={`/`}>Home</Link></li>
                </ul>
            </section>
            <Outlet />
        </>
    )
}