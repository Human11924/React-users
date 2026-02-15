import React from 'react'
import { useEffect, useState } from 'react';
import UserCard from '../components/UserCard';

function UserPage() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true)

    useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users`)
        .then(res => res.json())
        .then(data => {setUsers(data); setLoading(false);})
    }, []);

    if (loading) {
        return <h2>Загрузка...</h2>
    }
    return (
        <div className='page'>
            <h1 className='page__title'>Пользователи</h1>
            
            <div className='users'>
                {users.map((user) => (<UserCard key={user.id} user={user}/>))}
            </div>
        </div>
    )
}

export default UserPage;
