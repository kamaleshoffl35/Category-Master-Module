import axios from "axios";
import React, { useEffect, useState } from "react"
import { MdOutlineCategory } from "react-icons/md";
import { RiFunctionAddLine } from "react-icons/ri";
import { MdDeleteForever } from "react-icons/md";
const Category = () => {
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState({
    parental_id: "",
    name: "",
    code: "",
    description: "",
    status: false
  })
  useEffect(() => {
    axios.get("http://localhost:5000/api/categories")
      .then(res => setCategories(res.data))
      .catch(err => console.error(err))
  }, [])
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post("http://localhost:5000/api/categories", form)
      setCategories([...categories, res.data])
      setForm({
        parental_id: "",
        name: "",
        code: "",
        description: "",
        status: false,
      })
    }
    catch (err) {
      console.error(err.response?.data || err.message);
    }
  }
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/categories/${id}`);
      setCategories(categories.filter((c) => c._id !== id));
    } catch (err) {
      console.error(err);
    }
  };
  return (

    <div className="container mt-4 bg-gradient-warning">
      <h2 className="mb-4"><span className="text-success"><MdOutlineCategory /></span>  <b>CATEGORY MASTER</b></h2>
      <form className="row g-3" onSubmit={handleSubmit}>
        <div className="col-md-6">
          <label className="form-label">Category ID</label>
          <input type="text" className="form-control bg-light" name="parental_id" value={form.parental_id} onChange={handleChange} required />
        </div>
        <div className="col-md-6">
          <label className="form-label">Category Name</label>
          <input type="text" className="form-control bg-light" name="name" value={form.name} onChange={handleChange} required />
        </div>
        <div className="col-md-6">
          <label className="form-label">Category Code</label>
          <input type="text" className="form-control bg-light" name="code" value={form.code} onChange={handleChange} required />
        </div>
        <div className="col-md-6">
          <label className="form-label">Item Name(e.g Electronics - Mobile Phones or Laptops)</label>
          <input type="text" className="form-control bg-light" name="description" value={form.description} onChange={handleChange} required />
        </div>

        {/* Status Toggle */}
        <div className="col-md-4 form-check">
          <label className="form-check-label">Status</label>
          <input
            type="checkbox"
            className="form-check-input" name="status" checked={form.status} onChange={handleChange}


          />
        </div>
        <div className="col-12">
          <button type="submit" className="btn btn-primary">
            <span className="text-warning"><RiFunctionAddLine /></span>
            Add Category
          </button>
        </div>
      </form><br />

      <div className=" card shadow-sm">
        <div className="card-body">
          <h5 className="mb-3">Category Tree</h5>
          <table className="table table-bordered table-striped">
            <thead className="table-dark">

              <tr>
                <th className="fw-bold">Category ID</th>
                <th className="fw-bold">Category Name</th>
                <th className="fw-bold">Category code</th>
                <th className="fw-bold">Item Name</th>
                <th className="fw-bold">Status</th>
                <th className="fw-bold">Actions</th>

              </tr>
            </thead>
            <tbody>
              {categories.map(c => (
                <>
                  <tr key={c.id}>
                    <td>{c.parental_id}</td>
                    <td>{c.name}</td>
                    <td>{c.code}</td>
                    <td>{c.description}</td>
                    <td className={c.status ? "text-success" : "text-danger"}>{c.status ? "Active" : "Inactive"}</td>
                    <td>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c._id)} >
                        <span className="text-warning">

                          <MdDeleteForever />

                        </span>
                        Delete
                      </button>
                    </td>
                  </tr>
                </>
              )
              )
              }


            </tbody>
          </table>

        </div>
      </div>
    </div>
  )
}

export default Category