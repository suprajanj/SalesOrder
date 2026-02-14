import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { fetchClients } from "../redux/slices/clientSlice";
import { fetchItems } from "../redux/slices/itemSlice";
import {
  createNewOrder,
  updateExistingOrder,
  fetchOrderById,
  clearCurrentOrder,
} from "../redux/slices/salesOrderSlice";

const SalesOrder = () => {
  const { orderId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { clients } = useSelector((state) => state.client);
  const { items } = useSelector((state) => state.item);
  const { currentOrder } = useSelector((state) => state.salesOrder);

  const [formData, setFormData] = useState({
    invoiceNo: "",
    invoiceDate: new Date().toISOString().split("T")[0],
    referenceNo: "",
    clientId: "",
    customerName: "",
    address1: "",
    address2: "",
    address3: "",
    state: "",
    postCode: "",
  });

  const [orderItems, setOrderItems] = useState([]);

  useEffect(() => {
    dispatch(fetchClients());
    dispatch(fetchItems());

    if (orderId) {
      dispatch(fetchOrderById(orderId));
    }

    return () => {
      dispatch(clearCurrentOrder());
    };
  }, [dispatch, orderId]);

  useEffect(() => {
    if (currentOrder && orderId) {
      setFormData({
        invoiceNo: currentOrder.invoiceNo || "",
        invoiceDate: currentOrder.invoiceDate || "",
        referenceNo: currentOrder.referenceNo || "",
        clientId: currentOrder.clientId || "",
        customerName: currentOrder.customerName || "",
        address1: currentOrder.address1 || "",
        address2: currentOrder.address2 || "",
        address3: currentOrder.address3 || "",
        state: currentOrder.state || "",
        postCode: currentOrder.postCode || "",
      });
      setOrderItems(currentOrder.items || []);
    }
  }, [currentOrder, orderId]);

  const handleClientChange = (e) => {
    const selectedClientId = parseInt(e.target.value);
    const selectedClient = clients.find(
      (client) => client.clientId === selectedClientId
    );

    if (selectedClient) {
      setFormData({
        ...formData,
        clientId: selectedClient.clientId,
        customerName: selectedClient.customerName,
        address1: selectedClient.address1 || "",
        address2: selectedClient.address2 || "",
        address3: selectedClient.address3 || "",
        state: selectedClient.state || "",
        postCode: selectedClient.postCode || "",
      });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const addNewRow = () => {
    setOrderItems([
      ...orderItems,
      {
        itemId: "",
        itemCode: "",
        description: "",
        note: "",
        quantity: 0,
        price: 0,
        taxRate: 0,
        exclAmount: 0,
        taxAmount: 0,
        inclAmount: 0,
      },
    ]);
  };

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...orderItems];
    updatedItems[index][field] = value;

    // If item code or description changes, auto-fill other fields
    if (field === "itemCode" || field === "description") {
      const selectedItem = items.find(
        (item) => item.itemCode === value || item.description === value
      );

      if (selectedItem) {
        updatedItems[index].itemId = selectedItem.itemId;
        updatedItems[index].itemCode = selectedItem.itemCode;
        updatedItems[index].description = selectedItem.description;
        updatedItems[index].price = selectedItem.price;
      }
    }

    // Calculate amounts
    const quantity = parseFloat(updatedItems[index].quantity) || 0;
    const price = parseFloat(updatedItems[index].price) || 0;
    const taxRate = parseFloat(updatedItems[index].taxRate) || 0;

    const exclAmount = quantity * price;
    const taxAmount = (exclAmount * taxRate) / 100;
    const inclAmount = exclAmount + taxAmount;

    updatedItems[index].exclAmount = exclAmount;
    updatedItems[index].taxAmount = taxAmount;
    updatedItems[index].inclAmount = inclAmount;

    setOrderItems(updatedItems);
  };

  const removeRow = (index) => {
    const updatedItems = orderItems.filter((_, i) => i !== index);
    setOrderItems(updatedItems);
  };

  const calculateTotals = () => {
    const totalExcl = orderItems.reduce(
      (sum, item) => sum + (item.exclAmount || 0),
      0
    );
    const totalTax = orderItems.reduce(
      (sum, item) => sum + (item.taxAmount || 0),
      0
    );
    const totalIncl = orderItems.reduce(
      (sum, item) => sum + (item.inclAmount || 0),
      0
    );

    return { totalExcl, totalTax, totalIncl };
  };

  const handleSaveOrder = async () => {
    const { totalExcl, totalTax, totalIncl } = calculateTotals();

    const orderData = {
      ...formData,
      totalExcl,
      totalTax,
      totalIncl,
      items: orderItems,
    };

    try {
      if (orderId) {
        await dispatch(
          updateExistingOrder({ id: orderId, orderData })
        ).unwrap();
        alert("Order updated successfully!");
      } else {
        await dispatch(createNewOrder(orderData)).unwrap();
        alert("Order created successfully!");
      }
      navigate("/");
    } catch (error) {
      alert("Error saving order: " + error.message);
    }
  };

  const totals = calculateTotals();

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto bg-white rounded-lg shadow-md">
        {/* Header */}
        <div className="border-b border-gray-300 p-4 flex justify-between items-center">
          <h1 className="text-2xl font-semibold text-center flex-1">
            Sales Order
          </h1>
        </div>

        {/* Save Button */}
        <div className="p-4 border-b border-gray-300">
          <button
            onClick={handleSaveOrder}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded shadow"
          >
            Save Order
          </button>
        </div>

        {/* Form Section */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-4">
              {/* Customer Name Dropdown */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Customer Name
                </label>
                <select
                  value={formData.clientId}
                  onChange={handleClientChange}
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Customer</option>
                  {clients.map((client) => (
                    <option key={client.clientId} value={client.clientId}>
                      {client.customerName}
                    </option>
                  ))}
                </select>
              </div>

              {/* Address Fields */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Address 1
                </label>
                <input
                  type="text"
                  name="address1"
                  value={formData.address1}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Address 2
                </label>
                <input
                  type="text"
                  name="address2"
                  value={formData.address2}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Address 3
                </label>
                <input
                  type="text"
                  name="address3"
                  value={formData.address3}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  State
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Post Code
                </label>
                <input
                  type="text"
                  name="postCode"
                  value={formData.postCode}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Invoice No
                </label>
                <input
                  type="text"
                  name="invoiceNo"
                  value={formData.invoiceNo}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Invoice Date
                </label>
                <input
                  type="date"
                  name="invoiceDate"
                  value={formData.invoiceDate}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Reference No
                </label>
                <textarea
                  name="referenceNo"
                  value={formData.referenceNo}
                  onChange={handleInputChange}
                  rows="4"
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Items Table */}
          <div className="mt-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Order Items</h2>
              <button
                onClick={addNewRow}
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded shadow"
              >
                Add Item
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse border border-gray-300">
                <thead className="bg-gray-200">
                  <tr>
                    <th className="border border-gray-300 px-2 py-2 text-sm font-semibold">
                      Item Code
                    </th>
                    <th className="border border-gray-300 px-2 py-2 text-sm font-semibold">
                      Description
                    </th>
                    <th className="border border-gray-300 px-2 py-2 text-sm font-semibold">
                      Note
                    </th>
                    <th className="border border-gray-300 px-2 py-2 text-sm font-semibold">
                      Quantity
                    </th>
                    <th className="border border-gray-300 px-2 py-2 text-sm font-semibold">
                      Price
                    </th>
                    <th className="border border-gray-300 px-2 py-2 text-sm font-semibold">
                      Tax %
                    </th>
                    <th className="border border-gray-300 px-2 py-2 text-sm font-semibold">
                      Excl Amount
                    </th>
                    <th className="border border-gray-300 px-2 py-2 text-sm font-semibold">
                      Tax Amount
                    </th>
                    <th className="border border-gray-300 px-2 py-2 text-sm font-semibold">
                      Incl Amount
                    </th>
                    <th className="border border-gray-300 px-2 py-2 text-sm font-semibold">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {orderItems.map((item, index) => (
                    <tr key={index}>
                      <td className="border border-gray-300 px-2 py-2">
                        <select
                          value={item.itemCode}
                          onChange={(e) =>
                            handleItemChange(index, "itemCode", e.target.value)
                          }
                          className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                        >
                          <option value="">Select</option>
                          {items.map((itm) => (
                            <option key={itm.itemId} value={itm.itemCode}>
                              {itm.itemCode}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="border border-gray-300 px-2 py-2">
                        <select
                          value={item.description}
                          onChange={(e) =>
                            handleItemChange(
                              index,
                              "description",
                              e.target.value
                            )
                          }
                          className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                        >
                          <option value="">Select</option>
                          {items.map((itm) => (
                            <option key={itm.itemId} value={itm.description}>
                              {itm.description}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="border border-gray-300 px-2 py-2">
                        <input
                          type="text"
                          value={item.note}
                          onChange={(e) =>
                            handleItemChange(index, "note", e.target.value)
                          }
                          className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                        />
                      </td>
                      <td className="border border-gray-300 px-2 py-2">
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) =>
                            handleItemChange(index, "quantity", e.target.value)
                          }
                          className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                        />
                      </td>
                      <td className="border border-gray-300 px-2 py-2">
                        <input
                          type="number"
                          value={item.price}
                          readOnly
                          className="w-full bg-gray-100 border border-gray-300 rounded px-2 py-1 text-sm"
                        />
                      </td>
                      <td className="border border-gray-300 px-2 py-2">
                        <input
                          type="number"
                          value={item.taxRate}
                          onChange={(e) =>
                            handleItemChange(index, "taxRate", e.target.value)
                          }
                          className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                        />
                      </td>
                      <td className="border border-gray-300 px-2 py-2">
                        <input
                          type="number"
                          value={item.exclAmount.toFixed(2)}
                          readOnly
                          className="w-full bg-gray-100 border border-gray-300 rounded px-2 py-1 text-sm"
                        />
                      </td>
                      <td className="border border-gray-300 px-2 py-2">
                        <input
                          type="number"
                          value={item.taxAmount.toFixed(2)}
                          readOnly
                          className="w-full bg-gray-100 border border-gray-300 rounded px-2 py-1 text-sm"
                        />
                      </td>
                      <td className="border border-gray-300 px-2 py-2">
                        <input
                          type="number"
                          value={item.inclAmount.toFixed(2)}
                          readOnly
                          className="w-full bg-gray-100 border border-gray-300 rounded px-2 py-1 text-sm"
                        />
                      </td>
                      <td className="border border-gray-300 px-2 py-2 text-center">
                        <button
                          onClick={() => removeRow(index)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Totals Section */}
          <div className="mt-6 flex justify-end">
            <div className="w-64 space-y-2">
              <div className="flex justify-between border-b pb-2">
                <span className="font-semibold">Total Excl:</span>
                <span>${totals.totalExcl.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="font-semibold">Total Tax:</span>
                <span>${totals.totalTax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="font-semibold text-lg">Total Incl:</span>
                <span className="text-lg font-bold">
                  ${totals.totalIncl.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesOrder;
