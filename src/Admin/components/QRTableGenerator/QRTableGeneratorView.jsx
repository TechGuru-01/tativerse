import React, { useState, useRef } from 'react';
import { QrCode, Printer, Plus, Layers } from 'lucide-react';
import { useOrders } from '../../context/OrderContext.jsx';
import { DEFAULT_TABLES } from '../../data/tableData.js';
import { QRSettingsPanel } from './QRSettingsPanel.jsx';
import { QRBatchModal } from './QRBatchModal.jsx';
import { QRSingleAddModal } from './QRSingleAddModal.jsx';
import { QRSimulatorModal } from './QRSimulatorModal.jsx';
import { QRTableCard } from './QRTableCard.jsx';

export const QRTableGeneratorView = () => {
  const { menuItems, addNewOrder, setActiveTab } = useOrders();

  const [tables, setTables] = useState(DEFAULT_TABLES);
  const [selectedAreaFilter, setSelectedAreaFilter] = useState('All');
  
  // Customization settings
  const [restaurantName, setRestaurantName] = useState('Kitchen Ops Grill & Bar');
  const [callToAction, setCallToAction] = useState('Scan to View Menu & Order');
  const [wifiNotice, setWifiNotice] = useState('Free Wi-Fi: KitchenOpsGuest');
  const [baseUrl, setBaseUrl] = useState(() => {
    if (typeof window !== 'undefined' && window.location.origin) {
      return `${window.location.origin}${window.location.pathname}`;
    }
    return 'https://kitchenops.order';
  });
  const [qrColor, setQrColor] = useState('#0f172a');
  const [cardStyle, setCardStyle] = useState('stand');
  const [copiedId, setCopiedId] = useState(null);

  // Batch Generation Modal / State
  const [showBatchModal, setShowBatchModal] = useState(false);
  const [batchPrefix, setBatchPrefix] = useState('Table');
  const [batchStart, setBatchStart] = useState(1);
  const [batchCount, setBatchCount] = useState(10);
  const [batchArea, setBatchArea] = useState('Indoor');
  const [batchSeats, setBatchSeats] = useState(4);

  // Single Add Form
  const [showAddSingle, setShowAddSingle] = useState(false);
  const [newTableName, setNewTableName] = useState('');
  const [newTableArea, setNewTableArea] = useState('Indoor');
  const [newTableSeats, setNewTableSeats] = useState(4);

  // Test Customer Scan Simulator Modal
  const [simulatorTable, setSimulatorTable] = useState(null);
  const [simCart, setSimCart] = useState({});
  const [simNotes, setSimNotes] = useState('');
  const [orderSuccessMsg, setOrderSuccessMsg] = useState(false);

  const printAreaRef = useRef(null);

  // Filtered tables
  const filteredTables = tables.filter((t) => 
    selectedAreaFilter === 'All' ? true : t.area === selectedAreaFilter
  );

  const getTableUrl = (t) => {
    const matchNum = t.tableNumber.match(/\d+/);
    const num = matchNum ? matchNum[0] : '1';
    const cleanBase = baseUrl ? baseUrl.replace(/\/+$/, '') : (window.location.origin + window.location.pathname);
    return `${cleanBase}?view=customer&table=${num}`;
  };

  const handleCopyLink = (table) => {
    const url = getTableUrl(table);
    navigator.clipboard.writeText(url);
    setCopiedId(table.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownloadSVG = (table) => {
    const svgEl = document.getElementById(`qr-svg-${table.id}`);
    if (!svgEl) return;
    const svgData = new XMLSerializer().serializeToString(svgEl);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const svgUrl = URL.createObjectURL(svgBlob);
    const downloadLink = document.createElement('a');
    downloadLink.href = svgUrl;
    downloadLink.download = `${table.tableNumber.replace(/\s+/g, '_')}_QR.svg`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
    URL.revokeObjectURL(svgUrl);
  };

  const handlePrintAll = () => {
    window.print();
  };

  const handleAddBatch = (e) => {
    e.preventDefault();
    const newItems = [];
    for (let i = 0; i < batchCount; i++) {
      const num = batchStart + i;
      const tName = `${batchPrefix} ${num}`;
      newItems.push({
        id: `t-gen-${Date.now()}-${i}`,
        tableNumber: tName,
        area: batchArea,
        seats: batchSeats,
      });
    }
    setTables((prev) => [...prev, ...newItems]);
    setShowBatchModal(false);
  };

  const handleAddSingle = (e) => {
    e.preventDefault();
    if (!newTableName.trim()) return;
    setTables((prev) => [
      ...prev,
      {
        id: `t-single-${Date.now()}`,
        tableNumber: newTableName.trim(),
        area: newTableArea,
        seats: newTableSeats,
      },
    ]);
    setNewTableName('');
    setShowAddSingle(false);
  };

  const handleDeleteTable = (id) => {
    setTables((prev) => prev.filter((t) => t.id !== id));
  };

  // Customer Order Simulation
  const handleOpenSimulator = (table) => {
    setSimulatorTable(table);
    setSimCart({});
    setSimNotes('');
    setOrderSuccessMsg(false);
  };

  const handleSimAddToCart = (menuItemId) => {
    setSimCart((prev) => ({
      ...prev,
      [menuItemId]: (prev[menuItemId] || 0) + 1,
    }));
  };

  const handleSimRemoveFromCart = (menuItemId) => {
    setSimCart((prev) => {
      const updated = { ...prev };
      if (updated[menuItemId] > 1) {
        updated[menuItemId] -= 1;
      } else {
        delete updated[menuItemId];
      }
      return updated;
    });
  };

  const handleSimulateSubmitOrder = () => {
    if (!simulatorTable) return;
    const selectedItems = [];

    Object.entries(simCart).forEach(([itemId, qty]) => {
      const item = menuItems.find((m) => m.id === itemId);
      if (item && Number(qty) > 0) {
        selectedItems.push({
          id: `item-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
          menuItemId: item.id,
          name: item.name,
          quantity: Number(qty),
          price: Number(item.price),
          category: item.category,
        });
      }
    });

    if (selectedItems.length === 0) return;

    const subtotal = selectedItems.reduce((sum, it) => sum + it.price * it.quantity, 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    addNewOrder({
      tableNumber: simulatorTable.tableNumber,
      orderType: 'dine_in',
      guestCount: simulatorTable.seats,
      serverName: 'QR Self-Order',
      items: selectedItems,
      kitchenNotes: simNotes ? `[QR Order] ${simNotes}` : '[QR Customer Mobile Order]',
      subtotal,
      tax,
      total,
    });

    setOrderSuccessMsg(true);
    setTimeout(() => {
      setSimulatorTable(null);
      setActiveTab('received');
    }, 1200);
  };

  return (
    <div id="qr-generator-view" className="space-y-6">
      {/* Top Header */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-800">
            <QrCode className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">QR Table Generator</h2>
            <p className="text-xs text-slate-500">
              Generate, customize, test, and print digital menu & ordering QR stands for tables
            </p>
          </div>
        </div>

        {/* Top Header Actions */}
        <div className="flex items-center gap-2">
          <button
            id="btn-batch-generate"
            onClick={() => setShowBatchModal(true)}
            className="bg-white hover:bg-slate-50 text-slate-700 font-medium px-3.5 py-2 rounded-lg border border-slate-200 text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-slate-500" />
            <span>Batch Tables</span>
          </button>

          <button
            id="btn-add-single-table"
            onClick={() => setShowAddSingle(true)}
            className="bg-white hover:bg-slate-50 text-slate-700 font-medium px-3.5 py-2 rounded-lg border border-slate-200 text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-slate-500" />
            <span>+ Add Table</span>
          </button>

          <button
            id="btn-print-all-stands"
            onClick={handlePrintAll}
            className="bg-slate-900 hover:bg-slate-800 text-white font-medium px-4 py-2 rounded-lg text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
          >
            <Printer className="w-4 h-4" />
            <span>Print All Stands ({tables.length})</span>
          </button>
        </div>
      </div>

      {/* Stand Customizer Panel */}
      <QRSettingsPanel
        restaurantName={restaurantName}
        setRestaurantName={setRestaurantName}
        callToAction={callToAction}
        setCallToAction={setCallToAction}
        wifiNotice={wifiNotice}
        setWifiNotice={setWifiNotice}
        baseUrl={baseUrl}
        setBaseUrl={setBaseUrl}
        cardStyle={cardStyle}
        setCardStyle={setCardStyle}
        qrColor={qrColor}
        setQrColor={setQrColor}
      />

      {/* Area Filter Tabs */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-lg border border-slate-200 shadow-xs">
          {['All', 'Indoor', 'Patio', 'Bar', 'VIP Booth'].map((area) => (
            <button
              key={area}
              onClick={() => setSelectedAreaFilter(area)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                selectedAreaFilter === area
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {area} ({area === 'All' ? tables.length : tables.filter((t) => t.area === area).length})
            </button>
          ))}
        </div>

        <span className="text-xs text-slate-400 font-medium">
          Showing {filteredTables.length} table stands
        </span>
      </div>

      {/* 3-Column QR Tables Grid */}
      <div ref={printAreaRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredTables.map((table) => (
          <QRTableCard
            key={table.id}
            table={table}
            tableUrl={getTableUrl(table)}
            restaurantName={restaurantName}
            callToAction={callToAction}
            wifiNotice={wifiNotice}
            qrColor={qrColor}
            isCopied={copiedId === table.id}
            onDelete={handleDeleteTable}
            onCopyLink={handleCopyLink}
            onDownloadSVG={handleDownloadSVG}
            onPrint={handlePrintAll}
            onOpenSimulator={handleOpenSimulator}
          />
        ))}
      </div>

      {/* Batch Table Generation Modal */}
      <QRBatchModal
        isOpen={showBatchModal}
        onClose={() => setShowBatchModal(false)}
        onSubmit={handleAddBatch}
        batchPrefix={batchPrefix}
        setBatchPrefix={setBatchPrefix}
        batchStart={batchStart}
        setBatchStart={setBatchStart}
        batchCount={batchCount}
        setBatchCount={setBatchCount}
        batchArea={batchArea}
        setBatchArea={setBatchArea}
        batchSeats={batchSeats}
        setBatchSeats={setBatchSeats}
      />

      {/* Add Single Table Modal */}
      <QRSingleAddModal
        isOpen={showAddSingle}
        onClose={() => setShowAddSingle(false)}
        onSubmit={handleAddSingle}
        newTableName={newTableName}
        setNewTableName={setNewTableName}
        newTableArea={newTableArea}
        setNewTableArea={setNewTableArea}
        newTableSeats={newTableSeats}
        setNewTableSeats={setNewTableSeats}
      />

      {/* Customer Mobile Ordering Simulator Modal */}
      <QRSimulatorModal
        simulatorTable={simulatorTable}
        onClose={() => setSimulatorTable(null)}
        menuItems={menuItems}
        simCart={simCart}
        simNotes={simNotes}
        setSimNotes={setSimNotes}
        orderSuccessMsg={orderSuccessMsg}
        onAddToCart={handleSimAddToCart}
        onRemoveFromCart={handleSimRemoveFromCart}
        onSubmitOrder={handleSimulateSubmitOrder}
      />
    </div>
  );
};
