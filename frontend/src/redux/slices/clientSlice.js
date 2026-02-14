import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as clientService from "../../services/clientService";

export const fetchClients = createAsyncThunk(
  "client/fetchClients",
  async () => {
    return await clientService.getAllClients();
  }
);

const clientSlice = createSlice({
  name: "client",
  initialState: {
    clients: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchClients.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchClients.fulfilled, (state, action) => {
        state.loading = false;
        state.clients = action.payload;
      })
      .addCase(fetchClients.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default clientSlice.reducer;
