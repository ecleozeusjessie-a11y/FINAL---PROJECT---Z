import React, { useEffect, useState } from "react";
import { Button, Modal, Form } from "react-bootstrap";

const DailyAllowanceModal = ({
  show,
  handleClose,
  handleAdd,
  handleUpdate,
  selectedAllowance,
}) => {
  const [formData, setFormData] = useState({
    id: "",
    amount: "",
    allowance_date: "",
    UserId: "",
  });

  // Preload data when editing
  useEffect(() => {
    if (selectedAllowance) {
      setFormData(selectedAllowance);
    } else {
      setFormData({
        id: "",
        amount: "",
        allowance_date: "",
        UserId: "",
      });
    }
  }, [selectedAllowance]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (selectedAllowance) {
      handleUpdate(formData);
    } else {
      handleAdd(formData);
    }
  };

  return (
    <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
      <Modal.Header closeButton>
        <Modal.Title>
          {selectedAllowance ? "Update Allowance" : "Add Allowance"}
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
            <Form.Label>Allowance Date</Form.Label>
            <Form.Control
              type="date"
              name="allowance_date"
              value={formData.allowance_date}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>User ID</Form.Label>
            <Form.Control
              type="text"
              name="UserId"
              value={formData.UserId}
              onChange={handleChange}
              placeholder="Enter User ID"
            />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
        <Button variant="primary" onClick={handleSubmit}>
          {selectedAllowance ? "Update" : "Save"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default DailyAllowanceModal;
