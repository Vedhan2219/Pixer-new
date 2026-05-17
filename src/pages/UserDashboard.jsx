import { useState } from 'react';
import { Link } from 'react-router-dom';

function UserDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <>
            <div className="dashboard-header">
              <div><h1>User Dashboard</h1><p>Welcome back to Pixer marketplace</p></div>
              <button className="btn btn-glow" onClick={() => setActiveTab('settings')}>Edit Profile</button>
            </div>

            {/* Stats */}
            <div className="row g-4 mt-3">
              {[['24','Total Orders','📦','#3b82f6'],['12','Downloads','📥','#8b5cf6'],['5','Wishlist Items','❤️','#ec4899'],['₹18K','Total Spent','💰','#10b981']].map((s,i) => (
                <div className="col-md-3 col-6" key={i}>
                  <div className="dashboard-card animate-fade-up" style={{animationDelay:`${i*0.1}s`}}>
                    <div className="dash-card-icon" style={{background:s[3]+'20',color:s[3]}}>{s[2]}</div>
                    <h2 style={{background:'none', color:s[3], WebkitTextFillColor:'unset'}}>{s[0]}</h2>
                    <p>{s[1]}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Charts Row */}
            <div className="row g-4 mt-4">
              <div className="col-lg-8">
                <div className="table-wrapper animate-fade-up">
                  <div className="table-header">
                    <h3>📈 Orders Growth</h3>
                    <p style={{color:'var(--text-muted)',fontSize:'14px'}}>Your monthly order trends</p>
                  </div>
                  <div style={{height: '220px', display: 'flex', alignItems: 'flex-end', gap: '15px', padding: '20px 0', borderBottom: '1px solid var(--border-glass)'}}>
                    {[40, 60, 30, 80, 50, 90, 70, 100, 80, 60, 90, 120].map((h, i) => (
                      <div key={i} style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px'}}>
                        <div style={{width: '100%', height: `${h}px`, background: 'var(--gradient-neon)', borderRadius: '6px 6px 0 0', opacity: 0.8}}></div>
                        <span style={{fontSize: '11px', color: 'var(--text-muted)'}}>M{i+1}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="col-lg-4">
                <div className="table-wrapper animate-fade-up" style={{animationDelay:'0.2s'}}>
                  <div className="table-header">
                    <h3>📊 By Category</h3>
                    <p style={{color:'var(--text-muted)',fontSize:'14px'}}>Purchase distribution</p>
                  </div>
                  <div style={{display: 'flex', justifyContent: 'center', margin: '20px 0'}}>
                    <div style={{
                      width: '150px', height: '150px', borderRadius: '50%',
                      background: 'conic-gradient(#3b82f6 0% 40%, #8b5cf6 40% 70%, #10b981 70% 90%, #f59e0b 90% 100%)',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
                    }}></div>
                  </div>
                  <div className="d-flex flex-wrap gap-2 justify-content-center mt-3">
                    {[['Dashboards','#3b82f6'], ['UI Kits','#8b5cf6'], ['Code','#10b981'], ['Templates','#f59e0b']].map((item, i) => (
                      <span key={i} style={{fontSize:'12px',fontWeight:600,display:'flex',alignItems:'center',gap:'6px',color:'white'}}>
                        <span style={{width:'10px',height:'10px',borderRadius:'50%',background:item[1],display:'inline-block'}}></span>
                        {item[0]}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Spending Chart (CSS Horizontal Bars) */}
            <div className="table-wrapper mt-4 animate-fade-up">
              <div className="table-header">
                <h3>💰 Recent Spending (₹)</h3>
                <p style={{color:'var(--text-muted)',fontSize:'14px'}}>Track how much you've spent</p>
              </div>
              <div style={{display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px'}}>
                {[['UI Design Kit', '75%'], ['React Admin', '50%'], ['Mobile App', '90%']].map((item, i) => (
                  <div key={i}>
                    <div className="d-flex justify-content-between mb-1" style={{fontSize: '13px', fontWeight: 600, color: 'white'}}>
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
          </>
        );
      
      case 'orders':
        return (
          <div className="animate-fade-up">
            <div className="dashboard-header">
              <div><h1>My Orders</h1><p>View and track your recent purchases</p></div>
              <Link to="/products" className="btn btn-primary">Browse More</Link>
            </div>
            <div className="table-wrapper mt-4">
              <table className="table align-middle">
                <thead><tr><th>Order ID</th><th>Product</th><th>Date</th><th>Status</th><th>Price</th></tr></thead>
                <tbody>
                  <tr><td>#ORD-8924</td><td><strong>React Dashboard Admin</strong></td><td>14 May 2026</td><td><span className="status success">Completed</span></td><td>₹999</td></tr>
                  <tr><td>#ORD-8923</td><td><strong>Ecommerce UI Kit</strong></td><td>12 May 2026</td><td><span className="status success">Completed</span></td><td>₹799</td></tr>
                  <tr><td>#ORD-8921</td><td><strong>Portfolio Source Code</strong></td><td>10 May 2026</td><td><span className="status success">Completed</span></td><td>₹499</td></tr>
                  <tr><td>#ORD-8910</td><td><strong>SaaS Landing Page</strong></td><td>01 May 2026</td><td><span className="status success">Completed</span></td><td>₹1299</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'downloads':
        return (
          <div className="animate-fade-up">
            <div className="dashboard-header">
              <div><h1>Downloads</h1><p>Access your purchased digital assets</p></div>
            </div>
            <div className="row g-4 mt-2">
              {[
                {name: 'React Admin Template v2.1.zip', size: '4.2 MB', date: '14 May 2026'},
                {name: 'Ecommerce UI Kit (Figma).fig', size: '12.8 MB', date: '12 May 2026'},
                {name: 'Portfolio Template.zip', size: '2.1 MB', date: '10 May 2026'}
              ].map((item, i) => (
                <div className="col-md-6" key={i}>
                  <div className="dashboard-card d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-3">
                      <div style={{width:'50px',height:'50px',background:'rgba(59,130,246,0.1)',borderRadius:'12px',display:'grid',placeItems:'center',color:'#3b82f6',fontSize:'24px'}}>
                        📥
                      </div>
                      <div>
                        <h4 style={{fontSize:'16px',margin:0,color:'white',fontWeight:700}}>{item.name}</h4>
                        <span style={{fontSize:'12px',color:'var(--text-muted)'}}>{item.size} • Purchased {item.date}</span>
                      </div>
                    </div>
                    <button className="btn btn-primary" style={{padding:'8px 16px',fontSize:'14px'}}>Download</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="animate-fade-up">
            <div className="dashboard-header">
              <div><h1>Account Settings</h1><p>Update your profile and preferences</p></div>
            </div>
            <div className="table-wrapper mt-4" style={{maxWidth:'600px'}}>
              <form onSubmit={(e) => { e.preventDefault(); alert('Profile updated successfully!'); }}>
                <div className="mb-4">
                  <label style={{color:'white',marginBottom:'8px',display:'block',fontWeight:600}}>Full Name</label>
                  <input type="text" className="form-control" style={{background:'rgba(0,0,0,0.3)',border:'1px solid var(--border-glass)',color:'white',padding:'12px 16px',borderRadius:'8px',width:'100%'}} defaultValue="Vubba User" />
                </div>
                <div className="mb-4">
                  <label style={{color:'white',marginBottom:'8px',display:'block',fontWeight:600}}>Email Address</label>
                  <input type="email" className="form-control" style={{background:'rgba(0,0,0,0.3)',border:'1px solid var(--border-glass)',color:'white',padding:'12px 16px',borderRadius:'8px',width:'100%'}} defaultValue="vubba@example.com" />
                </div>
                <div className="mb-4">
                  <label style={{color:'white',marginBottom:'8px',display:'block',fontWeight:600}}>New Password</label>
                  <input type="password" className="form-control" style={{background:'rgba(0,0,0,0.3)',border:'1px solid var(--border-glass)',color:'white',padding:'12px 16px',borderRadius:'8px',width:'100%'}} placeholder="Leave blank to keep current" />
                </div>
                <button type="submit" className="btn btn-glow w-100">Save Changes</button>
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
            <div className="dashboard-sidebar">
              <h2 className="dashboard-logo">⚡ Pixer</h2>
              <div className="sidebar-user">
                <div className="sidebar-avatar">V</div>
                <div><h6>Vubba</h6><span>Premium User</span></div>
              </div>
              <ul className="dashboard-menu">
                <li className={activeTab === 'dashboard' ? 'active' : ''} onClick={() => setActiveTab('dashboard')}>📊 Dashboard</li>
                <li className={activeTab === 'orders' ? 'active' : ''} onClick={() => setActiveTab('orders')}>🛒 My Orders</li>
                <li className={activeTab === 'downloads' ? 'active' : ''} onClick={() => setActiveTab('downloads')}>📥 Downloads</li>
                <li className={activeTab === 'settings' ? 'active' : ''} onClick={() => setActiveTab('settings')}>⚙️ Settings</li>
                <li onClick={() => window.location.href = '/'}>🚪 Logout</li>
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

export default UserDashboard;