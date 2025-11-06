import React from "react";
import Table from "react-bootstrap/Table";

const CategoryTable = ({ data }) => {
  return (
    <Table responsive="sm" bordered hover>
      <thead className="table-success">
        <tr>
          <th>ID</th>
          <th>Name</th>
        </tr>
      </thead>
      <tbody>
        {data.length > 0 ? (
          data.map((category, key) => (
            <tr key={key}>
              <td>{key + 1}</td>
              <td>{category.name}</td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="6" className="text-center">
              No category found
            </td>
          </tr>
        )}
      </tbody>
    </Table>
  );
};

export default CategoryTable;
