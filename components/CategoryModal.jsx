import React, { useEffect, useState } from "react";
import { Button, Modal, Form } from "react-bootstrap";

const CategoryModal = ({
  show,
  handleClose,
  handleAdd,
  handleUpdate,
  selectedCategory,
}) => {
  const [formData, setFormData] = useState({
    id: "",
    name: "",
  });

  // preload data when editing
  useEffect(() => {
    if (selectedCategory) {
      setFormData(selectedCategory);
    } else {
      setFormData({
        id: "",
        name: "",
      });
    }
  }, [selectedCategory]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (selectedCategory) {
      handleUpdate(formData);
    } else {
      handleAdd(formData);
    }
  };

  return (
    <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
      <Modal.Header closeButton>
        <Modal.Title>
          {selectedCategory ? "Update Category" : "Add Category"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Category Name</Form.Label>
            <Form.Control
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter category name"
            />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
        <Button variant="primary" onClick={handleSubmit}>
          {selectedCategory ? "Update" : "Save"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default CategoryModal;
