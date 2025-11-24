import { useEffect, useState } from "react"; //import links

export default function MonitorCustomers(){
    const [customers, setCustomers] = useState([]);

    useEffect(() => {
        const fetchCustomers = async() => {
            try {
                const response = await fetch("http://localhost:3000/get-all-customers", {
                    method: "POST",
                    headers: {"Content-Type": "application/json"},
                    body: JSON.stringify({})
                });

                const data = await response.json();
                if(!data.success){
                    alert("Couldn't find any customers");
                    setCustomers([]);
                }else{
                    setCustomers(Array.isArray(data.allCustomers) ? data.allCustomers : []);
                }
            }catch(err){
                console.error("Error", err);
            }
        };

        fetchCustomers();
    }, []);

    return(
        <>
            <section>
                Current Number of Customers: {customers.length}
            </section>
            <ol>
                {customers.map((customer, i) =>
                    <li key={i}>{customer.fName} {customer.mName} {customer.lName}</li>
                )}
            </ol>
        </>
    )
}