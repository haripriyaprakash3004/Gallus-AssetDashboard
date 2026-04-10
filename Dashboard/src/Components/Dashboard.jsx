// import React, { useState, useEffect, useMemo } from 'react';
// import { Routes, Route, NavLink, useLocation } from 'react-router-dom';
// import StatCard from './StatCard.jsx';
// import InventoryTable from './InventoryTable.jsx';
// import RequestTable from './RequestTable.jsx';
// import Maintenance from './Maintenance.jsx'; 
// import '../App.css'; 

// const Dashboard = () => {
//   const [searchValue, setSearchValue] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [allInventory, setAllInventory] = useState([]);
//   const [allRequests, setAllRequests] = useState([]);
//   const location = useLocation(); 

//   useEffect(() => {
//     const loadData = async () => {
//       const cachedInv = sessionStorage.getItem('asset_inventory_cache');
//       const cachedReq = sessionStorage.getItem('asset_requests_cache');
      
//       if (cachedInv && cachedReq) {
//         setAllInventory(JSON.parse(cachedInv));
//         setAllRequests(JSON.parse(cachedReq));
//         setLoading(false); 
//       }

//       // SDK V2 Auto-Initializes! We can skip the init() step and fetch immediately.
//       await fetchAllData();
//       setLoading(false);
//     };
//     loadData();
//   }, []);

//   // --- PAGINATION HELPER (Bypasses 1000 Record Limit for V2) ---
//   const fetchPaginatedData = async (appName, reportName) => {
//     let allRecords = [];
//     let currentCursor = null;
//     let hasMore = true;

//     while (hasMore) {
//       const config = {
//         app_name: appName,
//         report_name: reportName,
//         max_records: 1000
//       };

//       if (currentCursor) {
//         config.record_cursor = currentCursor;
//       }

//       try {
//         const resp = await window.ZOHO.CREATOR.DATA.getRecords(config);
        
//         if (resp.code === 3000 && resp.data) {
//           allRecords = [...allRecords, ...resp.data];
          
          
//           const nextCursor = resp.record_cursor || resp.cursor;
//           if (nextCursor) {
//             currentCursor = nextCursor;
//           } else {
//             hasMore = false; 
//           }
//         } else {
//           hasMore = false; 
//         }
//       } catch (error) {
//         console.error(`Pagination error on ${reportName}:`, error);
//         hasMore = false;
//       }
//     }
//     return allRecords;
//   };

//   const fetchAllData = async () => {
//     try {
//       if (!window.ZOHO) return;

//       const appName = "gallus-redefining-electric-motorcycles";

//       // Fetch all records for all three tables at the same time
//       const [invData, masterData, reqData] = await Promise.all([
//         fetchPaginatedData(appName, "Asset_Inventory_API_Backend"),
//         fetchPaginatedData(appName, "Asset_Master_API_Backend"),
//         fetchPaginatedData(appName, "Assets_Request_API_Backend")
//       ]);

//       if (invData.length > 0 && masterData.length > 0) {
//         const combined = invData.map(inv => {
//           const master = masterData.find(m => m.ID === inv.Asset_Master_ID?.ID);
//           return { ...inv, Model_number: master ? master.Model_number : "N/A" };
//         });
//         setAllInventory(combined);
//         sessionStorage.setItem('asset_inventory_cache', JSON.stringify(combined));
//       }

//       if (reqData.length > 0) {
//         setAllRequests(reqData);
//         sessionStorage.setItem('asset_requests_cache', JSON.stringify(reqData));
//       }
//     } catch (err) { console.error("Data Load Error:", err); }
//   };

//   const getVal = (v) => (typeof v === 'object' ? v?.zc_display_value : v)?.toString().toLowerCase() || "";

//   const filteredInventory = useMemo(() => {
//     const term = searchValue.toLowerCase().trim();
//     if (!term) return allInventory;
//     return allInventory.filter(row => Object.values(row).some(val => getVal(val).includes(term)));
//   }, [searchValue, allInventory]);

//   const dynamicStats = useMemo(() => {
//     let total = 0, available = 0, reserved = 0, issued = 0;
//     filteredInventory.forEach(r => {
//       const status = getVal(r.Status1);
//       total++;
//       if (status.includes("available") || status.includes("active")) available++;
//       else if (status.includes("reserved")) reserved++;
//       else if (status.includes("issued")) issued++;
//     });
//     return { total, available, reserved, issued };
//   }, [filteredInventory]);

//   const handleCreateAsset = () => {
//     const form_name = "Asset_Master1";
//     const urlHash = `#Form:${form_name}`;
//     if (window.ZOHO && window.ZOHO.CREATOR) {
//       window.ZOHO.CREATOR.UTIL.navigateParentURL({ action: "open", url: urlHash, window: "new" });
//     } else {
//       window.open(`https://creatorapp.zoho.in/raptee.hv/gallus-redefining-electric-motorcycles/${urlHash}`, "_blank");
//     }
//   };

//   const tabStyle = (isActive) => ({
//     padding: '12px 0',
//     marginRight: '32px',
//     textDecoration: 'none',
//     fontSize: '15px',
//     fontWeight: isActive ? '600' : '500',
//     color: isActive ? '#ea580c' : '#64748b',
//     borderBottom: isActive ? '2px solid #ea580c' : '2px solid transparent',
//     display: 'flex',
//     alignItems: 'center',
//     gap: '8px'
//   });

//   return (
//     <div style={{ background: '#f8fafc', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      
//       {/* Top Header: Logo + Title + Search */}
//       <header style={{ background: '#fff', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #e2e8f0' }}>
//         <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          
//           <div style={{ width: '40px', height: '40px', background: '#000', borderRadius: '4px', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
//             <img 
//               src="https://raptee-media-development.zohostratus.in/1/gallus/skull/White%20Skull.png" 
//               alt="Raptee logo" 
//               style={{ width: '80%', height: '80%', objectFit: 'contain' }} 
//             />
//           </div>

//           <h1 style={{ fontSize: '24px', fontWeight: '800', color: '#0d9488', margin: 0 }}>Asset Inventory Hub</h1>
//         </div>
        
//         <div style={{ width: '350px' }}>
//           <input 
//             type="text" 
//             placeholder="Search assets to view details..." 
//             value={searchValue}
//             onChange={(e) => setSearchValue(e.target.value)}
//             style={{ width: '85%', padding: '10px 16px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px', background: '#f8fafc' }}
//           />
//         </div>
//       </header>

//       <div style={{ padding: '32px', maxWidth: '1400px', margin: '0 auto' }}>
        
//         {/* Stats Row */}
//         <section style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '24px' }}>
//           <StatCard label="Total Quantity" value={dynamicStats.total} type="total" />
//           <StatCard label="Available" value={dynamicStats.available} type="available" />
//           <StatCard label="Reserved" value={dynamicStats.reserved} type="reserved" />
//           <StatCard label="Issued" value={dynamicStats.issued} type="issued" />
//         </section>

//         {/* Action Button Row */}
//         <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '24px' }}>
//           <button onClick={handleCreateAsset} style={{ background: '#2563eb', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
//             <span>+</span> Create New Asset
//           </button>
//         </div>

//         {/* Tab Navigation */}
//         <div style={{ display: 'flex', borderBottom: '1px solid #e2e8f0', marginBottom: '24px' }}>
//           <NavLink to="/" style={tabStyle(location.pathname === '/')}>
//             Inventory <span style={{ color: '#94a3b8' }}>{dynamicStats.total}</span>
//           </NavLink>
//           <NavLink to="/requested" style={tabStyle(location.pathname === '/requested')}>
//             Requested Assets 
//             {allRequests.length > 0 && (
//               <span style={{ background: '#ef4444', color: '#fff', borderRadius: '50%', padding: '2px 6px', fontSize: '12px', fontWeight: 'bold' }}>
//                 {allRequests.length}
//               </span>
//             )}
//           </NavLink>
//           <NavLink to="/maintenance" style={tabStyle(location.pathname === '/maintenance')}>
//             Maintenance
//           </NavLink>
//         </div>

//         {/* Main Content Areas */}
//         <main>
//            <Routes>
//              <Route path="/" element={<InventoryTable data={filteredInventory} loading={loading} />} />
//              <Route path="/requested" element={<RequestTable data={allRequests} />} />
//              <Route path="/maintenance" element={<Maintenance />} />
//            </Routes>
//         </main>

//       </div>
//     </div>
//   );
// };

// export default Dashboard;


import React, { useState, useEffect, useMemo } from 'react';
import { Routes, Route, NavLink, useLocation } from 'react-router-dom';
import StatCard from './StatCard.jsx';
import InventoryTable from './InventoryTable.jsx';
import RequestTable from './RequestTable.jsx';
import Maintenance from './Maintenance.jsx'; 
import '../App.css'; 

const Dashboard = () => {
  const [searchValue, setSearchValue] = useState("");
  const [loading, setLoading] = useState(true);
  const [allInventory, setAllInventory] = useState([]);
  const [allRequests, setAllRequests] = useState([]);
  const location = useLocation(); 

  useEffect(() => {
    const loadData = async () => {
      const cachedInv = sessionStorage.getItem('asset_inventory_cache');
      const cachedReq = sessionStorage.getItem('asset_requests_cache');
      
      if (cachedInv && cachedReq) {
        setAllInventory(JSON.parse(cachedInv));
        setAllRequests(JSON.parse(cachedReq));
      }

      await fetchAllData();
      setLoading(false);
    };
    loadData();
  }, []);

  // --- PAGINATION HELPER ---
  const fetchPaginatedData = async (appName, reportName) => {
    let allRecords = [];
    let currentCursor = null;
    let hasMore = true;

    while (hasMore) {
      const config = {
        app_name: appName,
        report_name: reportName,
        max_records: 1000
      };

      if (currentCursor) {
        config.record_cursor = currentCursor;
      }

      try {
        const resp = await window.ZOHO.CREATOR.DATA.getRecords(config);
        
        if (resp.code === 3000 && resp.data) {
          allRecords = [...allRecords, ...resp.data];
          
          const nextCursor = resp.record_cursor || resp.cursor;
          if (nextCursor) {
            currentCursor = nextCursor;
          } else {
            hasMore = false; 
          }
        } else {
          hasMore = false; 
        }
      } catch (error) {
        console.error(`Pagination error on ${reportName}:`, error);
        hasMore = false;
      }
    }
    return allRecords;
  };

 const fetchAllData = async () => {
    try {
      if (!window.ZOHO || !window.ZOHO.CREATOR) {
        console.warn("Zoho SDK not detected - App will not fetch data.");
        return;
      }

      const appName = "gallus-redefining-electric-motorcycles";

      const [invData, masterData, reqData] = await Promise.all([
        fetchPaginatedData(appName, "Asset_Inventory_API_Backend"),
        fetchPaginatedData(appName, "Asset_Master_API_Backend"),
        fetchPaginatedData(appName, "Assets_Request_API_Backend")
      ]);

      console.log("Fetched Inventory Count:", invData.length);
      console.log("Fetched Master Count:", masterData.length);
      console.log("Fetched Requests Count:", reqData.length);

      // --- THE FIX IS HERE ---
      // We set the inventory data NO MATTER WHAT. 
      // We only try to merge master data if it exists.
      if (invData.length > 0) {
        const combined = invData.map(inv => {
          let modelNum = "N/A";
          
          // Only attempt to find master data if masterData actually loaded successfully
          if (masterData && masterData.length > 0 && inv.Asset_Master_ID && inv.Asset_Master_ID.ID) {
              const master = masterData.find(m => m.ID === inv.Asset_Master_ID.ID);
              if (master) {
                  modelNum = master.Model_number;
              }
          }
          return { ...inv, Model_number: modelNum };
        });
        
        console.log("Combined Data Ready:", combined.length);
        setAllInventory(combined);
        sessionStorage.setItem('asset_inventory_cache', JSON.stringify(combined));
      } else {
        console.warn("No inventory data found in Zoho.");
        setAllInventory([]);
      }

      if (reqData && reqData.length > 0) {
        setAllRequests(reqData);
        sessionStorage.setItem('asset_requests_cache', JSON.stringify(reqData));
      } else {
        setAllRequests([]);
      }
    } catch (err) { 
      console.error("Data Load Error:", err); 
    }
  };

  const getVal = (v) => (typeof v === 'object' ? v?.zc_display_value : v)?.toString().toLowerCase() || "";

  const filteredInventory = useMemo(() => {
    const term = searchValue.toLowerCase().trim();
    if (!term) return allInventory;
    return allInventory.filter(row => Object.values(row).some(val => getVal(val).includes(term)));
  }, [searchValue, allInventory]);

  const dynamicStats = useMemo(() => {
    let total = 0, available = 0, reserved = 0, issued = 0;
    filteredInventory.forEach(r => {
      const status = getVal(r.Status1);
      total++;
      if (status.includes("available") || status.includes("active")) available++;
      else if (status.includes("reserved")) reserved++;
      else if (status.includes("issued")) issued++;
    });
    return { total, available, reserved, issued };
  }, [filteredInventory]);

  const handleCreateAsset = () => {
    const form_name = "Asset_Master1";
    const urlHash = `#Form:${form_name}`;
    if (window.ZOHO && window.ZOHO.CREATOR) {
      window.ZOHO.CREATOR.UTIL.navigateParentURL({ action: "open", url: urlHash, window: "new" });
    } else {
      window.open(`https://creatorapp.zoho.in/raptee.hv/gallus-redefining-electric-motorcycles/${urlHash}`, "_blank");
    }
  };

  const tabStyle = (isActive) => ({
    padding: '12px 0',
    marginRight: '32px',
    textDecoration: 'none',
    fontSize: '15px',
    fontWeight: isActive ? '600' : '500',
    color: isActive ? '#ea580c' : '#64748b',
    borderBottom: isActive ? '2px solid #ea580c' : '2px solid transparent',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  });

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      
      {/* Top Header: Logo + Title + Search */}
      <header style={{ background: '#fff', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          
          <div style={{ width: '40px', height: '40px', background: '#000', borderRadius: '4px', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
            <img 
              src="https://raptee-media-development.zohostratus.in/1/gallus/skull/White%20Skull.png" 
              alt="Raptee logo" 
              style={{ width: '80%', height: '80%', objectFit: 'contain' }} 
            />
          </div>

          <h1 style={{ fontSize: '24px', fontWeight: '800', color: '#0d9488', margin: 0 }}>Asset Inventory Hub</h1>
        </div>
        
        <div style={{ width: '350px' }}>
          <input 
            type="text" 
            placeholder="Search assets to view details..." 
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            style={{ width: '85%', padding: '10px 16px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px', background: '#f8fafc' }}
          />
        </div>
      </header>

      <div style={{ padding: '32px', maxWidth: '1400px', margin: '0 auto' }}>
        
        {/* Stats Row */}
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '24px' }}>
          <StatCard label="Total Quantity" value={dynamicStats.total} type="total" />
          <StatCard label="Available" value={dynamicStats.available} type="available" />
          <StatCard label="Reserved" value={dynamicStats.reserved} type="reserved" />
          <StatCard label="Issued" value={dynamicStats.issued} type="issued" />
        </section>

        {/* Action Button Row */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '24px' }}>
          <button onClick={handleCreateAsset} style={{ background: '#2563eb', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>+</span> Create New Asset
          </button>
        </div>

        {/* Tab Navigation */}
        <div style={{ display: 'flex', borderBottom: '1px solid #e2e8f0', marginBottom: '24px' }}>
          <NavLink to="/" style={tabStyle(location.pathname === '/')}>
            Inventory <span style={{ color: '#94a3b8' }}>{dynamicStats.total}</span>
          </NavLink>
          <NavLink to="/requested" style={tabStyle(location.pathname === '/requested')}>
            Requested Assets 
            {allRequests.length > 0 && (
              <span style={{ background: '#ef4444', color: '#fff', borderRadius: '50%', padding: '2px 6px', fontSize: '12px', fontWeight: 'bold' }}>
                {allRequests.length}
              </span>
            )}
          </NavLink>
          <NavLink to="/maintenance" style={tabStyle(location.pathname === '/maintenance')}>
            Maintenance
          </NavLink>
        </div>

        {/* Main Content Areas */}
       <main>
           <Routes>
             <Route path="/" element={<InventoryTable records={filteredInventory} loading={loading} />} />
             <Route path="/requested" element={<RequestTable records={allRequests} />} />
             <Route path="/maintenance" element={<Maintenance />} />
           </Routes>
        </main>

      </div>
    </div>
  );
};

export default Dashboard;