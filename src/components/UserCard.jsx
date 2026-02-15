import React from "react";
import { Link } from "react-router-dom";

function UserCard({user}) {
    return (
        <div className="user_card">
            <h3 className="user_card__name">{user.name}</h3>
            <p className="user_card__username">{user.username}</p>
            <p className="user_card__email">{user.email}</p>
            <p className="user_card__phone">{user.phone}</p>
            {/* <p className="user_card__website">{user.website}</p>
            <p className="user_card__company_name">{user.company_name}</p>
            <p className="user_card__addres.city">{user.addres.city}</p> */}

            <Link to={`/users/${user.id}`} className="user_card__button">Подробнее</Link>
        </div>
    )
    
}

export default UserCard;