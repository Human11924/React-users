import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";


function UserDetails() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const { id } = useParams();

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then(res => res.json())
            .then(data => {setUser(data); setLoading(false);})
        }, [id]);

    if (loading) {
        return <h2>Загрузка...</h2>;
    }

    return (
        <div className="page">
            <h1 className="page__title">Детали пользователя</h1>

            <div className="user_details">
                <p><strong>ID:</strong> {user.id}</p>
                <p><strong>Name:</strong> {user.name}</p>
                <p><strong>Username:</strong> {user.username}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Phone:</strong> {user.phone}</p>
                <p><strong>Website:</strong> {user.website}</p>
                <p><strong>Company:</strong> {user.company.name}</p>
                <p><strong>City:</strong> {user.address.city}</p>

                <Link to={`/users`} className="user_card__button">Все Пользователи</Link>
            </div>

        </div>
    )
}

export default UserDetails;