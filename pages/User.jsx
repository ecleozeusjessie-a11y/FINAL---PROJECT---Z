import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import UserTable from "../components/UserTable";
import UserModal from "../components/UserModal";
import axios from "axios";

const User = () => {
  const [show, setShow] = useState(false);
  const [listOfUser, setListOfUser] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null); // for edit

  const handleClose = () => {
    setShow(false);
    setSelectedUser(null);
  };
  const handleShow = () => setShow(true);

  // ✅ Fetch all users
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:3005/api/user");
      setListOfUser(res.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ✅ Add new user
  const handleAddUser = async (userData) => {
    try {
      await axios.post("http://localhost:3005/api/user/new", userData);
      fetchUsers();
      handleClose();
    } catch (error) {
      console.error("Error adding user:", error);
    }
  };

  // ✅ Update existing user
  const handleUpdateUser = async (updatedData) => {
    try {
      await axios.put(
        `http://localhost:3005/api/user/${updatedData.id}`,
        updatedData
      );
      fetchUsers();
      handleClose();
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  // ✅ Delete user
  const handleDeleteUser = async (id) => {
    try {
      await axios.delete(`http://localhost:3005/api/user/${id}`);
      fetchUsers();
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  // When clicking edit button in table
  const handleEdit = (user) => {
    setSelectedUser(user);
    handleShow();
  };

  return (
    <div className="mx-3 mb-4">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>User</Breadcrumb.Item>
      </Breadcrumb>

      <div className="mb-4">
        <h1>List Of User</h1>
      </div>

      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button variant="success" onClick={handleShow}>
              +Add
            </Button>
          </div>
        </Col>
      </Row>

      <UserTable
        data={listOfUser}
        handleDelete={handleDeleteUser}
        handleUpdate={handleEdit}
      />

      <UserModal
        show={show}
        handleClose={handleClose}
        handleAdd={handleAddUser}
        handleUpdate={handleUpdateUser}
        selectedUser={selectedUser}
      />
    </div>
  );
};

export default User;
