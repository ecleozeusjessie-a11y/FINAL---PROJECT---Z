import React, { useEffect, useState } from "react";
import { Button, Modal, Form } from "react-bootstrap";

const UserModal = ({
  show,
  handleClose,
  handleAdd,
  handleUpdate,
  selectedUser,
}) => {
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    password: "",
  });

  // Load data for edit
  useEffect(() => {
    if (selectedUser) {
      setFormData(selectedUser);
    } else {
      setFormData({ id: "", name: "", password: "" });
    }
  }, [selectedUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (selectedUser) {
      handleUpdate(formData);
    } else {
      handleAdd(formData);
    }
  };

  return (
    <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
      <Modal.Header closeButton>
        <Modal.Title>{selectedUser ? "Update User" : "Add User"}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter user name"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
            />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
        <Button variant="primary" onClick={handleSubmit}>
          {selectedUser ? "Update" : "Save"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default UserModal;
