import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import DailyAllowanceTable from "../components/DailyAllowanceTable";
import DailyAllowanceModal from "../components/DailyAllowanceModal";
import axios from "axios";

const DailyAllowance = () => {
  const [show, setShow] = useState(false);
  const [listOfDailyAllowance, setListOfDailyAllowance] = useState([]);
  const [selectedAllowance, setSelectedAllowance] = useState(null); // For editing

  const handleClose = () => {
    setShow(false);
    setSelectedAllowance(null);
  };
  const handleShow = () => setShow(true);

  // ✅ Fetch all allowances
  const fetchDailyAllowance = async () => {
    try {
      const res = await axios.get("http://localhost:3005/api/dailyallowance");
      setListOfDailyAllowance(res.data);
    } catch (error) {
      console.error("Error fetching daily allowances:", error);
    }
  };

  useEffect(() => {
    fetchDailyAllowance();
  }, []);

  // ✅ Add Allowance
  const handleAddAllowance = async (data) => {
    try {
      await axios.post("http://localhost:3005/api/dailyallowance/new", data);
      fetchDailyAllowance();
      handleClose();
    } catch (error) {
      console.error("Error adding allowance:", error);
    }
  };

  // ✅ Update Allowance
  const handleUpdateAllowance = async (data) => {
    try {
      await axios.put(
        `http://localhost:3005/api/dailyallowance/${data.id}`,
        data
      );
      fetchDailyAllowance();
      handleClose();
    } catch (error) {
      console.error("Error updating allowance:", error);
    }
  };

  // ✅ Delete Allowance
  const handleDeleteAllowance = async (id) => {
    try {
      await axios.delete(`http://localhost:3005/api/dailyallowance/${id}`);
      fetchDailyAllowance();
    } catch (error) {
      console.error("Error deleting allowance:", error);
    }
  };

  // ✅ Handle Edit click
  const handleEdit = (allowance) => {
    setSelectedAllowance(allowance);
    handleShow();
  };

  return (
    <div className="mx-3 mb-4">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Daily Allowance</Breadcrumb.Item>
      </Breadcrumb>

      <div className="mb-4">
        <h1>List Of Daily Allowance</h1>
      </div>

      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button variant="success" onClick={handleShow}>
              + Add Allowance
            </Button>
          </div>
        </Col>
      </Row>

      <DailyAllowanceTable
        data={listOfDailyAllowance}
        handleDelete={handleDeleteAllowance}
        handleUpdate={handleEdit}
      />

      <DailyAllowanceModal
        show={show}
        handleClose={handleClose}
        handleAdd={handleAddAllowance}
        handleUpdate={handleUpdateAllowance}
        selectedAllowance={selectedAllowance}
      />
    </div>
  );
};

export default DailyAllowance;
