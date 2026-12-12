import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../store/slices/authSlice";
import { fetchWarehouses } from "../store/slices/warehouseSlice";

function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { status, error } = useSelector((state) => state.auth);

  const warehouses = useSelector((state) => {
    const items = state.warehouses?.items;
    return Array.isArray(items) ? items : [];
  });

  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    role: "SHIPPER_CLIENT",
    warehouseId: "",
  });

  /*
   * Load warehouses when the registration page opens.
   * The actual warehouse names and IDs will come from the backend.
   */
  useEffect(() => {
    dispatch(fetchWarehouses());
  }, [dispatch]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const payload = {
      fullName: formData.fullName,
      username: formData.username,
      email: formData.email,
      password: formData.password,
      role: formData.role,

      warehouseId:
        formData.role === "WAREHOUSE_SUPERVISOR" &&
        formData.warehouseId !== ""
          ? Number(formData.warehouseId)
          : null,
    };

    console.log("REGISTER PAYLOAD:", payload);

    const result = await dispatch(registerUser(payload));

    if (registerUser.fulfilled.match(result)) {
      navigate("/login");
    }
  };

  const getWarehouseName = (warehouse) => {
    return (
      warehouse.name ||
      warehouse.warehouseName ||
      warehouse.location ||
      `Warehouse #${warehouse.id}`
    );
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>CargoCloud</h1>

        <h2>Create Account</h2>

        <p>Create your CargoCloud account</p>

        {error && (
          <div className="alert alert-error" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>

            <input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          {/* Username */}
          <div className="form-group">
            <label htmlFor="username">Username</label>

            <input
              id="username"
              name="username"
              type="text"
              placeholder="Enter username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label htmlFor="email">Email</label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter CargoCloud email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="password">Password</label>

            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* Role */}
          <div className="form-group">
            <label htmlFor="role">Role</label>

            <select
              id="role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <option value="SHIPPER_CLIENT">
                Shipper Client
              </option>

              <option value="LOGISTICS_MANAGER">
                Logistics Manager
              </option>

              <option value="DISPATCHER">
                Dispatcher
              </option>

              <option value="WAREHOUSE_SUPERVISOR">
                Warehouse Supervisor
              </option>

              <option value="CARRIER_OPERATOR">
                Carrier Operator
              </option>
            </select>
          </div>

          {/* Warehouse selection */}
          {formData.role === "WAREHOUSE_SUPERVISOR" && (
            <div className="form-group">
              <label htmlFor="warehouseId">
                Select Warehouse
              </label>

              <select
                id="warehouseId"
                name="warehouseId"
                value={formData.warehouseId}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select a warehouse
                </option>

                {warehouses.map((warehouse) => (
                  <option
                    key={warehouse.id}
                    value={warehouse.id}
                  >
                    {getWarehouseName(warehouse)}
                  </option>
                ))}
              </select>

              {warehouses.length === 0 && (
                <small>
                  No warehouses available.
                </small>
              )}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="auth-button"
            disabled={status === "loading"}
          >
            {status === "loading"
              ? "Registering..."
              : "Register"}
          </button>
        </form>

        <p className="auth-link">
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;