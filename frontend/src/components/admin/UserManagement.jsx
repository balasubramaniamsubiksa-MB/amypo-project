import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, assignWarehouseToUser } from "../../store/slices/userSlice";
import { fetchWarehouses } from "../../store/slices/warehouseSlice";
import EmptyState from "../common/EmptyState";

const ROLE_OPTIONS = [
  "LOGISTICS_MANAGER",
  "DISPATCHER",
  "WAREHOUSE_SUPERVISOR",
  "SHIPPER_CLIENT",
  "CARRIER_OPERATOR",
];

export default function UserManagement() {
  const dispatch = useDispatch();
  const { items: users, status, error } = useSelector((state) => state.users);
  const { items: warehouses } = useSelector((state) => state.warehouses);
  const { role } = useSelector((state) => state.auth);
  const [roleFilter, setRoleFilter] = useState("");

  useEffect(() => {
    dispatch(fetchUsers(roleFilter || undefined));
    dispatch(fetchWarehouses());
  }, [dispatch, roleFilter]);

  const handleAssignWarehouse = (userId, warehouseId) => {
    dispatch(
      assignWarehouseToUser({
        userId,
        warehouseId: warehouseId ? parseInt(warehouseId, 10) : null,
      })
    );
  };

  if (role !== "LOGISTICS_MANAGER") {
    return <p>You do not have access to this page.</p>;
  }

  return (
    <div className="page">
      <h2>Users</h2>

      <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
        <option value="">All Roles</option>
        {ROLE_OPTIONS.map((r) => (
          <option key={r} value={r}>
            {r}
          </option>
        ))}
      </select>

      {status === "loading" && <p>Loading...</p>}
      {error && <p className="error-text">{error}</p>}
      {status === "succeeded" && users.length === 0 && <EmptyState message="No users found." />}

      <table className="data-table">
        <thead>
          <tr>
            <th>Username</th>
            <th>Email</th>
            <th>Full Name</th>
            <th>Role</th>
            <th>Assigned Warehouse</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.username}</td>
              <td>{u.email}</td>
              <td>{u.fullName}</td>
              <td>{u.role}</td>
              <td>
                {u.role === "WAREHOUSE_SUPERVISOR" ? (
                  <select
                    defaultValue={u.assignedWarehouseId || ""}
                    onChange={(e) => handleAssignWarehouse(u.id, e.target.value)}
                  >
                    <option value="">None</option>
                    {warehouses.map((w) => (
                      <option key={w.id} value={w.id}>
                        {w.name}
                      </option>
                    ))}
                  </select>
                ) : (
                  "-"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}