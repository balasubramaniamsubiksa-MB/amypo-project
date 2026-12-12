// // import { configureStore } from "@reduxjs/toolkit";

// // import authReducer from "./slices/authSlice";
// // import warehouseReducer from "./slices/warehouseSlice";
// // import shipmentReducer from "./slices/shipmentSlice";
// // import carrierReducer from "./slices/carrierSlice";
// // import userReducer from "./slices/userSlice";

// // const store = configureStore({
// //   reducer: {
// //     auth: authReducer,
// //     warehouses: warehouseReducer,
// //     shipments: shipmentReducer,
// //     carriers: carrierReducer,
// //     users: userReducer,
// //   },
// // });

// // export { store };
// // export default store;
// import { configureStore } from "@reduxjs/toolkit";

// import authReducer from "./slices/authSlice";
// import warehouseReducer from "./slices/warehouseSlice";
// import shipmentReducer from "./slices/shipmentSlice";
// import carrierReducer from "./slices/carrierSlice";
// import userReducer from "./slices/userSlice";

// const store = configureStore({
//   reducer: {
//     auth: authReducer,
//     warehouses: warehouseReducer,
//     shipments: shipmentReducer,
//     carriers: carrierReducer,
//     users: userReducer,
//   },
// });

// export { store };
// export default store;

import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slices/authSlice";
import warehouseReducer from "./slices/warehouseSlice";
import shipmentReducer from "./slices/shipmentSlice";
import carrierReducer from "./slices/carrierSlice";
import userReducer from "./slices/userSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    warehouses: warehouseReducer,
    shipments: shipmentReducer,
    carriers: carrierReducer,
    users: userReducer,
  },
});

export { store };
export default store;