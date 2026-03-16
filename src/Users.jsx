import { use } from "react"

export default function Users({ promiseUsers }) {

    const usersContent = use(promiseUsers);

    return (
        <div style={{ border: "3px solid gold", borderRadius: "20px", margin: "auto", padding: "50px" }}>
            <h3>Name: {usersContent.name}</h3>
            <p>City: {usersContent.city}</p>
            <p>Company Name: {usersContent.company.name}</p>
        </div>
    )
}