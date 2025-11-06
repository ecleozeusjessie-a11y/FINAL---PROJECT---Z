import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import ExpenseTable from "../components/ExpenseTable";
import ExpenseModal from "../components/ExpenseModal";
import axios from "axios";

const Expense = () => {
  const [show, setShow] = useState(false);
  const [listOfExpense, setListOfExpense] = useState([]);
  const [selectedExpense, setSelectedExpense] = useState(null); // for edit

  const handleClose = () => {
    setShow(false);
    setSelectedExpense(null);
  };
  const handleShow = () => setShow(true);

  // ✅ Get all expenses
  const fetchExpenses = async () => {
    try {
      const res = await axios.get("http://localhost:3005/api/expense");
      setListOfExpense(res.data);
    } catch (error) {
      console.error("Error fetching expenses:", error);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  // ✅ Add expense
  const handleAddExpense = async (expenseData) => {
    try {
      await axios.post("http://localhost:3005/api/expense/new", expenseData);
      fetchExpenses();
      handleClose();
    } catch (error) {
      console.error("Error adding expense:", error);
    }
  };

  // ✅ Update expense
  const handleUpdateExpense = async (updatedExpense) => {
    try {
      await axios.put(
        `http://localhost:3005/api/expense/${updatedExpense.id}`,
        updatedExpense
      );
      fetchExpenses();
      handleClose();
    } catch (error) {
      console.error("Error updating expense:", error);
    }
  };

  // ✅ Delete expense
  const handleDeleteExpense = async (id) => {
    try {
      await axios.delete(`http://localhost:3005/api/expense/${id}`);
      fetchExpenses();
    } catch (error) {
      console.error("Error deleting expense:", error);
    }
  };

  // ✅ Handle when clicking edit
  const handleEdit = (expense) => {
    setSelectedExpense(expense);
    handleShow();
  };

  return (
    <div className="mx-3 mb-4">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Expense</Breadcrumb.Item>
      </Breadcrumb>

      <div className="mb-4">
        <h1>List Of Expense</h1>
      </div>

      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button variant="success" onClick={handleShow}>
              + Add Expense
            </Button>
          </div>
        </Col>
      </Row>

      <ExpenseTable
        data={listOfExpense}
        handleDelete={handleDeleteExpense}
        handleUpdate={handleEdit}
      />

      <ExpenseModal
        show={show}
        handleClose={handleClose}
        handleAdd={handleAddExpense}
        handleUpdate={handleUpdateExpense}
        selectedExpense={selectedExpense}
      />
    </div>
  );
};

export default Expense;
