import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
const WarehouseMaster = () => {
  return (
  <div className="container mt-5">
  <h4 className="mb-4">Warehouse Master</h4>
      <form className="row my-2 g-4">

        <div className="col-md-6">
          <label className="form-label fw-bold">Warehouse / Store Name *</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter warehouse/store name"
            required
          />
        </div>

        <div className="col-md-6">
          <label className="form-label fw-bold">Code *</label>
          <input
            type="text"
            className="form-control"
            placeholder="Unique code"
            required
          />
        </div>

        <div className="col-md-6">
          <label className="form-label fw-bold">Location / Address</label>
          <textarea
            className="form-control"
            rows="2"
            placeholder="Enter address"
          ></textarea>
        </div>


        <div className="col-md-6">
          <label className="form-label fw-bold">State</label>
          <select className="form-select">
            <option value="">Select State</option>
            <option value="TN">Tamil Nadu</option>
            <option value="KA">Karnataka</option>
            <option value="KL">Kerala</option>
            <option value="MH">Maharashtra</option>
            <option value="DL">Delhi</option>
          </select>
        </div>


        <div className="col-md-6">
          <label className="form-label fw-bold">Contact Person</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter contact person"
          />
        </div>

        <div className="col-md-6">
          <label className="form-label fw-bold">Phone</label>
          <input 
              type="tel"
              className="form-control"
              placeholder="10-digit mobile number"
              maxLength="10"
              minLength="10"
              required
              onInput={(e) => { e.target.value = e.target.value.replace(/\D/g, "");}} 
          />
        </div>


        <div className="col-md-6">
          <label className="form-label fw-bold">Email</label>
          <input
            type="email"
            className="form-control"
            placeholder="example@mail.com"
          />
        </div>

        <div className="col-md-6">
          <label className="form-label fw-bold">Status</label>
          <div className="form-check form-switch mt-2">
            <input
              className="form-check-input"
              type="checkbox"
              id="statusToggle"
              defaultChecked
            />
            <label className="form-check-label" htmlFor="statusToggle">
              Active
            </label>
          </div>
        </div>

        <div className="col-12 text-end">
          <button type="submit" className="btn btn-primary px-5">
            Save Warehouse
          </button>
        </div>
      </form>
    </div>
  );
};

export default WarehouseMaster;
