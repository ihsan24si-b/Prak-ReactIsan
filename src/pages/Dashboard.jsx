import { FaWrench, FaCarSide, FaBan, FaMoneyBillWave } from "react-icons/fa";
import PageHeader from "../components/PageHeader";

export default function Dashboard() {
    return (
        <div id="dashboard-container">
            <PageHeader 
                title="Workshop Overview" 
                breadcrumb="Statistics" 
            >
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700 transition-all shadow-md">
                    + Generate Report
                </button>
            </PageHeader>
            <div id="dashboard-grid" className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
                
                <div id="dashboard-orders" className="bg-white border border-slate-100 rounded-2xl p-5 flex items-center space-x-4 shadow-sm">
                    <div id="orders-icon" className="bg-blue-100 rounded-full p-4 text-3xl text-blue-600 ">
                        <FaWrench />
                    </div>
                    <div id="orders-info" className="flex flex-col">
                        <span id="orders-count" className="font-black text-2xl text-slate-800">42</span>
                        <span id="orders-text" className="text-slate-500 text-sm font-medium">Services Today</span>
                    </div>
                </div>

                <div id="dashboard-delivered" className="bg-white border border-slate-100 rounded-2xl p-5 flex items-center space-x-4 shadow-sm">
                    <div id="delivered-icon" className="bg-emerald-100 rounded-full p-4 text-3xl text-emerald-600 ">
                        <FaCarSide />
                    </div>
                    <div id="delivered-info" className="flex flex-col">
                        <span id="delivered-count" className="font-black text-2xl text-slate-800">28</span>
                        <span id="delivered-text" className="text-slate-500 text-sm font-medium">Completed</span>
                    </div>
                </div>

                <div id="dashboard-canceled" className="bg-white border border-slate-100 rounded-2xl p-5 flex items-center space-x-4 shadow-sm">
                    <div id="canceled-icon" className="bg-rose-100 rounded-full p-4 text-3xl text-rose-600">
                        <FaBan />
                    </div>
                    <div id="canceled-info" className="flex flex-col">
                        <span id="canceled-count" className="font-black text-2xl text-slate-800">3</span>
                        <span id="canceled-text" className="text-slate-500 text-sm font-medium">Cancelled</span>
                    </div>
                </div>

                <div id="dashboard-revenue" className="bg-white border border-slate-100 rounded-2xl p-5 flex items-center space-x-4 shadow-sm">
                    <div id="revenue-icon" className="bg-amber-100 rounded-full p-4 text-3xl text-amber-600">
                        <FaMoneyBillWave />
                    </div>
                    <div id="revenue-info" className="flex flex-col">
                        <span id="revenue-amount" className="font-black text-2xl text-slate-800">Rp 4.2M</span>
                        <span id="revenue-text" className="text-slate-500 text-sm font-medium">Daily Revenue</span>
                    </div>
                </div>

            </div>
        </div>
    );
}