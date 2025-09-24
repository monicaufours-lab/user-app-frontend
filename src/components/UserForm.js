import React, { useState, useEffect } from 'react';

import { useNavigate } from "react-router";
import { TextField, Button, MenuItem, Box, Container, Grid, Card } from "@mui/material";
import { addUser, editUser } from '../api/userApi';
import DefaultAvatar from '../assets/images/defaultAvatar.jpg';


const roles = ["user", "admin"];
const statusOptions = ["active", "inactive"];

const UserForm = ({ setUsers, goBack, selectedUser }) => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "user",
        phoneNumber: "",
        avatar: "",
        status: "active",
    });

    const [avatarPreview, setAvatarPreview] = useState(DefaultAvatar);
    const [avatarFile, setAvatarFile] = useState(null);

    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        if (selectedUser) {
            setFormData({
                name: selectedUser.name || "",
                email: selectedUser.email || "",
                password: "",
                role: selectedUser.role || "user",
                phoneNumber: selectedUser.phoneNumber || "",
                avatar: selectedUser.avatar || "",
                status: selectedUser.status || "active",
            });
            setAvatarPreview(selectedUser.avatar || DefaultAvatar);
        } else {
            setFormData({
                name: "",
                email: "",
                password: "",
                role: "user",
                phoneNumber: "",
                avatar: "",
                status: "active",
            });
            setAvatarPreview(DefaultAvatar);
        }
    }, [selectedUser]);



    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };


    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setAvatarFile(file);
        setAvatarPreview(URL.createObjectURL(file));

        const reader = new FileReader();
        reader.onloadend = () => {
            setAvatarPreview(reader.result);
            setFormData(prev => ({ ...prev, avatar: reader.result }));
        };
        reader.readAsDataURL(file);
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = new FormData();
            // Object.keys(formData).forEach(key => {
            //     if (key === 'avatar' && typeof formData[key] === 'string') return;
            //     data.append(key, formData[key]);
            // });

            Object.keys(formData).forEach(key => {
                if (key === "avatar" && avatarFile) {
                    data.append("avatar", avatarFile);
                } else if (key !== "avatar") {
                    data.append(key, formData[key]);
                }
            });

            if (avatarFile) {
                data.append("avatar", avatarFile);
            }

            let savedUser;
            if (selectedUser) {
                savedUser = await editUser(selectedUser.id, formData);
                setUsers(prev => prev.map(u => (u.id === selectedUser.id ? savedUser : u)));
            } else {
                savedUser = await addUser(formData);
                setUsers(prev => [savedUser, ...prev]);
            }
            goBack();
        } catch (err) {
            setErrors(err.errors || {});
            console.error(err);
        }
    };



    return (
        <Container>
            <Box sx={{ flexGrow: 1 }} className="top-box">
                <Grid container spacing={2}>
                    <Grid size={8}>
                        <h1>User List</h1>
                    </Grid>
                    <Grid size={4} className="text-right">
                        <Button variant="contained" onClick={goBack}>Back</Button>
                    </Grid>
                </Grid>
            </Box>
            <Card sx={{ minWidth: 275, padding:'25px' }}>
                <Box
                    component="form"
                    onSubmit={handleSubmit}
                    sx={{ width: "100%", margin: "50px auto", display: "flex", flexDirection: "column", gap: 2 }}
                >
                    <Grid container spacing={2}>
                        <Grid size={6}>
                            <TextField
                                label="Name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                error={!!errors.name}
                                helperText={errors.name}
                            />
                        </Grid>
                        <Grid size={6}>

                            <TextField
                                label="Email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                error={!!errors.email}
                                helperText={errors.email}
                                required
                            />
                        </Grid>
                        <Grid size={6}>

                            <TextField
                                label="Password"
                                name="password"
                                type="password"
                                value={formData.password}
                                onChange={handleChange}
                                error={!!errors.password}
                                helperText={errors.password || (selectedUser ? "Leave blank to keep current password" : "")}
                                required={!selectedUser}
                            />
                        </Grid>
                        <Grid size={6}>

                            <TextField
                                select
                                label="Role"
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                            >
                                {roles.map((role) => (
                                    <MenuItem key={role} value={role}>
                                        {role}
                                    </MenuItem>
                                ))}
                            </TextField>
                        </Grid>
                        <Grid size={6}>

                            <TextField
                                label="Phone Number"
                                name="phoneNumber"
                                placeholder="+91-XXXXXXXXXX"
                                value={formData.phoneNumber}
                                onChange={handleChange}
                                error={!!errors.phoneNumber}
                                helperText={errors.phoneNumber}
                                required
                            />
                        </Grid>
                        <Grid size={6}>

                            <TextField
                                select
                                label="Status"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                            >
                                {statusOptions.map((status) => (
                                    <MenuItem key={status} value={status}>
                                        {status}
                                    </MenuItem>
                                ))}
                            </TextField>
                        </Grid>
                        <Grid size={6}>

                            {/* <TextField
                        label="Avatar URL"
                        name="avatar"
                        value={formData.avatar}
                        onChange={handleChange}
                        error={!!errors.avatar}
                        helperText={errors.avatar}
                    /> */}
                            <Box className="upload-box">
                                <input type="file" id="upload-img" accept="image/*" onChange={handleFileChange}  />
                                {avatarPreview && <img src={avatarPreview} alt="Avatar Preview" style={{ width: 80, height: 80, borderRadius: '50%' }} />}
                            </Box>
                        </Grid>
                    </Grid>
                <div className='d-flex'>
                        <Button type="submit" variant="contained" color="primary">
                                {selectedUser ? "Update" : "Submit"}
                        </Button>
                        <Button variant="outlined" onClick={goBack}>
                                Cancel
                        </Button>
                    </div>
                </Box>
            </Card>
        </Container>
    )
}

export default UserForm;