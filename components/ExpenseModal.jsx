import React, { useEffect, useState } from "react";
import { Button, Modal, Form } from "react-bootstrap";

const ExpenseModal = ({
  show,
  handleClose,
  handleAdd,
  handleUpdate,
  selectedExpense,
}) => {
  const [formData, setFormData] = useState({
    id: "",
    amount: "",
    description: "",
    expense_date: "",
    CategoryId: "",
    UserId: "",
  });

  // Load form with selectedExpense for editing
  useEffect(() => {
    if (selectedExpense) {
      setFormData(selectedExpense);
    } else {
      setFormData({
        id: "",
        amount: "",
        description: "",
        expense_date: "",
        CategoryId: "",
        UserId: "",
      });
    }
  }, [selectedExpense]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (selectedExpense) {
      handleUpdate(formData);
    } else {
      handleAdd(formData);
    }
  };

  return (
    <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
      <Modal.Header closeButton>
        <Modal.Title>
          {selectedExpense ? "Update Expense" : "Add Expense"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Amount</Form.Label>
            <Form.Control
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="Enter amount"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter description"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Expense Date</Form.Label>
            <Form.Control
              type="date"
              name="expense_date"
              value={formData.expense_date}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Category ID</Form.Label>
            <Form.Control
              type="text"
              name="CategoryId"
              value={formData.CategoryId}
              onChange={handleChange}
              placeholder="Enter category ID"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>User ID</Form.Label>
            <Form.Control
              type="text"
              name="UserId"
              value={formData.UserId}
              onChange={handleChange}
              placeholder="Enter user ID"
            />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
        <Button variant="primary" onClick={handleSubmit}>
          {selectedExpense ? "Update" : "Save"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ExpenseModal;
