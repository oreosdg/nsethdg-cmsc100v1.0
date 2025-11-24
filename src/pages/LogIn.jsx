import { useState } from "react"; //import links
import { Link, Outlet, useNavigate} from 'react-router-dom';

export default function LogIn(){
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        uEmail: "",
        password: ""
    });

    function handleChange(e){
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    async function handleLogIn(e){
        e.preventDefault();
        
        try{
            const response = await fetch("http://localhost:3000/get-user",{
                method: "POST", //method used
                headers: {"Content-Type": "application/json"}, //header
                body: JSON.stringify(formData)
            });

            const data = await response.json();
            if(data.success){
                localStorage.setItem("token", data.token); //get the token and store it into the local storage
                localStorage.setItem("userType", data.userType); // as well as the userType

                if(data.userType === "Merchant"){ navigate("/dashboard"); //if the user is detected as a "Merchant", it will go to the dashboard
                }else if(data.userType === "Customer"){ navigate("/shop");} //otherwise, it will redirect them to the website itself
            }else{
                alert("Invalid login");
            }
        }catch(err){
            console.error("Error", err);
            alert("Couldn't reach server");
        }
    }

    return(
        <>
            <form onSubmit={handleLogIn}>
                <label htmlFor="email">Email Address: </label>
                <input type="email" id="uEmail" name="uEmail" required onChange={handleChange}></input>
                <br></br>
                <label htmlFor="password">Password: </label>
                <input type="password" id="password" name="password" required onChange={handleChange}></input>
                <br></br>
                <input type="submit" value="Login"></input>
            </form>
            <section>
                <p><Link to={`/sign-up`}>No Account? Sign-Up Now!</Link></p> {/*sign up link*/}
            </section>
            <Outlet />
        </>
    )
}