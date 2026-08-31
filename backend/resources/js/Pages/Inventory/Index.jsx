import React, { useState, useEffect } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import TextureCard from '../../Components/ui/TextureCard';
import AnimatedNumber from '../../Components/ui/AnimatedNumber';
import { 
    Package, 
    Plus, 
    AlertTriangle, 
    Wrench, 
    Layers, 
    DollarSign, 
    X,
    Check,
    ArrowUpRight
} from 'lucide-react';

export default function Index({
    items = [],
    activeJobs = [],
    stats = { total_items: 0, low_stock_count: 0, total_valuation: 0 }
}) {
    const [inventoryList, setInventoryList] = useState(items);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);

    useEffect(() => {
        setInventoryList(items);
    }, [items]);

    const { data: addData, setData: setAddData, post: postAdd, processing: adding, reset: resetAdd } = useForm({
        name: '',
        sku: '',
        category: 'Plumbing & Pipefitting',
        stock_quantity: 20,
        min_threshold: 5,
        unit_cost: 15.00,
        unit_price: 35.00,
    });

    const { data: assignData, setData: setAssignData, post: postAssign, processing: assigning, reset: resetAssign } = useForm({
        service_job_id: activeJobs[0]?.id || '',
        inventory_item_id: '',
        quantity: 1,
    });

    const submitAdd = (e) => {
        e.preventDefault();
        postAdd('/inventory', {
            preserveScroll: true,
            onSuccess: () => {
                setIsAddModalOpen(false);
                resetAdd();
            }
        });
    };

    const submitAssign = (e) => {
        e.preventDefault();
        postAssign('/inventory/assign-job', {
            preserveScroll: true,
            onSuccess: () => {
                setIsAssignModalOpen(false);
                resetAssign();
            }
        });
    };

    const openAssignModal = (item) => {
        setSelectedItem(item);
        setAssignData({
            service_job_id: activeJobs[0]?.id || '',
            inventory_item_id: item.id,
            quantity: 1,
        });
        setIsAssignModalOpen(true);
    };

    const updateQuickStock = (id, adjustment) => {
        setInventoryList((prev) =>
            prev.map((item) => {
                if (item.id === id) {
                    const newCount = Math.max(0, item.stock_quantity + adjustment);
                    return { ...item, stock_quantity: newCount };
                }
                return item;
            })
        );

        router.patch(
            `/inventory/${id}/stock`, 
            { adjustment }, 
            { 
                preserveScroll: true, 
                preserveState: true,
                only: ['items', 'stats'],
            }
        );
    };

    return (
        <AppLayout
            title="Truck Inventory & Parts Catalog"
            headerAction={
                <button
                    type="button"
                    onClick={() => setIsAddModalOpen(true)}
                    className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs py-2.5 px-4 rounded-xl shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                >
                    <Plus className="w-4 h-4" />
                    <span>Add New Part</span>
                </button>
            }
        >
            <Head title="Inventory & Parts" />

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
                <TextureCard glowColor="rgba(245, 158, 11, 0.15)">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-gray-400">Total Catalog Items</span>
                        <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center border border-amber-500/20">
                            <Package className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-extrabold text-white mb-1">
                        <AnimatedNumber value={stats.total_items} />
                    </div>
                    <div className="text-xs text-gray-400">Tracked across fleet</div>
                </TextureCard>

                <TextureCard glowColor="rgba(239, 68, 68, 0.15)">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-gray-400">Low Stock Alerts</span>
                        <div className="w-8 h-8 rounded-xl bg-red-500/15 text-red-400 flex items-center justify-center border border-red-500/20">
                            <AlertTriangle className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-extrabold text-white mb-1">
                        <AnimatedNumber value={stats.low_stock_count} />
                    </div>
                    <div className="text-xs text-red-400">Under reorder threshold</div>
                </TextureCard>

                {/* Stock Valuation Card (KEEP GREEN - MONEY ASSET VALUE) */}
                <TextureCard glowColor="rgba(16, 185, 129, 0.15)">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-gray-400">Total Stock Valuation</span>
                        <div className="w-8 h-8 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                            <DollarSign className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-extrabold text-emerald-400 mb-1">
                        <AnimatedNumber value={Number(stats.total_valuation || 0)} prefix="$" decimals={2} />
                    </div>
                    <div className="text-xs text-gray-400">Inventory asset value</div>
                </TextureCard>
            </div>

            {/* Inventory Table */}
            <div className="bg-[#0E1422] border border-white/10 rounded-2xl overflow-hidden shadow-sm">
                <div className="p-4 border-b border-white/10 flex justify-between items-center">
                    <h3 className="text-sm font-bold text-white">Parts & Materials Catalog</h3>
                    <span className="text-xs text-gray-400">{inventoryList.length} items</span>
                </div>

                {inventoryList.length === 0 ? (
                    <div className="p-12 text-center text-gray-500 text-sm">
                        No inventory parts registered yet. Add parts to start tracking van stock levels.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-gray-300">
                            <thead className="bg-white/[0.02] border-b border-white/10 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                                <tr>
                                    <th className="px-5 py-3.5">SKU / Code</th>
                                    <th className="px-5 py-3.5">Item Name & Category</th>
                                    <th className="px-5 py-3.5">Stock Level</th>
                                    <th className="px-5 py-3.5">Cost / Price</th>
                                    <th className="px-5 py-3.5 text-right">Quick Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {inventoryList.map((item) => {
                                    const isLow = item.stock_quantity <= item.min_threshold;

                                    return (
                                        <tr key={item.id} className="hover:bg-white/[0.02] transition-colors">
                                            <td className="px-5 py-4 font-mono font-bold text-amber-400 text-xs">
                                                {item.sku}
                                            </td>
                                            <td className="px-5 py-4">
                                                <div className="font-bold text-white text-xs">{item.name}</div>
                                                <div className="text-xs text-gray-400">{item.category}</div>
                                            </td>
                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-2">
                                                    <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border transition-all ${
                                                        isLow 
                                                            ? 'bg-red-500/15 text-red-400 border-red-500/30' 
                                                            : 'bg-zinc-800/80 text-zinc-300 border-zinc-700/50'
                                                    }`}>
                                                        {item.stock_quantity} units
                                                    </span>
                                                    {isLow && (
                                                        <span className="text-[10px] text-red-400 font-bold flex items-center gap-0.5">
                                                            <AlertTriangle className="w-3 h-3" />
                                                            Low
                                                        </span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-5 py-4 text-xs">
                                                <span className="text-gray-400">Cost: ${Number(item.unit_cost).toFixed(2)}</span>
                                                <span className="text-emerald-400 font-bold block">Sell: ${Number(item.unit_price).toFixed(2)}</span>
                                            </td>
                                            <td className="px-5 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <div className="flex items-center bg-white/5 border border-white/10 rounded-lg overflow-hidden">
                                                        <button
                                                            type="button"
                                                            onClick={() => updateQuickStock(item.id, -1)}
                                                            className="px-2.5 py-1 hover:bg-white/10 active:scale-90 text-xs font-bold text-gray-400 hover:text-white transition-transform cursor-pointer"
                                                            title="Decrease stock by 1"
                                                        >
                                                            -
                                                        </button>
                                                        <span className="px-2.5 text-xs font-mono font-bold text-white min-w-[28px] text-center">
                                                            {item.stock_quantity}
                                                        </span>
                                                        <button
                                                            type="button"
                                                            onClick={() => updateQuickStock(item.id, 1)}
                                                            className="px-2.5 py-1 hover:bg-white/10 active:scale-90 text-xs font-bold text-gray-400 hover:text-white transition-transform cursor-pointer"
                                                            title="Increase stock by 1"
                                                        >
                                                            +
                                                        </button>
                                                    </div>

                                                    <button
                                                        type="button"
                                                        onClick={() => openAssignModal(item)}
                                                        className="text-xs font-bold text-amber-400 hover:text-amber-300 bg-white/5 hover:bg-white/10 px-2.5 py-1.5 rounded-lg border border-white/5 transition-all cursor-pointer"
                                                    >
                                                        Use on Job
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Modal: Add Inventory Item */}
            {isAddModalOpen && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-[#0E1422] border border-white/10 rounded-2xl w-full max-w-lg p-6 shadow-2xl">
                        <div className="flex justify-between items-center pb-4 border-b border-white/10 mb-5">
                            <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                <Package className="w-5 h-5 text-amber-400" />
                                <span>Add Part to Inventory</span>
                            </h3>
                            <button type="button" onClick={() => setIsAddModalOpen(false)} className="text-gray-400 hover:text-white cursor-pointer">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={submitAdd} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">
                                    Item Name *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={addData.name}
                                    onChange={(e) => setAddData('name', e.target.value)}
                                    placeholder="e.g. 3/4 inch Copper Ball Valve"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">
                                        SKU / Part #
                                    </label>
                                    <input
                                        type="text"
                                        value={addData.sku}
                                        onChange={(e) => setAddData('sku', e.target.value)}
                                        placeholder="VALV-34-CP"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">
                                        Category *
                                    </label>
                                    <select
                                        value={addData.category}
                                        onChange={(e) => setAddData('category', e.target.value)}
                                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                                    >
                                        <option value="Plumbing & Pipefitting">Plumbing & Pipefitting</option>
                                        <option value="HVAC & Refrigeration">HVAC & Refrigeration</option>
                                        <option value="Electrical & Wiring">Electrical & Wiring</option>
                                        <option value="Hardware & Fasteners">Hardware & Fasteners</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">
                                        Starting Stock Qty *
                                    </label>
                                    <input
                                        type="number"
                                        required
                                        value={addData.stock_quantity}
                                        onChange={(e) => setAddData('stock_quantity', e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">
                                        Low-Stock Threshold *
                                    </label>
                                    <input
                                        type="number"
                                        required
                                        value={addData.min_threshold}
                                        onChange={(e) => setAddData('min_threshold', e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">
                                        Unit Cost ($) *
                                    </label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        required
                                        value={addData.unit_cost}
                                        onChange={(e) => setAddData('unit_cost', e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">
                                        Customer Bill Price ($) *
                                    </label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        required
                                        value={addData.unit_price}
                                        onChange={(e) => setAddData('unit_price', e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
                                <button
                                    type="button"
                                    onClick={() => setIsAddModalOpen(false)}
                                    className="px-4 py-2 text-xs font-semibold text-gray-400 hover:text-white bg-white/5 rounded-xl cursor-pointer"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={adding}
                                    className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs px-4 py-2 rounded-xl shadow-lg shadow-amber-500/20 cursor-pointer disabled:opacity-50"
                                >
                                    <Plus className="w-3.5 h-3.5" />
                                    <span>Save Item</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal: Assign Part to Job */}
            {isAssignModalOpen && selectedItem && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-[#0E1422] border border-white/10 rounded-2xl w-full max-w-md p-6 shadow-2xl">
                        <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                            <Wrench className="w-4 h-4 text-amber-400" />
                            <span>Assign Part to Service Job</span>
                        </h3>
                        <p className="text-xs text-gray-400 mb-4">
                            Part: <strong className="text-white">{selectedItem.name}</strong> ({selectedItem.stock_quantity} available)
                        </p>

                        <form onSubmit={submitAssign} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">
                                    Target Work Order *
                                </label>
                                <select
                                    required
                                    value={assignData.service_job_id}
                                    onChange={(e) => setAssignData('service_job_id', e.target.value)}
                                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                                >
                                    {activeJobs.map((j) => (
                                        <option key={j.id} value={j.id}>{j.job_number}: {j.title}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">
                                    Quantity Used *
                                </label>
                                <input
                                    type="number"
                                    min="1"
                                    max={selectedItem.stock_quantity}
                                    required
                                    value={assignData.quantity}
                                    onChange={(e) => setAssignData('quantity', e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                                />
                            </div>

                            <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
                                <button
                                    type="button"
                                    onClick={() => setIsAssignModalOpen(false)}
                                    className="px-4 py-2 text-xs font-semibold text-gray-400 hover:text-white bg-white/5 rounded-xl cursor-pointer"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={assigning}
                                    className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-extrabold text-xs px-4 py-2 rounded-xl shadow-lg shadow-amber-500/20 cursor-pointer"
                                >
                                    <span>Assign & Deduct Stock</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
