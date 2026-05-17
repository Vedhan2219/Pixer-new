import { useState } from 'react';

function VendorDashboard() {
  const [activeTab, setActiveTab] = useState('analytics');

  const renderContent = () => {
    switch (activeTab) {
      case 'analytics':
        return (
          <>
            <div className="dashboard-header">
              <div><h1>Vendor Dashboard</h1><p>Manage your digital marketplace products</p></div>
              <button className="btn btn-glow" onClick={() => setActiveTab('products')}>+ Add Product</button>
            </div>

            {/* Stats */}
            <div className="row g-4 mt-3">
              {[['58','Total Products','📦','#3b82f6'],['₹85K','Total Revenue','💰','#10b981'],['1.2K','Total Sales','📈','#8b5cf6'],['4.9','Avg Rating','⭐','#f59e0b']].map((s,i) => (
                <div className="col-md-3 col-6" key={i}>
                  <div className="dashboard-card animate-fade-up" style={{animationDelay:`${i*0.1}s`}}>
                    <div className="dash-card-icon" style={{background:s[3]+'20',color:s[3]}}>{s[2]}</div>
                    <h2 style={{background:'none', color:s[3], WebkitTextFillColor:'unset'}}>{s[0]}</h2>
                    <p>{s[1]}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Charts Row 1 */}
            <div className="row g-4 mt-4">
              <div className="col-lg-8">
                <div className="table-wrapper animate-fade-up">
                  <div className="table-header">
                    <h3>📈 Revenue Growth</h3>
                    <p style={{color:'var(--text-muted)',fontSize:'14px'}}>Monthly revenue trend — your business is <span style={{color:'#10b981',fontWeight:700}}>growing ↑</span></p>
                  </div>
                  <div style={{height: '220px', display: 'flex', alignItems: 'flex-end', gap: '8px', padding: '20px 0', borderBottom: '1px solid var(--border-glass)'}}>
                    {[30, 45, 40, 60, 55, 80, 75, 100, 90, 115, 105, 130].map((h, i) => (
                      <div key={i} style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px'}}>
                        <div style={{width: '100%', height: `${h}px`, background: 'var(--gradient-neon)', borderRadius: '4px 4px 0 0', opacity: 0.9}}></div>
                        <span style={{fontSize: '10px', color: 'var(--text-muted)'}}>M{i+1}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="col-lg-4">
                <div className="table-wrapper animate-fade-up" style={{animationDelay:'0.2s'}}>
                  <div className="table-header">
                    <h3>🍩 Sales Share</h3>
                    <p style={{color:'var(--text-muted)',fontSize:'14px'}}>By product</p>
                  </div>
                  <div style={{display: 'flex', justifyContent: 'center', margin: '20px 0'}}>
                    <div style={{
                      width: '150px', height: '150px', borderRadius: '50%',
                      background: 'conic-gradient(#3b82f6 0% 35%, #8b5cf6 35% 60%, #10b981 60% 80%, #f59e0b 80% 92%, #ef4444 92% 100%)',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
                    }}></div>
                  </div>
                  <div className="d-flex flex-wrap gap-2 justify-content-center mt-3">
                    {[['Dashboard','#3b82f6'], ['UI Kit','#8b5cf6'], ['Code','#10b981'], ['Template','#f59e0b']].map((item, i) => (
                      <span key={i} style={{fontSize:'11px',fontWeight:600,display:'flex',alignItems:'center',gap:'5px',color:'white'}}>
                        <span style={{width:'8px',height:'8px',borderRadius:'50%',background:item[1],display:'inline-block'}}></span>
                        {item[0]}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Charts Row 2 */}
            <div className="row g-4 mt-4">
              {/* 3. Sales Volume (CSS Progress) */}
              <div className="col-lg-6">
                <div className="table-wrapper animate-fade-up">
                  <div className="table-header">
                    <h3>📊 Sales Volume Targets</h3>
                    <p style={{color:'var(--text-muted)',fontSize:'14px'}}>Monthly goals</p>
                  </div>
                  <div style={{display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px'}}>
                    {[['React Admin (Goal: 500)', '85%'], ['Ecommerce Kit (Goal: 300)', '60%'], ['SaaS Template (Goal: 200)', '45%'], ['App UI (Goal: 100)', '90%']].map((item, i) => (
                      <div key={i}>
                        <div className="d-flex justify-content-between mb-1" style={{fontSize: '12px', fontWeight: 600, color: 'white'}}>
                          <span>{item[0]}</span>
                          <span>{item[1]}</span>
                        </div>
                        <div style={{width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px', overflow: 'hidden'}}>
                          <div style={{width: item[1], height: '100%', background: 'var(--gradient-neon)', borderRadius: '10px'}}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 4. Revenue Tracker (CSS Grid) */}
              <div className="col-lg-6">
                <div className="table-wrapper animate-fade-up" style={{animationDelay:'0.15s'}}>
                  <div className="table-header">
                    <h3>📉 Revenue Tracker</h3>
                    <p style={{color:'var(--text-muted)',fontSize:'14px'}}>Last 6 months performance</p>
                  </div>
                  <div style={{display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '10px', height: '150px', alignItems: 'end', marginTop: '30px'}}>
                     {[50, 70, 60, 90, 80, 100].map((h, i) => (
                      <div key={i} style={{width: '100%', height: `${h}%`, background: 'rgba(59,130,246,0.3)', border: '1px solid var(--primary)', borderRadius: '8px 8px 0 0', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'inset 0 0 10px rgba(59,130,246,0.5)'}}>
                         <span style={{color: 'white', fontSize: '10px', fontWeight: 'bold'}}>{h}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        );

      case 'products':
        return (
          <div className="animate-fade-up">
            <div className="dashboard-header">
              <div><h1>Manage Products</h1><p>View, edit, or delete your items</p></div>
              <button className="btn btn-primary" onClick={() => alert('Add product modal would open here!')}>+ Upload New Product</button>
            </div>
            <div className="table-wrapper mt-4">
              <table className="table align-middle">
                <thead><tr><th>Product Name</th><th>Sales</th><th>Status</th><th>Revenue</th><th>Actions</th></tr></thead>
                <tbody>
                  <tr>
                    <td><strong>React Dashboard</strong><br/><span style={{fontSize:'12px',color:'var(--text-muted)'}}>UI Templates</span></td>
                    <td>320</td>
                    <td><span className="status success">Active</span></td>
                    <td>₹35,000</td>
                    <td>
                      <button className="btn btn-sm" style={{background:'rgba(59,130,246,0.2)',color:'#3b82f6',marginRight:'8px',border:'none',borderRadius:'6px',padding:'4px 10px'}}>Edit</button>
                      <button className="btn btn-sm" style={{background:'rgba(239,68,68,0.2)',color:'#ef4444',border:'none',borderRadius:'6px',padding:'4px 10px'}}>Delete</button>
                    </td>
                  </tr>
                  <tr>
                    <td><strong>Ecommerce UI Kit</strong><br/><span style={{fontSize:'12px',color:'var(--text-muted)'}}>Figma</span></td>
                    <td>180</td>
                    <td><span className="status success">Active</span></td>
                    <td>₹20,000</td>
                    <td>
                      <button className="btn btn-sm" style={{background:'rgba(59,130,246,0.2)',color:'#3b82f6',marginRight:'8px',border:'none',borderRadius:'6px',padding:'4px 10px'}}>Edit</button>
                      <button className="btn btn-sm" style={{background:'rgba(239,68,68,0.2)',color:'#ef4444',border:'none',borderRadius:'6px',padding:'4px 10px'}}>Delete</button>
                    </td>
                  </tr>
                  <tr>
                    <td><strong>Portfolio Source Code</strong><br/><span style={{fontSize:'12px',color:'var(--text-muted)'}}>HTML/CSS</span></td>
                    <td>95</td>
                    <td><span className="status pending">Review</span></td>
                    <td>₹12,000</td>
                    <td>
                      <button className="btn btn-sm" style={{background:'rgba(59,130,246,0.2)',color:'#3b82f6',marginRight:'8px',border:'none',borderRadius:'6px',padding:'4px 10px'}}>Edit</button>
                      <button className="btn btn-sm" style={{background:'rgba(239,68,68,0.2)',color:'#ef4444',border:'none',borderRadius:'6px',padding:'4px 10px'}}>Delete</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'earnings':
        return (
          <div className="animate-fade-up">
            <div className="dashboard-header">
              <div><h1>Earnings & Payouts</h1><p>Track your financial performance</p></div>
              <button className="btn btn-glow" onClick={() => alert('Payout requested!')}>Request Payout</button>
            </div>
            
            <div className="row mt-3 mb-4">
              <div className="col-md-4">
                <div className="dashboard-card text-center">
                  <h4 style={{color:'var(--text-muted)',fontSize:'16px'}}>Available Balance</h4>
                  <h2 style={{fontSize:'42px',margin:'10px 0',color:'#10b981'}}>₹12,450</h2>
                  <p style={{color:'var(--text-muted)',fontSize:'12px'}}>Minimum payout is ₹5,000</p>
                </div>
              </div>
            </div>

            <div className="table-wrapper">
              <div className="table-header"><h3>Recent Payouts</h3></div>
              <table className="table align-middle">
                <thead><tr><th>Date</th><th>Amount</th><th>Method</th><th>Status</th></tr></thead>
                <tbody>
                  <tr><td>01 May 2026</td><td>₹45,000</td><td>Bank Transfer (***1234)</td><td><span className="status success">Processed</span></td></tr>
                  <tr><td>01 Apr 2026</td><td>₹32,500</td><td>Bank Transfer (***1234)</td><td><span className="status success">Processed</span></td></tr>
                  <tr><td>01 Mar 2026</td><td>₹18,200</td><td>PayPal (ven***@ex.com)</td><td><span className="status success">Processed</span></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="animate-fade-up">
            <div className="dashboard-header">
              <div><h1>Store Settings</h1><p>Manage your vendor profile</p></div>
            </div>
            <div className="table-wrapper mt-4" style={{maxWidth:'700px'}}>
              <form onSubmit={(e) => { e.preventDefault(); alert('Store settings saved!'); }}>
                <div className="mb-4">
                  <label style={{color:'white',marginBottom:'8px',display:'block',fontWeight:600}}>Store Name</label>
                  <input type="text" className="form-control" style={{background:'rgba(0,0,0,0.3)',border:'1px solid var(--border-glass)',color:'white',padding:'12px 16px',borderRadius:'8px',width:'100%'}} defaultValue="Vendor Pro Solutions" />
                </div>
                <div className="mb-4">
                  <label style={{color:'white',marginBottom:'8px',display:'block',fontWeight:600}}>Support Email</label>
                  <input type="email" className="form-control" style={{background:'rgba(0,0,0,0.3)',border:'1px solid var(--border-glass)',color:'white',padding:'12px 16px',borderRadius:'8px',width:'100%'}} defaultValue="support@vendorpro.com" />
                </div>
                <div className="mb-4">
                  <label style={{color:'white',marginBottom:'8px',display:'block',fontWeight:600}}>Store Description</label>
                  <textarea className="form-control" rows="4" style={{background:'rgba(0,0,0,0.3)',border:'1px solid var(--border-glass)',color:'white',padding:'12px 16px',borderRadius:'8px',width:'100%'}} defaultValue="Premium digital assets and React UI kits for modern developers."></textarea>
                </div>
                <button type="submit" className="btn btn-glow w-100">Save Store Settings</button>
              </form>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section className="dashboard-page">
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-3 p-0">
            <div className="dashboard-sidebar vendor-sidebar">
              <h2 className="dashboard-logo">🏪 Vendor Panel</h2>
              <div className="sidebar-user">
                <div className="sidebar-avatar" style={{background:'#8b5cf6'}}>V</div>
                <div><h6>Vendor Pro</h6><span>Verified Seller</span></div>
              </div>
              <ul className="dashboard-menu">
                <li className={activeTab === 'analytics' ? 'active' : ''} onClick={() => setActiveTab('analytics')}>📊 Analytics</li>
                <li className={activeTab === 'products' ? 'active' : ''} onClick={() => setActiveTab('products')}>📦 Products</li>
                <li className={activeTab === 'earnings' ? 'active' : ''} onClick={() => setActiveTab('earnings')}>💰 Earnings</li>
                <li className={activeTab === 'settings' ? 'active' : ''} onClick={() => setActiveTab('settings')}>⚙️ Settings</li>
                <li onClick={() => window.location.href = '/'}>🚪 Exit to Marketplace</li>
              </ul>
            </div>
          </div>
          <div className="col-lg-9">
            <div className="dashboard-content">
              {renderContent()}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default VendorDashboard;