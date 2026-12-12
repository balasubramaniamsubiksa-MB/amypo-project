import React from "react";

import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  logout,
} from "../../store/slices/authSlice";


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
   NAVBAR
========================================================= */

function Navbar() {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const {
    username,
    role,
  } = useSelector(
    (state) => state.auth
  );


  /* =========================================
     ROLE
  ========================================== */

  const normalizedRole =
    normalizeRole(
      role ||
      localStorage.getItem("role")
    );


  const isDispatcher =
    normalizedRole ===
    "DISPATCHER";


  const isCarrierOperator =
    normalizedRole ===
    "CARRIER_OPERATOR";


  const isWarehouseSupervisor =
    normalizedRole ===
    "WAREHOUSE_SUPERVISOR";


  const isShipperClient =
    normalizedRole ===
    "SHIPPER_CLIENT";


  const isLogisticsManager =
    normalizedRole ===
    "LOGISTICS_MANAGER";


  /* =========================================
     NAVIGATION PERMISSIONS
  ========================================== */

  /*
   * Carrier Operator:
   * ONLY Shipments.
   */

  const carrierOperatorOnly =
    isCarrierOperator;


  /*
   * Dispatcher:
   * Shipments + Carriers.
   */

  const dispatcherOnly =
    isDispatcher;


  /*
   * Warehouse navigation.
   *
   * Dispatcher and Carrier Operator
   * do not get Warehouse navigation.
   */

  const showWarehouseNav =
    !carrierOperatorOnly &&
    !dispatcherOnly;


  /*
   * Carrier navigation.
   *
   * Logistics Manager and Dispatcher
   * can view Carriers.
   */

  const showCarrierNav =
    isLogisticsManager ||
    isDispatcher;


  /*
   * Default brand destination.
   */

  let defaultPath =
    "/warehouses";


  if (
    carrierOperatorOnly ||
    dispatcherOnly ||
    isShipperClient
  ) {

    defaultPath =
      "/shipments";

  }


  if (
    isWarehouseSupervisor
  ) {

    defaultPath =
      "/warehouses";

  }


  /* =========================================
     LOGOUT
  ========================================== */

  const handleLogout = () => {

    dispatch(
      logout()
    );

    navigate(
      "/login"
    );
  };


  /* =========================================
     RENDER
  ========================================== */

  return (

    <header className="navbar">

      {/* =====================================
          BRAND
      ====================================== */}

      <Link
        to={defaultPath}
        className="navbar-brand"
      >

        <div className="navbar-logo">
          C
        </div>

        <div className="navbar-brand-name">
          Cargo<span>Cloud</span>
        </div>

      </Link>


      {/* =====================================
          NAVIGATION
      ====================================== */}

      <nav className="navbar-menu">

        {/* ===================================
            WAREHOUSES
        ==================================== */}

        {showWarehouseNav && (

          <Link
            to="/warehouses"
            className={`navbar-menu-link ${
              location.pathname.startsWith(
                "/warehouses"
              )
                ? "active"
                : ""
            }`}
          >

            Warehouses

          </Link>

        )}


        {/* ===================================
            CARRIERS
        ==================================== */}

        {showCarrierNav && (

          <Link
            to="/carriers"
            className={`navbar-menu-link ${
              location.pathname.startsWith(
                "/carriers"
              )
                ? "active"
                : ""
            }`}
          >

            Carriers

          </Link>

        )}


        {/* ===================================
            SHIPMENTS
        ==================================== */}

        <Link
          to="/shipments"
          className={`navbar-menu-link ${
            location.pathname.startsWith(
              "/shipments"
            )
              ? "active"
              : ""
          }`}
        >

          Shipments

        </Link>

      </nav>


      {/* =====================================
          ACCOUNT
      ====================================== */}

      <div className="navbar-account">

        <div className="navbar-avatar">

          {username
            ? username
                .charAt(0)
                .toUpperCase()
            : "U"}

        </div>


        <div className="navbar-account-info">

          <strong>
            {username || "User"}
          </strong>

          <span>
            {normalizedRole || "USER"}
          </span>

        </div>


        <button
          type="button"
          className="navbar-logout"
          onClick={
            handleLogout
          }
        >

          Logout

        </button>

      </div>

    </header>
  );
}

export default Navbar;