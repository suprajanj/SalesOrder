import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as salesOrderService from "../../services/salesOrderService";

export const fetchOrders = createAsyncThunk(
  "salesOrder/fetchOrders",
  async () => {
    return await salesOrderService.getAllOrders();
  }
);

export const fetchOrderById = createAsyncThunk(
  "salesOrder/fetchOrderById",
  async (id) => {
    return await salesOrderService.getOrderById(id);
  }
);

export const createNewOrder = createAsyncThunk(
  "salesOrder/createOrder",
  async (orderData) => {
    return await salesOrderService.createOrder(orderData);
  }
);

export const updateExistingOrder = createAsyncThunk(
  "salesOrder/updateOrder",
  async ({ id, orderData }) => {
    return await salesOrderService.updateOrder(id, orderData);
  }
);

const salesOrderSlice = createSlice({
  name: "salesOrder",
  initialState: {
    orders: [],
    currentOrder: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearCurrentOrder: (state) => {
      state.currentOrder = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchOrderById.fulfilled, (state, action) => {
        state.currentOrder = action.payload;
      })
      .addCase(createNewOrder.fulfilled, (state, action) => {
        state.orders.push(action.payload);
      })
      .addCase(updateExistingOrder.fulfilled, (state, action) => {
        const index = state.orders.findIndex(
          (order) => order.orderId === action.payload.orderId
        );
        if (index !== -1) {
          state.orders[index] = action.payload;
        }
      });
  },
});

export const { clearCurrentOrder } = salesOrderSlice.actions;
export default salesOrderSlice.reducer;
