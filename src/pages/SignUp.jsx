import { useEffect, useState } from "react"; //import links
import { Link, Outlet, useNavigate} from 'react-router-dom';

export default function SignUp(){
    const navigate = useNavigate(); //use from react to redirect to /log-in

    const [formData, setFormData] = useState({ //this is where we will store the data named 'formData'
        fName : "", //concurrently using the handleChange function below
        mName : "",
        lName : "",
        userType : "Customer",
        uEmail : "",
        password : ""
    });

    function handleChange(e){ //whenever an input changes, it will change the input to formData
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    async function handleSubmit(e){
        e.preventDefault(); //prevents normal form submission
        // console.log("Submitted!")

        try{
            const response = await fetch("http://localhost:3000/add-user", {//upon submission,
                method: "POST",//we will manually send the submitted data to the corresponding
                headers: {"Content-Type": "application/json"},//route in the backend server and convert the data to a JSON string
                body: JSON.stringify(formData)
            });
            if(response.ok){
                navigate('/log-in');//if successful, we'll redirect the user to the log-in page
            }else{
                alert("error creating user");//if not, we'll put out an alert that it isnt successful
            }
        }catch(err){
            console.error("Error: ", error);//if we encountered an error,
            alert("Could not reach server")//we'll print the error and say that we couldnt reach the server
        }
    }

    return(
        <>
            <form onSubmit={handleSubmit}>
                <label htmlFor="fName">First Name: </label>
                <input type="text" id="fName" name="fName" required onChange={handleChange}></input>
                <br></br>
                <label htmlFor="mName">Middle Name: </label>
                <input type="text" id="mName" name="mName" required onChange={handleChange}></input>
                <br></br>
                <label htmlFor="lName">Last Name: </label>
                <input type="text" id="lName" name="lName" required onChange={handleChange}></input>
                <br></br>
                <label htmlFor="uEmail">Email Address: </label>
                <input type="email" id="uEmail" name="uEmail" required onChange={handleChange}></input>
                <br></br>
                <label htmlFor="password">Password: </label>
                <input type="password" id="password" name="password" required onChange={handleChange}></input>
                <br></br>
                <input type="submit" value="Sign-up"></input>
            </form>
            <section>
                <p><Link to={`/log-in`}>Log In</Link></p> {/*log-in link*/}
            </section>
            <Outlet />
        </>
    )
}