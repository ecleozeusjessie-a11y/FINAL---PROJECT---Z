import React from "react";
import Table from "react-bootstrap/Table";
import { Button } from "react-bootstrap";
import { MdEdit, MdDelete } from "react-icons/md";

const ExpenseTable = ({ data, handleDelete, handleUpdate }) => {
  return (
    <Table responsive="sm" bordered hover>
      <thead>
        <tr>
          <th>#</th>
          <th>Amount</th>
          <th>Description</th>
          <th>Expense Date</th>
          <th>User ID</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {data.map((expense, key) => {
          return (
            <tr key={key}>
              <td>{key + 1}</td>
              <td>{expense.amount}</td>
              <td>{expense.description}</td>
              <td>{expense.expense_date}</td>
              <td>{expense.CategoryId}</td>
              <td>{expense.UserId}</td>
              <Button
                variant="warning"
                size="sm"
                title="Edit"
                onClick={() => handleUpdate(expense)}
              >
                <MdEdit />
              </Button>{" "}
              <Button
                variant="danger"
                title="Delete"
                size="sm"
                onClick={() => handleDelete(expense.id)}
              >
                <MdDelete />
              </Button>
            </tr>
          );
        })}
      </tbody>
    </Table>
  );
};

export default ExpenseTable;
