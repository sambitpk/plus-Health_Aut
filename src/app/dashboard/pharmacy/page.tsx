"use client";

import React, { useState } from "react";
import {
  useApp,
  MedicationRx,
  PharmacyInvoice,
  PharmacyInventoryItem,
} from "@/context/AppContext";
import {
  Pill,
  CheckCircle2,
  Clock,
  ShieldCheck,
  PackageCheck,
  Search,
  AlertCircle,
  FileText,
  Wallet,
  CreditCard,
  Printer,
  Plus,
  TrendingUp,
  Building2,
  Download,
  X,
  PackagePlus,
  Receipt,
  Trash2,
  CheckSquare,
  Square,
  ShoppingCart,
} from "lucide-react";

interface BillCartItem {
  id: string;
  name: string;
  batchNo: string;
  hsnCode: string;
  qty: number;
  unitPrice: number;
}

export default function PharmacyDispensaryPage() {
  const {
    selectedPatient,
    dispensePrescription,
    currentPersona,
    pharmacyInventory,
    pharmacyInvoices,
    createPharmacyInvoice,
    restockPharmacyItem,
    addNewPharmacyItem,
  } = useApp();

  const [dispensedAlert, setDispensedAlert] = useState<string | null>(null);

  // Modals state
  const [showFulfillRxModal, setShowFulfillRxModal] = useState(false);
  const [showCustomBillModal, setShowCustomBillModal] = useState(false);
  const [showAddItemModal, setShowAddItemModal] = useState(false);
  const [activeInvoice, setActiveInvoice] = useState<PharmacyInvoice | null>(null);

  // Multi-Rx Selection state
  const [selectedRxIds, setSelectedRxIds] = useState<string[]>([]);
  const [rxPaymentMethod, setRxPaymentMethod] = useState<"wallet" | "cash">("wallet");

  // Multi-Item Custom Bill Cart State
  const [cartItems, setCartItems] = useState<BillCartItem[]>([
    {
      id: "cart-1",
      name: "Melatonin Oral Drops (1.5mg/ml)",
      batchNo: "MLT-2026-081",
      hsnCode: "3004",
      qty: 1,
      unitPrice: 450,
    },
    {
      id: "cart-2",
      name: "Omega-3 Pediatric DHA Syrup (200ml)",
      batchNo: "OMG-2026-112",
      hsnCode: "3004",
      qty: 1,
      unitPrice: 650,
    },
  ]);

  // Current item being added in custom bill form
  const [selectedStockItemName, setSelectedStockItemName] = useState("Sensory Calming Chewable Tablets");
  const [addItemQty, setAddItemQty] = useState(1);
  const [addItemPrice, setAddItemPrice] = useState(380);
  const [customBillPaymentMethod, setCustomBillPaymentMethod] = useState<"wallet" | "cash">("wallet");

  // Add Stock Form State
  const [newItemName, setNewItemName] = useState("");
  const [newItemCategory, setNewItemCategory] = useState<PharmacyInventoryItem["category"]>("Neuro-Medication");
  const [newItemBatch, setNewItemBatch] = useState("MLT-2026-999");
  const [newItemPrice, setNewItemPrice] = useState(450);
  const [newItemStock, setNewItemStock] = useState(100);

  // Search
  const [inventorySearch, setInventorySearch] = useState("");

  const pendingPrescriptions = selectedPatient.medications.filter((m) => m.status === "Pending");
  const completedPrescriptions = selectedPatient.medications.filter((m) => m.status === "Dispensed");

  const filteredInventory = pharmacyInventory.filter((item) =>
    item.name.toLowerCase().includes(inventorySearch.toLowerCase()) ||
    item.batchNo.toLowerCase().includes(inventorySearch.toLowerCase())
  );

  // Toggle selection for multiple E-Rx
  const toggleSelectRx = (rxId: string) => {
    setSelectedRxIds((prev) =>
      prev.includes(rxId) ? prev.filter((id) => id !== rxId) : [...prev, rxId]
    );
  };

  const toggleSelectAllRx = () => {
    if (selectedRxIds.length === pendingPrescriptions.length) {
      setSelectedRxIds([]);
    } else {
      setSelectedRxIds(pendingPrescriptions.map((m) => m.id));
    }
  };

  // Confirm Multi-Rx Fulfill
  const handleConfirmMultiRxDispense = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRxIds.length === 0) return;

    const rxsToDispense = pendingPrescriptions.filter((m) => selectedRxIds.includes(m.id));

    // Dispense all selected prescriptions
    rxsToDispense.forEach((rx) => {
      dispensePrescription(selectedPatient.id, rx.id, rxPaymentMethod);
    });

    // Create consolidated multi-item tax invoice
    const invItems = rxsToDispense.map((rx) => ({
      name: `${rx.drugName} (${rx.dosage})`,
      batchNo: "MLT-2026-081",
      hsnCode: "3004",
      qty: 1,
      unitPrice: 450,
    }));

    const inv = createPharmacyInvoice(selectedPatient.id, invItems, rxPaymentMethod);

    setSelectedRxIds([]);
    setShowFulfillRxModal(false);
    setActiveInvoice(inv);
    setDispensedAlert(`E-Rx Order (${rxsToDispense.length} Medications) Dispensed in Tax Invoice ${inv.invoiceNo}!`);
    setTimeout(() => setDispensedAlert(null), 3000);
  };

  // Add line item to cart
  const handleAddLineItemToCart = () => {
    if (!selectedStockItemName) return;
    const matched = pharmacyInventory.find((i) => i.name === selectedStockItemName);

    const newItem: BillCartItem = {
      id: "cart-" + Date.now(),
      name: selectedStockItemName,
      batchNo: matched?.batchNo || "BATCH-2026-901",
      hsnCode: matched?.hsnCode || "3004",
      qty: addItemQty,
      unitPrice: addItemPrice,
    };

    setCartItems((prev) => [...prev, newItem]);
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  // Confirm Multi-Item Custom Bill
  const handleCreateCustomBill = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    const invItems = cartItems.map((c) => ({
      name: c.name,
      batchNo: c.batchNo,
      hsnCode: c.hsnCode,
      qty: c.qty,
      unitPrice: c.unitPrice,
    }));

    const inv = createPharmacyInvoice(selectedPatient.id, invItems, customBillPaymentMethod);

    setShowCustomBillModal(false);
    setActiveInvoice(inv);
    setDispensedAlert(`Custom Multi-Item Pharmacy Invoice ${inv.invoiceNo} created!`);
    setTimeout(() => setDispensedAlert(null), 3000);
  };

  const handleAddNewItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;

    addNewPharmacyItem({
      name: newItemName,
      category: newItemCategory,
      batchNo: newItemBatch,
      unitPrice: newItemPrice,
      stockQty: newItemStock,
      hsnCode: "3004",
    });

    setNewItemName("");
    setShowAddItemModal(false);
  };

  const handlePrint = () => {
    window.print();
  };

  // Calculate cart totals
  const cartSubtotal = cartItems.reduce((sum, item) => sum + item.qty * item.unitPrice, 0);
  const cartCgst = Math.round(cartSubtotal * 0.06);
  const cartSgst = Math.round(cartSubtotal * 0.06);
  const cartGrandTotal = cartSubtotal + cartCgst + cartSgst;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-rose-600 font-bold uppercase tracking-wider mb-1">
            <Pill className="w-4 h-4" />
            <span>Integrated Multi-Medication Pharmacy & E-Prescription Billing</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Pharmacy Dispensary & Tax Invoice Management
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Patient: <strong className="text-teal-700 font-bold">{selectedPatient.name}</strong> (UHID: {selectedPatient.uhid}) • Pharmacist: <strong className="text-slate-800 font-bold">{currentPersona.name}</strong>
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowCustomBillModal(true)}
            className="px-4 py-2.5 rounded-xl gradient-brand-btn text-white font-bold text-xs flex items-center space-x-2 shadow-sm hover:opacity-95 transition-opacity"
          >
            <Receipt className="w-4 h-4" />
            <span>Create Multi-Item Pharmacy Bill</span>
          </button>

          <button
            onClick={() => setShowAddItemModal(true)}
            className="px-3.5 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs flex items-center space-x-2 hover:bg-slate-200/80 transition-colors"
          >
            <PackagePlus className="w-4 h-4 text-teal-600" />
            <span>Add Stock Item</span>
          </button>
        </div>
      </div>

      {dispensedAlert && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center space-x-2 animate-pulse">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{dispensedAlert}</span>
        </div>
      )}

      {/* Main Section: Pending Rx Queue & Custom Invoices */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Cols: Live Doctor E-Rx Queue */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-3 gap-2">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-rose-600" />
                  <span>Doctor E-Prescription Queue</span>
                </h2>
                <p className="text-xs text-slate-500">Select multiple medications to fulfill in a single order bill</p>
              </div>

              {pendingPrescriptions.length > 0 && (
                <div className="flex items-center space-x-2">
                  <button
                    onClick={toggleSelectAllRx}
                    className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center space-x-1"
                  >
                    {selectedRxIds.length === pendingPrescriptions.length ? (
                      <CheckSquare className="w-4 h-4 text-teal-600" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-400" />
                    )}
                    <span>Select All ({pendingPrescriptions.length})</span>
                  </button>

                  <button
                    onClick={() => {
                      if (selectedRxIds.length > 0) setShowFulfillRxModal(true);
                    }}
                    disabled={selectedRxIds.length === 0}
                    className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center space-x-1.5 shadow-2xs transition-all ${
                      selectedRxIds.length > 0
                        ? "bg-rose-600 hover:bg-rose-700 text-white"
                        : "bg-slate-100 text-slate-400 cursor-not-allowed"
                    }`}
                  >
                    <PackageCheck className="w-3.5 h-3.5" />
                    <span>Fulfill Selected ({selectedRxIds.length})</span>
                  </button>
                </div>
              )}
            </div>

            {pendingPrescriptions.length > 0 ? (
              <div className="space-y-3">
                {pendingPrescriptions.map((med) => {
                  const isSelected = selectedRxIds.includes(med.id);
                  return (
                    <div
                      key={med.id}
                      onClick={() => toggleSelectRx(med.id)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                        isSelected
                          ? "bg-teal-50/70 border-teal-500 shadow-2xs"
                          : "bg-rose-50/30 border-rose-200 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-start space-x-3 text-xs">
                        <button
                          type="button"
                          className="mt-0.5 text-teal-600 focus:outline-none"
                        >
                          {isSelected ? (
                            <CheckSquare className="w-4 h-4 text-teal-600" />
                          ) : (
                            <Square className="w-4 h-4 text-slate-400" />
                          )}
                        </button>

                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="font-extrabold text-slate-900 text-sm">{med.drugName}</span>
                            <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-bold text-[10px]">
                              {med.dosage}
                            </span>
                          </div>
                          <p className="text-teal-700 font-bold">Frequency: {med.frequency}</p>
                          <p className="text-slate-600 font-medium">Doctor Note: {med.notes}</p>
                          <div className="text-[11px] text-slate-400 pt-1 flex items-center space-x-3">
                            <span>Prescribed by: <strong className="text-slate-700 font-bold">{med.prescribedBy}</strong></span>
                            <span>• Date: {med.date}</span>
                          </div>
                        </div>
                      </div>

                      <span className="font-extrabold text-slate-900 font-mono text-sm shrink-0">
                        ₹450
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200/80">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
                <h3 className="text-sm font-bold text-slate-900">All Doctor Prescriptions Fulfilled</h3>
                <p className="text-xs text-slate-500 mt-1">There are no pending doctor prescriptions in the queue for {selectedPatient.name}.</p>
              </div>
            )}
          </div>

          {/* Generated Pharmacy Invoices Audit Ledger */}
          <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-4">
            <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2 border-b border-slate-100 pb-3">
              <Receipt className="w-5 h-5 text-teal-600" />
              <span>Pharmacy Tax Invoices Ledger ({pharmacyInvoices.length})</span>
            </h2>

            {pharmacyInvoices.length > 0 ? (
              <div className="space-y-3">
                {pharmacyInvoices.map((inv) => (
                  <div
                    key={inv.id}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-extrabold text-teal-700 font-mono">{inv.invoiceNo}</span>
                        <span className="text-[10px] bg-emerald-50 text-emerald-800 font-bold px-2 py-0.5 rounded border border-emerald-200">
                          {inv.items.length} Line Items
                        </span>
                        <span className="text-[10px] bg-teal-50 text-teal-800 font-bold px-2 py-0.5 rounded border border-teal-200">
                          {inv.paymentMode}
                        </span>
                      </div>
                      <p className="text-slate-700 font-bold mt-1">
                        {inv.items.map((i) => i.name).join(" • ")}
                      </p>
                      <p className="text-slate-500 text-[11px]">
                        Date: {inv.date} at {inv.time} • Grand Total: <strong className="text-slate-900 font-bold">₹{inv.grandTotal.toLocaleString("en-IN")}</strong>
                      </p>
                    </div>

                    <button
                      onClick={() => setActiveInvoice(inv)}
                      className="px-3.5 py-1.5 rounded-lg bg-teal-600 text-white font-bold text-xs flex items-center justify-center space-x-1.5 hover:bg-teal-700 transition-colors shrink-0"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>View / Print Receipt</span>
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500 italic">No pharmacy invoices generated yet for this session.</p>
            )}
          </div>
        </div>

        {/* Right 5 Cols: Pharmacy Inventory Stock Management */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                <Pill className="w-5 h-5 text-indigo-600" />
                <span>Pharmacy Inventory Stock</span>
              </h2>
              <span className="text-xs font-bold text-slate-500">
                {pharmacyInventory.length} Items
              </span>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search stock item, batch..."
                value={inventorySearch}
                onChange={(e) => setInventorySearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-teal-500"
              />
            </div>

            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
              {filteredInventory.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200 text-xs space-y-2"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="font-extrabold text-slate-900 block">{item.name}</span>
                      <span className="text-[10px] text-slate-500 font-mono">
                        Batch: {item.batchNo} • HSN: {item.hsnCode}
                      </span>
                    </div>
                    <span className="font-extrabold text-teal-700 font-mono text-sm">
                      ₹{item.unitPrice}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-200/60">
                    <span className="text-[11px] font-bold">
                      In Stock:{" "}
                      <strong
                        className={`${
                          item.stockQty < 20 ? "text-rose-600" : "text-emerald-700"
                        }`}
                      >
                        {item.stockQty} Units
                      </strong>
                    </span>

                    <button
                      onClick={() => restockPharmacyItem(item.id, 25)}
                      className="px-2.5 py-1 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-[10px] transition-colors"
                      title="Restock 25 units"
                    >
                      + Restock (+25)
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modal 1: Fulfill Selected E-Rx & Payment Method */}
      {showFulfillRxModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xl max-w-lg w-full space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                <Pill className="w-5 h-5 text-rose-600" />
                <span>Fulfill {selectedRxIds.length} Prescriptions in Single Bill</span>
              </h3>
              <button onClick={() => setShowFulfillRxModal(false)} className="text-slate-400 font-bold text-xs">✕</button>
            </div>

            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Selected Items to Bill:</span>
              {pendingPrescriptions
                .filter((m) => selectedRxIds.includes(m.id))
                .map((m) => (
                  <div key={m.id} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs flex justify-between items-center">
                    <div>
                      <span className="font-bold text-slate-900 block">{m.drugName} ({m.dosage})</span>
                      <span className="text-[10px] text-teal-700">{m.frequency}</span>
                    </div>
                    <span className="font-bold font-mono text-slate-900">₹450</span>
                  </div>
                ))}
            </div>

            <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-200 flex justify-between items-center text-xs">
              <span className="text-teal-900 font-bold">Consolidated Invoice Total (Inc. 12% GST):</span>
              <span className="text-base font-extrabold text-teal-800 font-mono">
                ₹{Math.round(selectedRxIds.length * 450 * 1.12).toLocaleString("en-IN")}
              </span>
            </div>

            <form onSubmit={handleConfirmMultiRxDispense} className="space-y-3.5 text-xs">
              <div>
                <label className="text-slate-700 font-bold block mb-1">Select Payment Method</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRxPaymentMethod("wallet")}
                    className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all ${
                      rxPaymentMethod === "wallet"
                        ? "border-teal-500 bg-teal-50/70 text-teal-900 font-bold"
                        : "border-slate-200 bg-slate-50 text-slate-700 font-medium"
                    }`}
                  >
                    <div className="flex items-center space-x-1.5 mb-1">
                      <Wallet className="w-4 h-4 text-teal-600" />
                      <span>Caregiver Wallet</span>
                    </div>
                    <span className="text-[10px] text-teal-800">Deduct Total from Wallet (Bal: ₹{selectedPatient.walletBalance})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRxPaymentMethod("cash")}
                    className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all ${
                      rxPaymentMethod === "cash"
                        ? "border-teal-500 bg-teal-50/70 text-teal-900 font-bold"
                        : "border-slate-200 bg-slate-50 text-slate-700 font-medium"
                    }`}
                  >
                    <div className="flex items-center space-x-1.5 mb-1">
                      <CreditCard className="w-4 h-4 text-emerald-600" />
                      <span>Cash / UPI</span>
                    </div>
                    <span className="text-[10px] text-slate-500">Collect Cash / UPI</span>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl gradient-brand-btn text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-sm hover:opacity-95 transition-opacity"
              >
                <PackageCheck className="w-4 h-4" />
                <span>Confirm Payment & Print Consolidated Invoice</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal 2: Multi-Item Custom Pharmacy Bill Builder */}
      {showCustomBillModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xl max-w-xl w-full space-y-5 my-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                <ShoppingCart className="w-5 h-5 text-teal-600" />
                <span>Multi-Item Pharmacy Bill Builder</span>
              </h3>
              <button onClick={() => setShowCustomBillModal(false)} className="text-slate-400 font-bold text-xs">✕</button>
            </div>

            {/* Add Line Item Controls */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
              <span className="font-bold text-slate-800 block">➕ Add Line Item to Bill Cart</span>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-6">
                  <label className="text-slate-600 font-semibold block mb-1">Stock Item</label>
                  <select
                    value={selectedStockItemName}
                    onChange={(e) => {
                      setSelectedStockItemName(e.target.value);
                      const matched = pharmacyInventory.find((i) => i.name === e.target.value);
                      if (matched) setAddItemPrice(matched.unitPrice);
                    }}
                    className="w-full bg-white border border-slate-200 rounded-xl p-2 font-bold text-slate-900"
                  >
                    {pharmacyInventory.map((i) => (
                      <option key={i.id} value={i.name}>
                        {i.name} — ₹{i.unitPrice}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-3">
                  <label className="text-slate-600 font-semibold block mb-1">Qty</label>
                  <input
                    type="number"
                    min="1"
                    value={addItemQty}
                    onChange={(e) => setAddItemQty(parseInt(e.target.value) || 1)}
                    className="w-full bg-white border border-slate-200 rounded-xl p-2 font-bold"
                  />
                </div>

                <div className="sm:col-span-3">
                  <label className="text-slate-600 font-semibold block mb-1">Rate (₹)</label>
                  <input
                    type="number"
                    value={addItemPrice}
                    onChange={(e) => setAddItemPrice(parseInt(e.target.value) || 0)}
                    className="w-full bg-white border border-slate-200 rounded-xl p-2 font-bold font-mono"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddLineItemToCart}
                className="w-full py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add Item to Order Cart</span>
              </button>
            </div>

            {/* Cart Items Table */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Order Cart Items ({cartItems.length}):</span>
              {cartItems.length > 0 ? (
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between text-xs shadow-2xs"
                    >
                      <div>
                        <span className="font-extrabold text-slate-900 block">{item.name}</span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          Batch: {item.batchNo} • Qty: {item.qty} × ₹{item.unitPrice}
                        </span>
                      </div>

                      <div className="flex items-center space-x-3">
                        <span className="font-extrabold text-teal-700 font-mono">
                          ₹{(item.qty * item.unitPrice).toLocaleString("en-IN")}
                        </span>
                        <button
                          onClick={() => handleRemoveCartItem(item.id)}
                          className="text-rose-500 hover:text-rose-700 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400 italic">No items in the order cart. Add items above.</p>
              )}
            </div>

            {/* Calculation Breakdown */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Cart Subtotal:</span>
                <span className="font-mono font-bold">₹{cartSubtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>CGST (6%) + SGST (6%):</span>
                <span className="font-mono font-bold">₹{(cartCgst + cartSgst).toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-sm font-extrabold text-teal-900 pt-1 border-t border-slate-200">
                <span>Grand Total:</span>
                <span className="font-mono text-base text-teal-800">₹{cartGrandTotal.toLocaleString("en-IN")}</span>
              </div>
            </div>

            {/* Payment & Submit Form */}
            <form onSubmit={handleCreateCustomBill} className="space-y-3.5 text-xs">
              <div>
                <label className="text-slate-700 font-bold block mb-1">Select Payment Method</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setCustomBillPaymentMethod("wallet")}
                    className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all ${
                      customBillPaymentMethod === "wallet"
                        ? "border-teal-500 bg-teal-50/70 text-teal-900 font-bold"
                        : "border-slate-200 bg-slate-50 text-slate-700 font-medium"
                    }`}
                  >
                    <div className="flex items-center space-x-1.5 mb-1">
                      <Wallet className="w-4 h-4 text-teal-600" />
                      <span>Caregiver Wallet</span>
                    </div>
                    <span className="text-[10px] text-teal-800">Deduct from Wallet</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCustomBillPaymentMethod("cash")}
                    className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all ${
                      customBillPaymentMethod === "cash"
                        ? "border-teal-500 bg-teal-50/70 text-teal-900 font-bold"
                        : "border-slate-200 bg-slate-50 text-slate-700 font-medium"
                    }`}
                  >
                    <div className="flex items-center space-x-1.5 mb-1">
                      <CreditCard className="w-4 h-4 text-emerald-600" />
                      <span>Cash / UPI</span>
                    </div>
                    <span className="text-[10px] text-slate-500">Collect Cash / UPI</span>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={cartItems.length === 0}
                className={`w-full py-3 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 shadow-sm transition-opacity ${
                  cartItems.length > 0
                    ? "gradient-brand-btn text-white hover:opacity-95"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed"
                }`}
              >
                <Receipt className="w-4 h-4" />
                <span>Generate Consolidated Medical Tax Invoice</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal 3: Add New Inventory Item */}
      {showAddItemModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xl max-w-md w-full space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                <PackagePlus className="w-5 h-5 text-teal-600" />
                <span>Add New Pharmacy Stock Item</span>
              </h3>
              <button onClick={() => setShowAddItemModal(false)} className="text-slate-400 font-bold text-xs">✕</button>
            </div>

            <form onSubmit={handleAddNewItem} className="space-y-3.5 text-xs">
              <div>
                <label className="text-slate-700 font-bold block mb-1">Pharmaceutical Item Name</label>
                <input
                  type="text"
                  placeholder="e.g. Zinc & Carnitine Neuro-Syrup"
                  value={newItemName}
                  onChange={(e) => setNewItemName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-700 font-bold block mb-1">Batch Number</label>
                  <input
                    type="text"
                    value={newItemBatch}
                    onChange={(e) => setNewItemBatch(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="text-slate-700 font-bold block mb-1">Unit Price (₹)</label>
                  <input
                    type="number"
                    value={newItemPrice}
                    onChange={(e) => setNewItemPrice(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-mono font-bold"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">Initial Stock Quantity</label>
                <input
                  type="number"
                  value={newItemStock}
                  onChange={(e) => setNewItemStock(parseInt(e.target.value) || 0)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl gradient-brand-btn text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-sm hover:opacity-95 transition-opacity"
              >
                <PackagePlus className="w-4 h-4" />
                <span>Add Item to Pharmacy Inventory</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal 4: OFFICIAL PRINTABLE MEDICAL TAX INVOICE */}
      {activeInvoice && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-2xl max-w-2xl w-full space-y-6 print:shadow-none print:border-none print:max-w-none print:p-0">
            {/* Modal Actions Top Bar (Hidden on print) */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 print:hidden">
              <div className="flex items-center space-x-2 text-teal-800 font-extrabold text-sm">
                <Receipt className="w-5 h-5 text-teal-600" />
                <span>Official Medical Tax Invoice ({activeInvoice.items.length} Items)</span>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={handlePrint}
                  className="px-4 py-2 rounded-xl bg-teal-600 text-white font-bold text-xs flex items-center space-x-2 hover:bg-teal-700 transition-colors shadow-2xs"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Invoice / Save PDF</span>
                </button>

                <button
                  onClick={() => setActiveInvoice(null)}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-600 font-bold text-xs"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Official Printable Receipt Layout */}
            <div id="printable-receipt" className="space-y-6 text-slate-900 font-sans">
              {/* Receipt Header */}
              <div className="flex items-start justify-between border-b-2 border-slate-900 pb-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <img src="/logo.png" alt="plus+" className="h-8 w-auto" />
                    <span className="text-xl font-extrabold tracking-tight">PLUS+ HEALTH</span>
                  </div>
                  <p className="text-xs font-bold text-teal-700 uppercase tracking-wider mt-0.5">
                    Autism Centre of Excellence Pharmacy & Dispensary
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Drug License No: <strong className="text-slate-800">DL-2026-PH8820</strong> • GSTIN: <strong className="text-slate-800">07AAAAA0000A1Z5</strong>
                  </p>
                </div>

                <div className="text-right font-mono text-xs">
                  <span className="px-3 py-1 rounded bg-slate-900 text-white font-extrabold text-sm block">
                    TAX INVOICE
                  </span>
                  <span className="font-bold text-teal-800 block mt-1">{activeInvoice.invoiceNo}</span>
                  <span className="text-slate-500 block text-[11px]">{activeInvoice.date} • {activeInvoice.time}</span>
                </div>
              </div>

              {/* Patient & Doctor Details Grid */}
              <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div>
                  <span className="text-slate-500 font-semibold block uppercase text-[10px]">Patient Information</span>
                  <span className="font-extrabold text-slate-900 text-sm block">{activeInvoice.patientName}</span>
                  <span className="font-mono text-teal-800 font-bold block">UHID: {activeInvoice.uhid}</span>
                  <span className="font-mono text-slate-500 block text-[11px]">ABHA: {activeInvoice.abhaId}</span>
                </div>

                <div className="text-right">
                  <span className="text-slate-500 font-semibold block uppercase text-[10px]">Prescribing Clinician</span>
                  <span className="font-extrabold text-slate-900 text-sm block">{activeInvoice.doctorName}</span>
                  <span className="text-slate-600 font-medium block">Lead Developmental Pediatrician</span>
                  <span className="text-emerald-700 font-bold block text-[11px]">Payment: {activeInvoice.paymentMode}</span>
                </div>
              </div>

              {/* Itemized Table - Multiple Line Items Supported */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b-2 border-slate-300 text-slate-700 font-bold uppercase text-[10px]">
                      <th className="py-2.5 px-3">Item Description</th>
                      <th className="py-2.5 px-3">Batch No</th>
                      <th className="py-2.5 px-3">HSN Code</th>
                      <th className="py-2.5 px-3 text-center">Qty</th>
                      <th className="py-2.5 px-3 text-right">Unit Rate (₹)</th>
                      <th className="py-2.5 px-3 text-right">Amount (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {activeInvoice.items.map((item, idx) => (
                      <tr key={idx} className="text-slate-800">
                        <td className="py-3 px-3 font-bold">{item.name}</td>
                        <td className="py-3 px-3 font-mono text-[11px] text-slate-500">{item.batchNo}</td>
                        <td className="py-3 px-3 font-mono text-[11px] text-slate-500">{item.hsnCode}</td>
                        <td className="py-3 px-3 text-center font-bold">{item.qty}</td>
                        <td className="py-3 px-3 text-right font-mono">₹{item.unitPrice.toLocaleString("en-IN")}</td>
                        <td className="py-3 px-3 text-right font-mono font-bold">₹{item.lineTotal.toLocaleString("en-IN")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Financial Calculation Breakdown */}
              <div className="border-t-2 border-slate-900 pt-4 flex justify-between items-end text-xs">
                <div className="text-[11px] text-slate-500 space-y-1">
                  <p>• Goods once sold are non-returnable except for sealed medical defects.</p>
                  <p>• Verified by Credentialed Pharmacist.</p>
                  <p className="font-bold text-slate-800 pt-2">Thank you for trusting PLUS+ HEALTH Autism Centre!</p>
                </div>

                <div className="w-64 space-y-1.5 text-right font-mono text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal ({activeInvoice.items.length} items):</span>
                    <span>₹{activeInvoice.subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>CGST (6%):</span>
                    <span>₹{activeInvoice.cgst.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>SGST (6%):</span>
                    <span>₹{activeInvoice.sgst.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-base font-extrabold text-slate-900 pt-2 border-t border-slate-300">
                    <span>Grand Total:</span>
                    <span>₹{activeInvoice.grandTotal.toLocaleString("en-IN")}</span>
                  </div>
                </div>
              </div>

              {/* Stamp & Signature Footer */}
              <div className="pt-8 flex justify-between items-end text-xs text-slate-500 border-t border-slate-200">
                <div>
                  <p className="font-bold text-slate-800">PLUS+ HEALTH Dispensary Stamp</p>
                  <div className="w-24 h-12 rounded border-2 border-dashed border-teal-300 mt-1 flex items-center justify-center text-[10px] text-teal-700 font-bold">
                    VERIFIED & PAID
                  </div>
                </div>

                <div className="text-right">
                  <div className="w-36 border-b border-slate-400 mb-1" />
                  <p className="font-bold text-slate-800">Authorized Pharmacist Signature</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
