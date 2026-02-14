import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchOrders } from "../redux/slices/salesOrderSlice";

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { orders, loading } = useSelector((state) => state.salesOrder);
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  const handleAddNew = () => {
    navigate("/sales-order");
  };

  const handleRowDoubleClick = (orderId) => {
    navigate(`/sales-order/${orderId}`);
  };

  const handlePrintClick = (order, e) => {
    e.stopPropagation(); // Prevent row double-click from triggering
    setSelectedOrder(order);
    setShowPrintModal(true);
  };

  const handlePrint = () => {
    // Create a new window for printing
    const printWindow = window.open("", "_blank");

    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Order #${selectedOrder.orderId}</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 20px; }
              .print-container { max-width: 800px; margin: 0 auto; }
              .header { text-align: center; margin-bottom: 30px; }
              .order-details { border: 1px solid #ddd; padding: 20px; border-radius: 5px; }
              .detail-row { display: flex; margin-bottom: 10px; border-bottom: 1px solid #eee; padding: 5px 0; }
              .label { font-weight: bold; width: 150px; }
              .value { flex: 1; }
              @media print {
                body { print-color-adjust: exact; }
              }
            </style>
          </head>
          <body>
            <div class="print-container">
              <div class="header">
                <h1>Sales Order Details</h1>
              </div>
              <div class="order-details">
                <div class="detail-row">
                  <span class="label">Order ID:</span>
                  <span class="value">${selectedOrder.orderId}</span>
                </div>
                <div class="detail-row">
                  <span class="label">Invoice No:</span>
                  <span class="value">${selectedOrder.invoiceNo}</span>
                </div>
                <div class="detail-row">
                  <span class="label">Invoice Date:</span>
                  <span class="value">${selectedOrder.invoiceDate}</span>
                </div>
                <div class="detail-row">
                  <span class="label">Customer Name:</span>
                  <span class="value">${selectedOrder.customerName}</span>
                </div>
                <div class="detail-row">
                  <span class="label">Total Incl:</span>
                  <span class="value">$${
                    selectedOrder.totalIncl?.toFixed(2) || "0.00"
                  }</span>
                </div>
                <div class="detail-row">
                  <span class="label">Reference No:</span>
                  <span class="value">${selectedOrder.referenceNo || "-"}</span>
                </div>
              </div>
            </div>
            <script>
              window.onload = function() { window.print(); }
            </script>
          </body>
        </html>
      `);

      printWindow.document.close();
    }

    setShowPrintModal(false);
    setSelectedOrder(null);
  };

  const closeModal = () => {
    setShowPrintModal(false);
    setSelectedOrder(null);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto bg-white rounded-lg shadow-md">
        {/* Header */}
        <div className="border-b border-gray-300 p-4">
          <h1 className="text-2xl font-semibold text-center">Home</h1>
        </div>

        {/* Add New Button */}
        <div className="p-4">
          <button
            onClick={handleAddNew}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded shadow"
          >
            Add New
          </button>
        </div>

        {/* Orders Table */}
        <div className="p-4">
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse border border-gray-300">
              <thead className="bg-gray-200">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                    Order ID
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                    Invoice No
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                    Invoice Date
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                    Customer Name
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                    Total Incl
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                    Reference No
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {orders.length === 0 ? (
                  <tr>
                    <td
                      colSpan="7"
                      className="border border-gray-300 px-4 py-8 text-center text-gray-500"
                    >
                      No orders found. Click "Add New" to create your first
                      order.
                    </td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr
                      key={order.orderId}
                      onDoubleClick={() => handleRowDoubleClick(order.orderId)}
                      className="hover:bg-gray-50 cursor-pointer transition-colors"
                    >
                      <td className="border border-gray-300 px-4 py-2">
                        {order.orderId}
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        {order.invoiceNo}
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        {order.invoiceDate}
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        {order.customerName}
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        ${order.totalIncl?.toFixed(2) || "0.00"}
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        {order.referenceNo || "-"}
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        <button
                          onClick={(e) => handlePrintClick(order, e)}
                          className="text-blue-600 hover:text-blue-800 transition-colors"
                          title="Print Order"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                            />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Print Modal */}
      {showPrintModal && selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4">
            {/* Modal Header */}
            <div className="flex justify-between items-center border-b border-gray-300 p-4">
              <h2 className="text-xl font-semibold">Order Details</h2>
              <div className="flex items-center space-x-2">
                <button
                  onClick={handlePrint}
                  className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded shadow flex items-center space-x-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                    />
                  </svg>
                  <span>Print</span>
                </button>
                <button
                  onClick={closeModal}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-600">
                      Order ID
                    </label>
                    <p className="text-gray-800">{selectedOrder.orderId}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-600">
                      Invoice No
                    </label>
                    <p className="text-gray-800">{selectedOrder.invoiceNo}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-600">
                      Invoice Date
                    </label>
                    <p className="text-gray-800">{selectedOrder.invoiceDate}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-600">
                      Customer Name
                    </label>
                    <p className="text-gray-800">
                      {selectedOrder.customerName}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-600">
                      Total Incl
                    </label>
                    <p className="text-gray-800">
                      ${selectedOrder.totalIncl?.toFixed(2) || "0.00"}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-600">
                      Reference No
                    </label>
                    <p className="text-gray-800">
                      {selectedOrder.referenceNo || "-"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="border-t border-gray-300 p-4">
              <button
                onClick={closeModal}
                className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 px-6 rounded shadow"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
