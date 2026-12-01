import React, { useState } from 'react';
import Sidebar from './components/Sidebar';

export default function App() {
  const [activeModule, setActiveModule] = useState('finance');

  const renderContent = () => {
    switch (activeModule) {
      case 'finance':
        return (
          <div>
            <h2>Finance Dashboard</h2>
            <p>Monitor company budgets, cash flow, and financial reports.</p>
            <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
              <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', flex: 1 }}>
                <h3>Total Revenue</h3>
                <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#16a34a' }}>$1,245,800</p>
              </div>
              <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', flex: 1 }}>
                <h3>Operating Expenses</h3>
                <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#dc2626' }}>$432,100</p>
              </div>
            </div>
          </div>
        );
      case 'procurement':
        return (
          <div>
            <h2>Procurement Management</h2>
            <p>Manage purchase orders, vendor contracts, and supply chain logistics.</p>
            <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginTop: '20px' }}>
              <h3>Active Purchase Orders</h3>
              <p style={{ color: '#64748b' }}>No pending vendor bottlenecks. 14 orders in transit.</p>
            </div>
          </div>
        );
      case 'inventory':
        return (
          <div>
            <h2>Inventory Control</h2>
            <p>Track warehouse stock levels, item movements, and reorder alerts.</p>
            <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginTop: '20px' }}>
              <h3>Warehouse Stock Status</h3>
              <p style={{ color: '#16a34a', fontWeight: 'bold' }}>Optimal Levels (94% capacity utilized)</p>
            </div>
          </div>
        );
      case 'sales':
        return (
          <div>
            <h2>Sales & Orders</h2>
            <p>View customer orders, sales pipelines, and fulfillment statuses.</p>
            <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginTop: '20px' }}>
              <h3>Q4 Pipeline Target</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#2563eb' }}>$3,500,000</p>
            </div>
          </div>
        );
      default:
        return <h2>Select a module from the sidebar</h2>;
    }
  };

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar setActiveModule={setActiveModule} />
      <div style={{ padding: '40px', flex: 1, background: '#f8fafc', height: '100vh', boxSizing: 'border-box' }}>
        <h1 style={{ marginTop: 0, color: '#1e293b' }}>EnterpriseX ERP System</h1>
        {renderContent()}
      </div>
    </div>
  );
}