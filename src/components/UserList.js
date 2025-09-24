import React, { useState, useEffect } from 'react';
import { getUsers } from '../api/userApi';
import DefaultAvatar from '../assets/images/defaultAvatar.jpg';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import IconButton from '@mui/material/IconButton';
import { toast } from "react-toastify";
import {
    Container,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Button,
    Box,
    Grid,
    Dialog,
    DialogTitle,
    DialogActions
} from '@mui/material';
import CustomPagination  from '../components/CustomPagination';


const UserList = ({ users, onAddUserClick, onEditUser, onRemoveUser }) => {

    const [openDialog, setOpenDialog] = useState(false);
    const [selectedUserId, setSelectedUserId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);

    const handleChangePage = (event, newPage) => setPage(newPage);
    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const handleDeleteClick = (id) => {
        setSelectedUserId(id);
        setOpenDialog(true);
    };

    const handleConfirmDelete = async () => {
        if (!selectedUserId) return;
        try {
            setLoading(true);
            await onRemoveUser(selectedUserId);
            toast.success("User deleted successfully!"); 
            setOpenDialog(false);
            setSelectedUserId(null);
        } catch (err) {
            console.error("Error deleting user:", err);
             toast.error("Failed to delete user!");
        } finally {
            setLoading(false);
        }
    };

    const handleCancelDelete = () => {
        setOpenDialog(false);
        setSelectedUserId(null);
    };
    


    return (
        <div>
            <Container disableGutters>
                <Box sx={{ flexGrow: 1 }} className="top-box">
                    <Grid container spacing={2}>
                        <Grid size={8}>
                            <h1>User List</h1>
                        </Grid>
                        <Grid size={4} className="text-right">
                            <Button variant="contained" onClick={onAddUserClick}>Add User</Button>
                        </Grid>
                    </Grid>
                </Box>
                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 950 }} aria-label="user table">
                        <TableHead>
                            <TableRow>
                                <TableCell>Profile</TableCell>
                                <TableCell>Name</TableCell>
                                <TableCell>Role</TableCell>
                                <TableCell>Email</TableCell>
                                <TableCell>Phone Number</TableCell>
                                <TableCell>Created At</TableCell>
                                <TableCell>Updated At</TableCell>
                                <TableCell>Last Login</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {users
                                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                .map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell>
                                            <img
                                                src={item.avatar}
                                                alt={item.name}
                                                width="40"
                                                height="40"
                                                style={{ borderRadius: '50%' }}
                                            />
                                        </TableCell>
                                        <TableCell>{item.name}</TableCell>
                                        <TableCell>{item.role}</TableCell>
                                        <TableCell>{item.email}</TableCell>
                                        <TableCell>{item.phoneNumber}</TableCell>
                                        <TableCell>{item.createdAt}</TableCell>
                                        <TableCell>{item.updatedAt}</TableCell>
                                        <TableCell>{item.lastlogin}</TableCell>
                                        <TableCell>{item.status}</TableCell>
                                        <TableCell sx={{ display: "flex" }}>
                                            <IconButton
                                                aria-label="Edit"
                                                color="primary"
                                                onClick={() => onEditUser(item)}
                                                className='edit-btn'
                                            >
                                                <EditIcon />
                                            </IconButton>
                                            <IconButton
                                                aria-label="delete"
                                                color="error"
                                                onClick={() => handleDeleteClick(item.id)}
                                                disabled={loading}
                                            >
                                                <DeleteIcon />
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>

                <CustomPagination 
                    count={users.length}
                    page={page}
                    rowsPerPage={rowsPerPage}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                />

                <Dialog open={openDialog} onClose={handleCancelDelete}>
                    <DialogTitle>Are you sure you want to delete this user?</DialogTitle>
                    <DialogActions>
                        <Button onClick={handleCancelDelete} color="primary" disabled={loading}>Cancel</Button>
                        <Button onClick={handleConfirmDelete} color="error" disabled={loading}>Delete</Button>
                    </DialogActions>
                </Dialog>
            </Container>
        </div>
    )
}

export default UserList;