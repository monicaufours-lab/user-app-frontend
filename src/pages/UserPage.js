import React, { useState, useEffect } from 'react';
import UserList from '../../src/components/UserList.js';
import UserForm from '../../src/components/UserForm.js';
import { getUsers, deleteUser } from '../api/userApi.js';


const UserPage = () => {
    const [users, setUsers] = useState([]);
    const [view, setView] = useState(() => {
        return localStorage.getItem('userPageView') || 'list';
    });
    const [selectedUser, setSelectedUser] = useState(null);
    

    useEffect(() => {
        getUsers()
            .then((data) => setUsers(data))
            .catch((error) => console.log("Error fetching data:", error));
    }, []);

    useEffect(() => {
        localStorage.setItem('userPageView', view);
    }, [view]);

    const handleAddUserClick = () => {
        setSelectedUser(null);
        setView('form');
    };

    const handleEditUser = (user) => {
        setSelectedUser(user);
        setView('form');
    };

    const handleRemoveUser = async (id) => {
        try {
            await deleteUser(id);
            setUsers(prev => prev.filter(u => u.id !== id));
        } catch (err) {
            console.log("Error deleting user:", err);
        }
    };


    const handleBackClick = () => setView('list');


    return (
        <div>
            {view === 'list' && (
                <UserList
                    users={users}
                    onAddUserClick={handleAddUserClick}
                    onEditUser={handleEditUser}
                    onRemoveUser={handleRemoveUser}
                />
            )}
            {view === 'form' && (
                <UserForm
                    setUsers={setUsers}
                    goBack={handleBackClick}
                    selectedUser={selectedUser}
                />
            )}

        </div>
    )
}

export default UserPage;