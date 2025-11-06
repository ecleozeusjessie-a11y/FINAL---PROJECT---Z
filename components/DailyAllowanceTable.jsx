import React from "react";
import Table from "react-bootstrap/Table";

const DailyAllowanceTable = ({ data }) => {
  return (
    <Table responsive="sm" bordered hover>
      <thead className="table-success">
        <tr>
          <th>ID</th>
          <th>Amount</th>
          <th>Allowance Date</th>
          <th>User ID</th>
        </tr>
      </thead>
      <tbody>
        {data.length > 0 ? (
          data.map((dailyallowance, key) => (
            <tr key={key}>
              <td>{key + 1}</td>
              <td>{dailyallowance.amount}</td>
              <td>{dailyallowance.allowance_date}</td>
              <td>{dailyallowance.UserId}</td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="4" className="text-center">
              No allowance found
            </td>
          </tr>
        )}
      </tbody>
    </Table>
  );
};

export default DailyAllowanceTable;
