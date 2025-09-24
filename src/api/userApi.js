const API_URL = process.env.REACT_APP_USER_API_URL;

export const getUsers = async () => {
    const response = await fetch(API_URL);
    if (!response.ok) {
        throw new Error("Failed to fetch users data");
    }
    return response.json();

};


export const addUser = async (userData) => {
    const formData = new FormData();
    Object.keys(userData).forEach((key) => {
        if (userData[key] !== undefined  && userData[key] !== null) {
            formData.append(key, userData[key]);
        }
    });
    const response = await fetch(API_URL, {
        method: "POST",
        body: formData,
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw errorData;
    }

    return response.json();
};

export const editUser = async (id, userData) => {
    const formData = new FormData();
    Object.keys(userData).forEach((key) => {
        if (userData[key] !== undefined && userData[key] !== null) {
            formData.append(key, userData[key]);
        }
    });
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        body: formData,
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw errorData;
    }

    return response.json();
};

export const deleteUser = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw errorData;
    }

    return response.json();
};