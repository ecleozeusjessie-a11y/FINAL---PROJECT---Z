import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import CategoryTable from "../components/CategoryTable";
import CategoryModal from "../components/CategoryModal";
import axios from "axios";

const Category = () => {
  const [show, setShow] = useState(false);
  const [listOfCategory, setListOfCategory] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null); // for editing

  const handleClose = () => {
    setShow(false);
    setSelectedCategory(null);
  };
  const handleShow = () => setShow(true);

  // ✅ Fetch all categories
  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:3005/api/category");
      setListOfCategory(res.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // ✅ Add Category
  const handleAddCategory = async (data) => {
    try {
      await axios.post("http://localhost:3005/api/category/new", data);
      fetchCategories();
      handleClose();
    } catch (error) {
      console.error("Error adding category:", error);
    }
  };

  // ✅ Update Category
  const handleUpdateCategory = async (data) => {
    try {
      await axios.put(`http://localhost:3005/api/category/${data.id}`, data);
      fetchCategories();
      handleClose();
    } catch (error) {
      console.error("Error updating category:", error);
    }
  };

  // ✅ Delete Category
  const handleDeleteCategory = async (id) => {
    try {
      await axios.delete(`http://localhost:3005/api/category/${id}`);
      fetchCategories();
    } catch (error) {
      console.error("Error deleting category:", error);
    }
  };

  // ✅ Handle Edit
  const handleEdit = (category) => {
    setSelectedCategory(category);
    handleShow();
  };

  return (
    <div className="mx-3 mb-4">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Category</Breadcrumb.Item>
      </Breadcrumb>

      <div className="mb-4">
        <h1>Category</h1>
      </div>

      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button variant="success" onClick={handleShow}>
              + Add Category
            </Button>
          </div>
        </Col>
      </Row>

      {/* ✅ Table component (no change inside map) */}
      <CategoryTable
        data={listOfCategory}
        handleDelete={handleDeleteCategory}
        handleUpdate={handleEdit}
      />

      {/* ✅ Modal for add/update */}
      <CategoryModal
        show={show}
        handleClose={handleClose}
        handleAdd={handleAddCategory}
        handleUpdate={handleUpdateCategory}
        selectedCategory={selectedCategory}
      />
    </div>
  );
};

export default Category;
