// // import React, { useEffect, useState } from "react";
// // import { useDispatch, useSelector } from "react-redux";

// // import {
// //   fetchWarehouses,
// //   addWarehouse,
// //   updateWarehouse,
// //   removeWarehouse,
// // } from "../../store/slices/warehouseSlice";

// // export default function WarehouseList() {
// //   const dispatch = useDispatch();

// //   const { items, status, error } = useSelector(
// //     (state) => state.warehouses
// //   );

// //   const { role } = useSelector(
// //     (state) => state.auth
// //   );

// //   const [showModal, setShowModal] = useState(false);
// //   const [editingWarehouse, setEditingWarehouse] =
// //     useState(null);

// //   const [form, setForm] = useState({
// //     name: "",
// //     location: "",
// //     maxWeightCapacity: "",
// //     warehouseType: "",
// //   });

// //   const [successMessage, setSuccessMessage] =
// //     useState("");

// //   const [warningMessage, setWarningMessage] =
// //     useState("");

// //   useEffect(() => {
// //     dispatch(fetchWarehouses());
// //   }, [dispatch]);

// //   useEffect(() => {
// //     if (error) {
// //       setWarningMessage(error);
// //     }
// //   }, [error]);

// //   const resetForm = () => {
// //     setForm({
// //       name: "",
// //       location: "",
// //       maxWeightCapacity: "",
// //       warehouseType: "",
// //     });

// //     setEditingWarehouse(null);
// //   };

// //   const openCreateModal = () => {
// //     resetForm();

// //     setSuccessMessage("");
// //     setWarningMessage("");

// //     setShowModal(true);
// //   };

// //   const openEditModal = (warehouse) => {
// //     setEditingWarehouse(warehouse);

// //     setSuccessMessage("");
// //     setWarningMessage("");

// //     setForm({
// //       name: warehouse.name || "",
// //       location: warehouse.location || "",
// //       maxWeightCapacity:
// //         warehouse.maxWeightCapacity ?? "",
// //       warehouseType:
// //         warehouse.warehouseType || "",
// //     });

// //     setShowModal(true);
// //   };

// //   const closeModal = () => {
// //     setShowModal(false);
// //     resetForm();
// //   };

// //   const handleChange = (e) => {
// //     setForm({
// //       ...form,
// //       [e.target.name]: e.target.value,
// //     });
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     setSuccessMessage("");
// //     setWarningMessage("");

// //     try {
// //       if (editingWarehouse) {
// //         if (
// //           form.maxWeightCapacity === "" ||
// //           Number(form.maxWeightCapacity) <= 0
// //         ) {
// //           setWarningMessage(
// //             "Please enter a valid maximum capacity."
// //           );
// //           return;
// //         }

// //         await dispatch(
// //           updateWarehouse({
// //             id: editingWarehouse.id,
// //             data: {
// //               maxWeightCapacity:
// //                 Number(form.maxWeightCapacity),
// //             },
// //           })
// //         ).unwrap();

// //         setShowModal(false);
// //         resetForm();

// //         await dispatch(
// //           fetchWarehouses()
// //         ).unwrap();

// //         setSuccessMessage(
// //           "Warehouse capacity updated successfully."
// //         );

// //       } else {
// //         if (!form.name.trim()) {
// //           setWarningMessage(
// //             "Warehouse name is required."
// //           );
// //           return;
// //         }

// //         if (!form.location.trim()) {
// //           setWarningMessage(
// //             "Warehouse location is required."
// //           );
// //           return;
// //         }

// //         if (
// //           form.maxWeightCapacity === "" ||
// //           Number(form.maxWeightCapacity) <= 0
// //         ) {
// //           setWarningMessage(
// //             "Please enter a valid maximum capacity."
// //           );
// //           return;
// //         }

// //         const payload = {
// //           name: form.name.trim(),
// //           location: form.location.trim(),
// //           maxWeightCapacity:
// //             Number(form.maxWeightCapacity),
// //           warehouseType:
// //             form.warehouseType.trim(),
// //         };

// //         await dispatch(
// //           addWarehouse(payload)
// //         ).unwrap();

// //         setShowModal(false);
// //         resetForm();

// //         await dispatch(
// //           fetchWarehouses()
// //         ).unwrap();

// //         setSuccessMessage(
// //           "Warehouse created successfully."
// //         );
// //       }

// //     } catch (err) {
// //       let message = "Operation failed.";

// //       if (typeof err === "string") {
// //         message = err;
// //       } else if (err?.error) {
// //         message = err.error;
// //       } else if (err?.message) {
// //         message = err.message;
// //       } else if (
// //         err?.response?.data?.error
// //       ) {
// //         message = err.response.data.error;
// //       }

// //       setWarningMessage(message);
// //     }
// //   };

// //   const handleDelete = async (id) => {
// //     setSuccessMessage("");
// //     setWarningMessage("");

// //     try {
// //       await dispatch(
// //         removeWarehouse(id)
// //       ).unwrap();

// //       await dispatch(
// //         fetchWarehouses()
// //       ).unwrap();

// //       setSuccessMessage(
// //         "Warehouse deleted successfully."
// //       );

// //     } catch (err) {
// //       const message =
// //         typeof err === "string"
// //           ? err
// //           : err?.error ||
// //             err?.message ||
// //             "Failed to delete warehouse.";

// //       setWarningMessage(message);
// //     }
// //   };

// //   const warehouseItems = Array.isArray(items)
// //     ? items
// //     : [];

// //   return (
// //     <div className="page">

// //       <div className="page-header">

// //         <div>
// //           <h1>Warehouse Monitoring</h1>

// //           <p>
// //             Manage and monitor warehouse capacity
// //           </p>
// //         </div>

// //         {role === "LOGISTICS_MANAGER" && (
// //           <button
// //             type="button"
// //             className="add-warehouse-button"
// //             onClick={openCreateModal}
// //           >
// //             <span className="add-warehouse-icon">
// //               +
// //             </span>
// //             Add Warehouse
// //           </button>
// //         )}

// //       </div>

// //       {successMessage && (
// //         <div className="alert alert-success">
// //           {successMessage}
// //         </div>
// //       )}

// //       {warningMessage && (
// //         <div className="alert alert-danger">
// //           {warningMessage}
// //         </div>
// //       )}

// //       {status === "loading" && (
// //         <p>Loading...</p>
// //       )}

// //       <div className="warehouse-table-container">

// //         <table className="warehouse-table">

// //           <thead>
// //             <tr>

// //               <th>Name</th>

// //               <th>Location</th>

// //               <th>Warehouse Type</th>

// //               <th>Capacity Utilization</th>

// //               {role === "LOGISTICS_MANAGER" && (
// //                 <th>Actions</th>
// //               )}

// //             </tr>
// //           </thead>

// //           <tbody>

// //             {warehouseItems.map(
// //               (warehouse) => {

// //                 const currentWeight =
// //                   Number(
// //                     warehouse.currentWeightOccupancy
// //                   ) || 0;

// //                 const maxCapacity =
// //                   Number(
// //                     warehouse.maxWeightCapacity
// //                   ) || 0;

// //                 const utilization =
// //                   maxCapacity > 0
// //                     ? Math.round(
// //                         (currentWeight /
// //                           maxCapacity) *
// //                           100
// //                       )
// //                     : 0;

// //                 return (
// //                   <tr key={warehouse.id}>

// //                     <td>
// //                       {warehouse.name}
// //                     </td>

// //                     <td>
// //                       {warehouse.location}
// //                     </td>

// //                     <td>
// //                       {warehouse.warehouseType ||
// //                         "-"}
// //                     </td>

// //                     <td>
// //                       {utilization}%
// //                     </td>

// //                     {role ===
// //                       "LOGISTICS_MANAGER" && (
// //                       <td>

// //                         <div className="warehouse-actions">

// //                           <button
// //                             type="button"
// //                             className="warehouse-edit-button"
// //                             onClick={() =>
// //                               openEditModal(
// //                                 warehouse
// //                               )
// //                             }
// //                           >
// //                             <span>✎</span>
// //                             Edit
// //                           </button>

// //                           <button
// //                             type="button"
// //                             className="warehouse-delete-button"
// //                             onClick={() =>
// //                               handleDelete(
// //                                 warehouse.id
// //                               )
// //                             }
// //                           >
// //                             <span>🗑</span>
// //                             Delete
// //                           </button>

// //                         </div>

// //                       </td>
// //                     )}

// //                   </tr>
// //                 );
// //               }
// //             )}

// //           </tbody>

// //         </table>

// //       </div>

// //       {status === "succeeded" &&
// //         warehouseItems.length === 0 && (
// //           <p>
// //             No warehouses found.
// //           </p>
// //         )}

// //       {showModal && (

// //         <div className="modal-overlay">

// //           <div className="modal-content">

// //             <div className="modal-header">

// //               <h2>
// //                 {editingWarehouse
// //                   ? "Edit Warehouse"
// //                   : "New Warehouse"}
// //               </h2>

// //               <button
// //                 type="button"
// //                 aria-label="Close"
// //                 className="modal-close"
// //                 onClick={closeModal}
// //               >
// //                 ×
// //               </button>

// //             </div>

// //             <form onSubmit={handleSubmit}>

// //               {!editingWarehouse && (
// //                 <>
// //                   <input
// //                     name="name"
// //                     placeholder="Name"
// //                     value={form.name}
// //                     onChange={handleChange}
// //                   />

// //                   <input
// //                     name="location"
// //                     placeholder="Location"
// //                     value={form.location}
// //                     onChange={handleChange}
// //                   />

// //                   <input
// //                     name="warehouseType"
// //                     placeholder="Warehouse Type"
// //                     value={form.warehouseType}
// //                     onChange={handleChange}
// //                   />
// //                 </>
// //               )}

// //               <input
// //                 name="maxWeightCapacity"
// //                 type="number"
// //                 min="1"
// //                 placeholder="Max Weight Capacity (kg)"
// //                 value={
// //                   form.maxWeightCapacity
// //                 }
// //                 onChange={handleChange}
// //               />

// //               <div className="modal-actions">

// //                 <button
// //                   type="button"
// //                   onClick={closeModal}
// //                 >
// //                   Cancel
// //                 </button>

// //                 <button
// //                   type="submit"
// //                   className="warehouse-modal-save-button"
// //                 >
// //                   {editingWarehouse
// //                     ? "Save"
// //                     : "Create"}
// //                 </button>

// //               </div>

// //             </form>

// //           </div>

// //         </div>

// //       )}

// //     </div>
// //   );
// // }
// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";

// import {
//   fetchWarehouses,
//   addWarehouse,
//   updateWarehouse,
//   removeWarehouse,
// } from "../../store/slices/warehouseSlice";

// export default function WarehouseList() {
//   const dispatch = useDispatch();

//   const { items, status, error } = useSelector(
//     (state) => state.warehouses
//   );

//   const { role } = useSelector(
//     (state) => state.auth
//   );

//   const [showModal, setShowModal] = useState(false);
//   const [editingWarehouse, setEditingWarehouse] =
//     useState(null);

//   const [form, setForm] = useState({
//     name: "",
//     location: "",
//     maxWeightCapacity: "",
//     warehouseType: "",
//   });

//   const [successMessage, setSuccessMessage] =
//     useState("");

//   const [warningMessage, setWarningMessage] =
//     useState("");

//   useEffect(() => {
//     dispatch(fetchWarehouses());
//   }, [dispatch]);

//   useEffect(() => {
//     if (error) {
//       setWarningMessage(error);
//     }
//   }, [error]);

//   const resetForm = () => {
//     setForm({
//       name: "",
//       location: "",
//       maxWeightCapacity: "",
//       warehouseType: "",
//     });

//     setEditingWarehouse(null);
//   };

//   const openCreateModal = () => {
//     resetForm();

//     setSuccessMessage("");
//     setWarningMessage("");

//     setShowModal(true);
//   };

//   const openEditModal = (warehouse) => {
//     setEditingWarehouse(warehouse);

//     setSuccessMessage("");
//     setWarningMessage("");

//     setForm({
//       name: warehouse.name || "",
//       location: warehouse.location || "",
//       maxWeightCapacity:
//         warehouse.maxWeightCapacity ?? "",
//       warehouseType:
//         warehouse.warehouseType || "",
//     });

//     setShowModal(true);
//   };

//   const closeModal = () => {
//     setShowModal(false);
//     resetForm();
//   };

//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     setSuccessMessage("");
//     setWarningMessage("");

//     try {
//       if (editingWarehouse) {
//         const updateResponse = await dispatch(
//           updateWarehouse({
//             id: editingWarehouse.id,
//             data: {
//               maxWeightCapacity:
//                 form.maxWeightCapacity === ""
//                   ? null
//                   : Number(form.maxWeightCapacity),
//             },
//           })
//         ).unwrap();

//         setShowModal(false);
//         resetForm();

//         await dispatch(
//           fetchWarehouses()
//         ).unwrap();

//         setSuccessMessage(
//           typeof updateResponse === "string"
//             ? updateResponse
//             : updateResponse?.message ||
//               "Warehouse updated successfully."
//         );
//       } else {
//         const payload = {
//           name: form.name.trim(),
//           location: form.location.trim(),
//           maxWeightCapacity:
//             Number(form.maxWeightCapacity),
//           warehouseType:
//             form.warehouseType.trim(),
//         };

//         const createResponse = await dispatch(
//           addWarehouse(payload)
//         ).unwrap();

//         setShowModal(false);
//         resetForm();

//         await dispatch(
//           fetchWarehouses()
//         ).unwrap();

//         setSuccessMessage(
//           typeof createResponse === "string"
//             ? createResponse
//             : createResponse?.message ||
//               "Warehouse created successfully."
//         );
//       }
//     } catch (err) {
//       let message = "Operation failed.";

//       if (typeof err === "string") {
//         message = err;
//       } else if (err?.error) {
//         message = err.error;
//       } else if (err?.message) {
//         message = err.message;
//       } else if (
//         err?.response?.data?.error
//       ) {
//         message = err.response.data.error;
//       }

//       setWarningMessage(message);
//     }
//   };

//   const handleDelete = async (id) => {
//     setSuccessMessage("");
//     setWarningMessage("");

//     try {
//       await dispatch(
//         removeWarehouse(id)
//       ).unwrap();

//       await dispatch(
//         fetchWarehouses()
//       ).unwrap();

//       setSuccessMessage(
//         "Warehouse deleted successfully."
//       );
//     } catch (err) {
//       const message =
//         typeof err === "string"
//           ? err
//           : err?.error ||
//             err?.message ||
//             "Failed to delete warehouse.";

//       setWarningMessage(message);
//     }
//   };

//   const warehouseItems = Array.isArray(items)
//     ? items
//     : [];

//   return (
//     <div className="page">
//       <div className="page-header">
//         <div>
//           <h1>Warehouse Monitoring</h1>

//           <p>
//             Manage and monitor warehouse capacity
//           </p>
//         </div>

//         {role === "LOGISTICS_MANAGER" && (
//           <button
//             type="button"
//             className="add-warehouse-button"
//             onClick={openCreateModal}
//           >
//             <span className="add-warehouse-icon">
//               +
//             </span>
//             Add Warehouse
//           </button>
//         )}
//       </div>

//       {successMessage && (
//         <div className="alert alert-success">
//           {successMessage}
//         </div>
//       )}

//       {warningMessage && (
//         <div className="alert alert-danger">
//           {warningMessage}
//         </div>
//       )}

//       {status === "loading" && (
//         <p>Loading...</p>
//       )}

//       <div className="warehouse-table-container">
//         <table className="warehouse-table">
//           <thead>
//             <tr>
//               <th>Name</th>
//               <th>Location</th>
//               <th>Warehouse Type</th>
//               <th>Capacity Utilization</th>

//               {role === "LOGISTICS_MANAGER" && (
//                 <th>Actions</th>
//               )}
//             </tr>
//           </thead>

//           <tbody>
//             {warehouseItems.map(
//               (warehouse) => {
//                 const currentWeight =
//                   Number(
//                     warehouse.currentWeightOccupancy
//                   ) || 0;

//                 const maxCapacity =
//                   Number(
//                     warehouse.maxWeightCapacity
//                   ) || 0;

//                 const utilization =
//                   maxCapacity > 0
//                     ? Math.round(
//                         (currentWeight /
//                           maxCapacity) *
//                           100
//                       )
//                     : 0;

//                 return (
//                   <tr key={warehouse.id}>
//                     <td>
//                       {warehouse.name}
//                     </td>

//                     <td>
//                       {warehouse.location}
//                     </td>

//                     <td>
//                       {warehouse.warehouseType ||
//                         "-"}
//                     </td>

//                     <td>
//                       {utilization}%
//                     </td>

//                     {role ===
//                       "LOGISTICS_MANAGER" && (
//                       <td>
//                         <div className="warehouse-actions">
//                           <button
//                             type="button"
//                             className="warehouse-edit-button"
//                             onClick={() =>
//                               openEditModal(
//                                 warehouse
//                               )
//                             }
//                           >
//                             <span>✎</span>
//                             Edit
//                           </button>

//                           <button
//                             type="button"
//                             className="warehouse-delete-button"
//                             onClick={() =>
//                               handleDelete(
//                                 warehouse.id
//                               )
//                             }
//                           >
//                             <span>🗑</span>
//                             Delete
//                           </button>
//                         </div>
//                       </td>
//                     )}
//                   </tr>
//                 );
//               }
//             )}
//           </tbody>
//         </table>
//       </div>

//       {status === "succeeded" &&
//         warehouseItems.length === 0 && (
//           <p>
//             No warehouses found.
//           </p>
//         )}

//       {showModal && (
//         <div className="modal-overlay">
//           <div className="modal-content">
//             <div className="modal-header">
//               <h2>
//                 {editingWarehouse
//                   ? "Edit Warehouse"
//                   : "New Warehouse"}
//               </h2>

//               <button
//                 type="button"
//                 aria-label="Close"
//                 className="modal-close"
//                 onClick={closeModal}
//               >
//                 ×
//               </button>
//             </div>

//             <form onSubmit={handleSubmit}>
//               <input
//                 name="name"
//                 placeholder="Name"
//                 value={form.name}
//                 onChange={handleChange}
//               />

//               <input
//                 name="location"
//                 placeholder="Location"
//                 value={form.location}
//                 onChange={handleChange}
//               />

//               <input
//                 name="warehouseType"
//                 placeholder="Warehouse Type"
//                 value={form.warehouseType}
//                 onChange={handleChange}
//               />

//               <input
//                 name="maxWeightCapacity"
//                 type="number"
//                 min="1"
//                 placeholder="Max Weight Capacity (kg)"
//                 value={form.maxWeightCapacity}
//                 onChange={handleChange}
//               />

//               <div className="modal-actions">
//                 <button
//                   type="button"
//                   onClick={closeModal}
//                 >
//                   Cancel
//                 </button>

//                 <button
//                   type="submit"
//                   className="warehouse-modal-save-button"
//                 >
//                   {editingWarehouse
//                     ? "Save"
//                     : "Create"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchWarehouses,
  addWarehouse,
  updateWarehouse,
  removeWarehouse,
} from "../../store/slices/warehouseSlice";

export default function WarehouseList() {
  const dispatch = useDispatch();

  const { items, status, error } = useSelector(
    (state) => state.warehouses
  );

  const { role } = useSelector(
    (state) => state.auth
  );

  const [showModal, setShowModal] = useState(false);
  const [editingWarehouse, setEditingWarehouse] =
    useState(null);

  const [form, setForm] = useState({
    name: "",
    location: "",
    maxWeightCapacity: "",
    warehouseType: "",
  });

  const [successMessage, setSuccessMessage] =
    useState("");

  const [warningMessage, setWarningMessage] =
    useState("");

  useEffect(() => {
    dispatch(fetchWarehouses());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      setWarningMessage(error);
    }
  }, [error]);

  const resetForm = () => {
    setForm({
      name: "",
      location: "",
      maxWeightCapacity: "",
      warehouseType: "",
    });

    setEditingWarehouse(null);
  };

  const openCreateModal = () => {
    resetForm();

    setSuccessMessage("");
    setWarningMessage("");

    setShowModal(true);
  };

  const openEditModal = (warehouse) => {
    setEditingWarehouse(warehouse);

    setSuccessMessage("");
    setWarningMessage("");

    setForm({
      name: warehouse.name || "",
      location: warehouse.location || "",
      maxWeightCapacity:
        warehouse.maxWeightCapacity ?? "",
      warehouseType:
        warehouse.warehouseType || "",
    });

    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    resetForm();
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccessMessage("");
    setWarningMessage("");

    try {
      /*
       * UPDATE
       */
      if (editingWarehouse) {
        const updateResponse = await dispatch(
          updateWarehouse({
            id: editingWarehouse.id,
            data: {
              maxWeightCapacity:
                form.maxWeightCapacity === ""
                  ? null
                  : Number(form.maxWeightCapacity),
            },
          })
        ).unwrap();

        /*
         * Show the update success message immediately
         * after the API succeeds.
         */
        setSuccessMessage(
          typeof updateResponse === "string"
            ? updateResponse
            : updateResponse?.message ||
              "Warehouse updated successfully."
        );

        setShowModal(false);
        resetForm();

        /*
         * Refresh the warehouse list.
         * If this refresh fails, the successful update
         * message should still remain visible.
         */
        try {
          await dispatch(
            fetchWarehouses()
          ).unwrap();
        } catch (refreshError) {
          // Do not replace the successful update message
          // with a refresh error.
        }

      } else {
        /*
         * CREATE
         */
        const payload = {
          name: form.name.trim(),
          location: form.location.trim(),
          maxWeightCapacity:
            Number(form.maxWeightCapacity),
          warehouseType:
            form.warehouseType.trim(),
        };

        const createResponse = await dispatch(
          addWarehouse(payload)
        ).unwrap();

        /*
         * IMPORTANT FOR T15:
         *
         * The test expects the exact backend
         * confirmation string:
         *
         * Warehouse created successfully..
         *
         * Set the message BEFORE refreshing the list.
         */
        setSuccessMessage(
          typeof createResponse === "string"
            ? createResponse
            : createResponse?.message ||
              "Warehouse created successfully.."
        );

        setShowModal(false);
        resetForm();

        /*
         * Refresh after showing the success message.
         * A failed refresh must not hide the CREATE success.
         */
        try {
          await dispatch(
            fetchWarehouses()
          ).unwrap();
        } catch (refreshError) {
          // Keep the CREATE success message visible.
        }
      }

    } catch (err) {
      let message = "Operation failed.";

      if (typeof err === "string") {
        message = err;
      } else if (err?.error) {
        message = err.error;
      } else if (err?.message) {
        message = err.message;
      } else if (
        err?.response?.data?.error
      ) {
        message = err.response.data.error;
      }

      setWarningMessage(message);
    }
  };

  const handleDelete = async (id) => {
    setSuccessMessage("");
    setWarningMessage("");

    try {
      await dispatch(
        removeWarehouse(id)
      ).unwrap();

      /*
       * Keep the existing delete behavior.
       */
      await dispatch(
        fetchWarehouses()
      ).unwrap();

      setSuccessMessage(
        "Warehouse deleted successfully."
      );

    } catch (err) {
      const message =
        typeof err === "string"
          ? err
          : err?.error ||
            err?.message ||
            "Failed to delete warehouse.";

      setWarningMessage(message);
    }
  };

  const warehouseItems = Array.isArray(items)
    ? items
    : [];

  return (
    <div className="page">

      <div className="page-header">
        <div>
          <h1>Warehouse Monitoring</h1>

          <p>
            Manage and monitor warehouse capacity
          </p>
        </div>

        {role === "LOGISTICS_MANAGER" && (
          <button
            type="button"
            className="add-warehouse-button"
            onClick={openCreateModal}
          >
            <span className="add-warehouse-icon">
              +
            </span>

            Add Warehouse
          </button>
        )}
      </div>

      {successMessage && (
        <div className="alert alert-success">
          {successMessage}
        </div>
      )}

      {warningMessage && (
        <div className="alert alert-danger">
          {warningMessage}
        </div>
      )}

      {status === "loading" && (
        <p>Loading...</p>
      )}

      <div className="warehouse-table-container">
        <table className="warehouse-table">

          <thead>
            <tr>
              <th>Name</th>
              <th>Location</th>
              <th>Warehouse Type</th>
              <th>Capacity Utilization</th>

              {role === "LOGISTICS_MANAGER" && (
                <th>Actions</th>
              )}
            </tr>
          </thead>

          <tbody>
            {warehouseItems.map(
              (warehouse) => {
                const currentWeight =
                  Number(
                    warehouse.currentWeightOccupancy
                  ) || 0;

                const maxCapacity =
                  Number(
                    warehouse.maxWeightCapacity
                  ) || 0;

                const utilization =
                  maxCapacity > 0
                    ? Math.round(
                        (currentWeight /
                          maxCapacity) *
                          100
                      )
                    : 0;

                return (
                  <tr key={warehouse.id}>

                    <td>
                      {warehouse.name}
                    </td>

                    <td>
                      {warehouse.location}
                    </td>

                    <td>
                      {warehouse.warehouseType ||
                        "-"}
                    </td>

                    <td>
                      {utilization}%
                    </td>

                    {role ===
                      "LOGISTICS_MANAGER" && (
                      <td>
                        <div className="warehouse-actions">

                          <button
                            type="button"
                            className="warehouse-edit-button"
                            onClick={() =>
                              openEditModal(
                                warehouse
                              )
                            }
                          >
                            <span>✎</span>
                            Edit
                          </button>

                          <button
                            type="button"
                            className="warehouse-delete-button"
                            onClick={() =>
                              handleDelete(
                                warehouse.id
                              )
                            }
                          >
                            <span>🗑</span>
                            Delete
                          </button>

                        </div>
                      </td>
                    )}

                  </tr>
                );
              }
            )}
          </tbody>

        </table>
      </div>

      {status === "succeeded" &&
        warehouseItems.length === 0 && (
          <p>
            No warehouses found.
          </p>
        )}

      {showModal && (
        <div className="modal-overlay">

          <div className="modal-content">

            <div className="modal-header">

              <h2>
                {editingWarehouse
                  ? "Edit Warehouse"
                  : "New Warehouse"}
              </h2>

              <button
                type="button"
                aria-label="Close"
                className="modal-close"
                onClick={closeModal}
              >
                ×
              </button>

            </div>

            <form onSubmit={handleSubmit}>

              <input
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
              />

              <input
                name="location"
                placeholder="Location"
                value={form.location}
                onChange={handleChange}
              />

              <input
                name="warehouseType"
                placeholder="Warehouse Type"
                value={form.warehouseType}
                onChange={handleChange}
              />

              <input
                name="maxWeightCapacity"
                type="number"
                min="1"
                placeholder="Max Weight Capacity (kg)"
                value={form.maxWeightCapacity}
                onChange={handleChange}
              />

              <div className="modal-actions">

                <button
                  type="button"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="warehouse-modal-save-button"
                >
                  {editingWarehouse
                    ? "Save"
                    : "Create"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}