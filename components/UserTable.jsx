import React from "react";
import Table from "react-bootstrap/Table";
import { Button } from "react-bootstrap";
import { MdEdit, MdDelete } from "react-icons/md";

const UserTable = ({ data, handleDelete, handleUpdate }) => {
  return (
    <Table responsive="sm" bordered hover>
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Password</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {data.map((user, key) => {
          return (
            <tr key={key}>
              <td>{key + 1}</td>
              <td>{user.name}</td>
              <td>{user.password}</td>
              <Button
                variant="warning"
                size="sm"
                title="Edit"
                onClick={() => handleUpdate(user)}
              >
                <MdEdit />
              </Button>{" "}
              <Button
                variant="danger"
                title="Delete"
                size="sm"
                onClick={() => handleDelete(user.id)}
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

export default UserTable;
