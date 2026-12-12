import React from "react";

import "./App.css";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import {
  useSelector,
} from "react-redux";

import Navbar from "./components/layout/NavBar";

import Login from "./components/Login";

import Register from "./components/Register";

import WarehouseList from "./components/warehouse/WarehouseList";

import ShipmentList from "./components/shipment/ShipmentList";

import CarrierList from "./components/carrier/CarrierList";


/* =========================================================
   NORMALIZE ROLE
========================================================= */

function normalizeRole(role) {

  return String(role || "")
    .trim()
    .toUpperCase()
    .replace(/^ROLE_/, "");

}


/* =========================================================
   PROTECTED ROUTE
========================================================= */

function ProtectedRoute({
  children,
}) {

  const {
    token,
  } = useSelector(
    (state) => state.auth
  );


  if (!token) {

    return (
      <Navigate
        to="/login"
        replace
      />
    );

  }


  return children;

}


/* =========================================================
   ROLE PROTECTED ROUTE
========================================================= */

function RoleProtectedRoute({
  children,
  allowedRoles,
  fallback = "/shipments",
}) {

  const {
    token,
    role,
  } = useSelector(
    (state) => state.auth
  );


  if (!token) {

    return (
      <Navigate
        to="/login"
        replace
      />
    );

  }


  const normalizedRole =
    normalizeRole(
      role ||
      localStorage.getItem("role")
    );


  if (
    !allowedRoles.includes(
      normalizedRole
    )
  ) {

    return (
      <Navigate
        to={fallback}
        replace
      />
    );

  }


  return children;

}


/* =========================================================
   SHIPMENT PAGE
========================================================= */

function ShipmentPage() {

  const {
    role,
  } = useSelector(
    (state) => state.auth
  );


  const normalizedRole =
    normalizeRole(
      role ||
      localStorage.getItem("role")
    );


  return (

    <ShipmentList
      mode={
        normalizedRole ===
        "SHIPPER_CLIENT"
          ? "mine"
          : "manage"
      }
    />

  );

}


/* =========================================================
   DEFAULT REDIRECT
========================================================= */

function DefaultRedirect() {

  const {
    role,
  } = useSelector(
    (state) => state.auth
  );


  const normalizedRole =
    normalizeRole(
      role ||
      localStorage.getItem("role")
    );


  /*
   * Dispatcher
   */

  if (
    normalizedRole ===
    "DISPATCHER"
  ) {

    return (
      <Navigate
        to="/shipments"
        replace
      />
    );

  }


  /*
   * Carrier Operator
   */

  if (
    normalizedRole ===
    "CARRIER_OPERATOR"
  ) {

    return (
      <Navigate
        to="/shipments"
        replace
      />
    );

  }


  /*
   * Shipper Client
   */

  if (
    normalizedRole ===
    "SHIPPER_CLIENT"
  ) {

    return (
      <Navigate
        to="/shipments"
        replace
      />
    );

  }


  /*
   * Warehouse Supervisor
   */

  if (
    normalizedRole ===
    "WAREHOUSE_SUPERVISOR"
  ) {

    return (
      <Navigate
        to="/warehouses"
        replace
      />
    );

  }


  /*
   * Logistics Manager
   */

  return (
    <Navigate
      to="/warehouses"
      replace
    />
  );

}


/* =========================================================
   APP
========================================================= */

function App() {

  const {
    token,
  } = useSelector(
    (state) => state.auth
  );


  return (

    <BrowserRouter>

      {token && <Navbar />}


      <Routes>


        {/* =========================================
            PUBLIC ROUTES
        ========================================== */}

        <Route
          path="/login"
          element={
            <Login />
          }
        />


        <Route
          path="/register"
          element={
            <Register />
          }
        />


        {/* =========================================
            ROOT
        ========================================== */}

        <Route
          path="/"
          element={
            <ProtectedRoute>

              <DefaultRedirect />

            </ProtectedRoute>
          }
        />


        {/* =========================================
            WAREHOUSES

            ONLY:
            LOGISTICS_MANAGER
            WAREHOUSE_SUPERVISOR
        ========================================== */}

        <Route
          path="/warehouses"
          element={

            <RoleProtectedRoute
              allowedRoles={[
                "LOGISTICS_MANAGER",
                "WAREHOUSE_SUPERVISOR",
              ]}
              fallback="/shipments"
            >

              <WarehouseList />

            </RoleProtectedRoute>

          }
        />


        {/* =========================================
            SHIPMENTS

            ALL LOGGED-IN ROLES
        ========================================== */}

        <Route
          path="/shipments"
          element={

            <ProtectedRoute>

              <ShipmentPage />

            </ProtectedRoute>

          }
        />


        {/* =========================================
            CARRIERS

            LOGISTICS_MANAGER
            DISPATCHER
        ========================================== */}

        <Route
          path="/carriers"
          element={

            <RoleProtectedRoute
              allowedRoles={[
                "LOGISTICS_MANAGER",
                "DISPATCHER",
              ]}
              fallback="/shipments"
            >

              <CarrierList />

            </RoleProtectedRoute>

          }
        />


        {/* =========================================
            UNKNOWN ROUTE
        ========================================== */}

        <Route
          path="*"
          element={

            <ProtectedRoute>

              <DefaultRedirect />

            </ProtectedRoute>

          }
        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;