// import React, { useState, useEffect } from 'react';

// // --- 1. SVG ICONS (Kept exactly as yours) ---
// const CementIcon = ({ type }) => {
//   const cementColor = "#64748b"; 
//   const style = { width: '20px', height: '20px', stroke: cementColor, strokeWidth: 2, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round', transition: 'stroke 0.2s' };

//   const icons = {
//     user: ( <svg viewBox="0 0 24 24" style={style} className="action-icon"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg> ),
//     return: ( <svg viewBox="0 0 24 24" style={style} className="action-icon"><polyline points="9 14 4 9 9 4"></polyline><path d="M20 20v-7a4 4 0 0 0-4-4H4"></path></svg> ),
//     plus_row: ( <svg viewBox="0 0 24 24" style={style} className="action-icon"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg> ),
//     plus_header: ( <svg viewBox="0 0 24 24" style={{ width: '16px', height: '16px', stroke: 'white', strokeWidth: 3, fill: 'none' }}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg> )
//   };
//   return icons[type] || null;
// };

// // --- 2. EXPANDABLE TEXT COMPONENT (API logic intact, styled for new UI) ---
// const ExpandableEditableText = ({ text, recordId, fieldName }) => {
//   const [isExpanded, setIsExpanded] = useState(false);
//   const [isEditing, setIsEditing] = useState(false);
//   const [value, setValue] = useState(text);

//   const handleSave = async () => {
//     setIsEditing(false);
//     if (value === text) return; 

//     if(window.ZOHO) {
//         try {
//           const config = {
//             app_name: "gallus-redefining-electric-motorcycles",
//             report_name: "Asset_Inventory_Report",
//             payload: {
//                 "criteria": "(ID == " + recordId + ")",
//                 "data": { [fieldName]: value }
//             }
//           };
//           await window.ZOHO.CREATOR.DATA.updateRecords(config);
//         } catch (err) {
//           console.error("Update failed", err);
//           setValue(text); 
//         }
//     }
//   };

//   const displayStyle = {
//     maxWidth: '150px',
//     minWidth: '100px',
//     whiteSpace: isExpanded ? 'normal' : 'nowrap', 
//     overflow: 'hidden',
//     textOverflow: 'ellipsis',
//     cursor: 'pointer',
//     border: isEditing ? '1px solid #2563eb' : '1px solid transparent',
//     padding: '4px',
//     borderRadius: '4px',
//     backgroundColor: isEditing ? '#fff' : 'transparent',
//     color: 'inherit' // Inherits from the table cell color
//   };

//   if (isEditing) {
//     return (
//       <input 
//         autoFocus
//         value={value}
//         onChange={(e) => setValue(e.target.value)}
//         onBlur={handleSave}
//         onKeyDown={(e) => e.key === 'Enter' && handleSave()}
//         onClick={(e) => e.stopPropagation()}
//         style={{...displayStyle, width: '100%', cursor: 'text', whiteSpace: 'nowrap'}}
//       />
//     );
//   }

//   return (
//     <div 
//       style={displayStyle} 
//       onClick={(e) => { e.stopPropagation(); setIsExpanded(!isExpanded); }}
//       onDoubleClick={(e) => { e.stopPropagation(); setIsEditing(true); }} 
//       title="Click to Expand | Double Click to Edit"
//     >
//       {value}
//     </div>
//   );
// };

// // --- 3. MAIN INVENTORY TABLE ---
// const InventoryTable = ({ records }) => {
//   const [baseURL, setBaseURL] = useState("https://gallus.raptee.com/raptee.hv/gallus-redefining-electric-motorcycles");

//   useEffect(() => {
//     try {
//       const currentRef = document.referrer || window.location.href; 
//       if (currentRef.includes("creatorapp.zoho.in") && !currentRef.includes("raptee.com")) {
//          setBaseURL("https://creatorapp.zoho.in/raptee.hv/gallus-redefining-electric-motorcycles");
//       }
//     } catch (e) {
//       console.error("URL Detect Failed", e);
//     }
//   }, []);

//   const generateLink = (action, record) => {
//     const add_asset_form = "Asset_Inward_Form"; 
//     const ownership_form_name = "Change_Ownership1"; 
    
//     const getID = (val) => {
//         if (!val) return "";
//         return (typeof val === 'object' && val.ID) ? val.ID : val;
//     };

//     let urlHash = "";

//     if (action === "add_new_header") {
//         urlHash = `#Form:${add_asset_form}`;
//     } 
//     else if (action === "add_more_row") {
//         const masterId = getID(record.Asset_Master_ID); 
//         urlHash = `#Form:${add_asset_form}?Asset_Master_ID=${masterId}`;
//     } 
//     else if (action === "ownership") {
//         urlHash = `#Form:${ownership_form_name}?Assets=${record.ID}`;
//     }

//     const separator = urlHash.includes("?") ? "&" : "?";
//     const uniqueParam = `${separator}ForceNewWindow=${new Date().getTime()}`;

//     return `${baseURL}/${urlHash}${uniqueParam}`;
//   };

//   const handleLinkClick = (e, action, record) => {
//       if (window.ZOHO && window.ZOHO.CREATOR && window.ZOHO.CREATOR.UTIL) {
//           e.preventDefault(); 
//           const uniqueID = "Win_" + new Date().getTime();
//           let urlHashForSDK = generateLink(action, record).replace(baseURL + "/", "");

//           window.ZOHO.CREATOR.UTIL.navigateParentURL({
//               action: "open",
//               url: urlHashForSDK,
//               window: uniqueID
//           });
//       }
//   };

//   const handleReturnAction = async (record) => {
//     if (!window.confirm("Are you sure you want to return this asset to Admin?")) return;

//     if (window.ZOHO) {
//         try {
//           const updateConfig = {
//             app_name: "gallus-redefining-electric-motorcycles",
//             report_name: "Asset_Inventory_Report",
//             payload: {
//               "criteria": "(ID == " + record.ID + ")",
//               "data": { "Status1": "Return Requested", "Reserved_for": "" }
//             }
//           };
//           const resp = await window.ZOHO.CREATOR.DATA.updateRecords(updateConfig);
//           if (resp.code === 3000) {
//             alert("Return initiated!");
//             window.location.reload(); 
//           } else {
//             alert("Error: " + JSON.stringify(resp));
//           }
//         } catch (err) {
//           console.error("Return Failed:", err);
//           alert("Failed to return asset.");
//         }
//     } else {
//         alert("Return simulation.");
//     }
//   };

//   const renderValue = (val) => {
//     if (val === null || val === undefined) return "N/A";
//     if (typeof val === 'object' && val.zc_display_value) return val.zc_display_value;
//     if (typeof val === 'object') return ""; 
//     return val;
//   };

//   if (!records || records.length === 0) return <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>No assets found.</div>;

//   return (
//     <div className="table-wrapper">
//       <table className="custom-table">
//         <thead>
//           <tr>
//             <th>S.No</th>
//             <th>Asset Master ID</th>
//             <th>Asset Type</th>
//             <th>Asset Description</th>
//             <th>Model Number</th>
//             <th>Serial Number</th>
//             <th>Asset Tag ID</th>
//             <th>Current Holder</th>
//             <th>Status</th>
//             <th>
//               <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//                 Action
//               </div>
//             </th>
//           </tr>
//         </thead>
//         <tbody>
//           {records.map((r, index) => {
//             const statusText = renderValue(r.Status1);
//             // Match the colors from your screenshot
//             const statusClass = statusText.toLowerCase().includes('issued') ? 'status-issued' : 'status-active';

//             return (
//               <tr key={r.ID || index}>
//                   <td>{index + 1}</td>
//                   <td>{renderValue(r.Asset_Master_ID)}</td>
//                   <td className="text-dark">{renderValue(r.Asset_Type)}</td>
//                   <td><ExpandableEditableText text={renderValue(r.Description)} recordId={r.ID} fieldName="Description"/></td>
//                   <td><ExpandableEditableText text={renderValue(r.Model_number)} recordId={r.ID} fieldName="Model_number"/></td>
//                   <td><ExpandableEditableText text={renderValue(r.Serial_Number)} recordId={r.ID} fieldName="Serial_Number"/></td>
//                   <td>{renderValue(r.Asset_Tag_ID)}</td>
//                   <td><ExpandableEditableText text={renderValue(r.Current_Holder)} recordId={r.ID} fieldName="Current_Holder"/></td>
//                   <td className={statusClass}>
//                     {statusText}
//                   </td>
//                   <td>
//                     <div style={{ display: 'flex', gap: '4px' }}>
//                       <a 
//                         href={generateLink("add_more_row", r)} 
//                         onClick={(e) => handleLinkClick(e, "add_more_row", r)}
//                         target="_blank" 
//                         rel="noopener noreferrer"
//                       >
//                           <button title="Add More" className="icon-btn" tabIndex="-1">
//                               <CementIcon type="plus_row" />
//                           </button>
//                       </a>

//                       <a 
//                         href={generateLink("ownership", r)} 
//                         onClick={(e) => handleLinkClick(e, "ownership", r)}
//                         target="_blank" 
//                         rel="noopener noreferrer"
//                       >
//                           <button title="Change Owner" className="icon-btn" tabIndex="-1">
//                               <CementIcon type="user" />
//                           </button>
//                       </a>

//                       <button title="Return" className="icon-btn" onClick={() => handleReturnAction(r)}>
//                           <CementIcon type="return" />
//                       </button>
//                     </div>
//                   </td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default InventoryTable;


import React, { useState, useEffect, useMemo } from 'react';

// --- 1. SVG ICONS ---
const CementIcon = ({ type }) => {
  // Darkened the icons slightly for better visibility
  const cementColor = "#475569"; 
  const style = { width: '18px', height: '18px', stroke: cementColor, strokeWidth: 2, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round', transition: 'stroke 0.2s' };

  const icons = {
    user: ( <svg viewBox="0 0 24 24" style={style} className="action-icon"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg> ),
    return: ( <svg viewBox="0 0 24 24" style={style} className="action-icon"><polyline points="9 14 4 9 9 4"></polyline><path d="M20 20v-7a4 4 0 0 0-4-4H4"></path></svg> ),
    plus_row: ( <svg viewBox="0 0 24 24" style={style} className="action-icon"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg> )
  };
  return icons[type] || null;
};

// --- 2. EXPANDABLE TEXT COMPONENT ---
const ExpandableEditableText = ({ text, recordId, fieldName }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(text);

  const handleSave = async () => {
    setIsEditing(false);
    if (value === text) return; 

    if(window.ZOHO) {
        try {
          const config = {
            app_name: "gallus-redefining-electric-motorcycles",
            report_name: "Asset_Inventory_Report",
            payload: {
                "criteria": "(ID == " + recordId + ")",
                "data": { [fieldName]: value }
            }
          };
          await window.ZOHO.CREATOR.DATA.updateRecords(config);
        } catch (err) {
          console.error("Update failed", err);
          setValue(text); 
        }
    }
  };

  const displayStyle = {
    width: '100%', 
    whiteSpace: isExpanded ? 'normal' : 'nowrap', 
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    cursor: 'pointer',
    border: isEditing ? '1px solid #2563eb' : '1px solid transparent',
    padding: '2px',
    borderRadius: '4px',
    backgroundColor: isEditing ? '#fff' : 'transparent',
    color: 'inherit' 
  };

  if (isEditing) {
    return (
      <input 
        autoFocus
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={handleSave}
        onKeyDown={(e) => e.key === 'Enter' && handleSave()}
        onClick={(e) => e.stopPropagation()}
        style={{...displayStyle, cursor: 'text', whiteSpace: 'nowrap'}}
      />
    );
  }

  return (
    <div 
      style={displayStyle} 
      onClick={(e) => { e.stopPropagation(); setIsExpanded(!isExpanded); }}
      onDoubleClick={(e) => { e.stopPropagation(); setIsEditing(true); }} 
      title="Click to Expand | Double Click to Edit"
    >
      {value}
    </div>
  );
};

// --- 3. MAIN INVENTORY TABLE ---
const InventoryTable = ({ records }) => {
  const [baseURL, setBaseURL] = useState("https://gallus.raptee.com/raptee.hv/gallus-redefining-electric-motorcycles");
  
  // --- PAGINATION STATE ---
  const [currentPage, setCurrentPage] = useState(1);
  const RECORDS_PER_PAGE = 70;

  useEffect(() => {
    setCurrentPage(1);
  }, [records]);

  useEffect(() => {
    try {
      const currentRef = document.referrer || window.location.href; 
      if (currentRef.includes("creatorapp.zoho.in") && !currentRef.includes("raptee.com")) {
         setBaseURL("https://creatorapp.zoho.in/raptee.hv/gallus-redefining-electric-motorcycles");
      }
    } catch (e) {
      console.error("URL Detect Failed", e);
    }
  }, []);

  const generateLink = (action, record) => {
    const add_asset_form = "Asset_Inward_Form"; 
    const ownership_form_name = "Change_Ownership1"; 
    
    const getID = (val) => {
        if (!val) return "";
        return (typeof val === 'object' && val.ID) ? val.ID : val;
    };

    let urlHash = "";

    if (action === "add_new_header") {
        urlHash = `#Form:${add_asset_form}`;
    } 
    else if (action === "add_more_row") {
        const masterId = getID(record.Asset_Master_ID); 
        urlHash = `#Form:${add_asset_form}?Asset_Master_ID=${masterId}`;
    } 
    else if (action === "ownership") {
        urlHash = `#Form:${ownership_form_name}?Assets=${record.ID}`;
    }

    const separator = urlHash.includes("?") ? "&" : "?";
    const uniqueParam = `${separator}ForceNewWindow=${new Date().getTime()}`;

    return `${baseURL}/${urlHash}${uniqueParam}`;
  };

  const handleLinkClick = (e, action, record) => {
      if (window.ZOHO && window.ZOHO.CREATOR && window.ZOHO.CREATOR.UTIL) {
          e.preventDefault(); 
          const uniqueID = "Win_" + new Date().getTime();
          let urlHashForSDK = generateLink(action, record).replace(baseURL + "/", "");

          window.ZOHO.CREATOR.UTIL.navigateParentURL({
              action: "open",
              url: urlHashForSDK,
              window: uniqueID
          });
      }
  };

  const handleReturnAction = async (record) => {
    if (!window.confirm("Are you sure you want to return this asset to Admin?")) return;

    if (window.ZOHO) {
        try {
          const updateConfig = {
            app_name: "gallus-redefining-electric-motorcycles",
            report_name: "Asset_Inventory_Report",
            payload: {
              "criteria": "(ID == " + record.ID + ")",
              "data": { "Status1": "Return Requested", "Reserved_for": "" }
            }
          };
          const resp = await window.ZOHO.CREATOR.DATA.updateRecords(updateConfig);
          if (resp.code === 3000) {
            alert("Return initiated!");
            window.location.reload(); 
          } else {
            alert("Error: " + JSON.stringify(resp));
          }
        } catch (err) {
          console.error("Return Failed:", err);
          alert("Failed to return asset.");
        }
    } else {
        alert("Return simulation.");
    }
  };

  const renderValue = (val) => {
    if (val === null || val === undefined) return "N/A";
    if (typeof val === 'object' && val.zc_display_value) return val.zc_display_value;
    if (typeof val === 'object') return ""; 
    return val;
  };

  if (!records || records.length === 0) return <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>No assets found.</div>;

  // --- PAGINATION LOGIC ---
  const totalPages = Math.ceil(records.length / RECORDS_PER_PAGE);
  const indexOfLastRecord = currentPage * RECORDS_PER_PAGE;
  const indexOfFirstRecord = indexOfLastRecord - RECORDS_PER_PAGE;
  const currentRecords = records.slice(indexOfFirstRecord, indexOfLastRecord);

  return (
    <div className="table-wrapper" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      {/* Added color: '#1e293b' here to darken the text globally for the table */}
      <table className="custom-table" style={{ tableLayout: 'fixed', width: '100%', wordWrap: 'break-word', fontSize: '13px', borderBottom: '1px solid #e2e8f0', color: '#1e293b' }}>
        <colgroup>
          <col style={{ width: '4%' }} />   
          <col style={{ width: '11%' }} />  
          <col style={{ width: '10%' }} />  
          <col style={{ width: '14%' }} />  
          <col style={{ width: '12%' }} />  
          <col style={{ width: '14%' }} />  
          <col style={{ width: '10%' }} />  
          <col style={{ width: '10%' }} />  
          <col style={{ width: '7%' }} />   
          <col style={{ width: '8%' }} />   
        </colgroup>

        <thead>
          <tr>
            <th style={{ padding: '12px 8px' }}>S.No</th>
            <th style={{ padding: '12px 8px' }}>Asset Master ID</th>
            <th style={{ padding: '12px 8px' }}>Asset Type</th>
            <th style={{ padding: '12px 8px' }}>Asset Description</th>
            <th style={{ padding: '12px 8px' }}>Model Number</th>
            <th style={{ padding: '12px 8px' }}>Serial Number</th>
            <th style={{ padding: '12px 8px' }}>Asset Tag ID</th>
            <th style={{ padding: '12px 8px' }}>Current Holder</th>
            <th style={{ padding: '12px 8px' }}>Status</th>
            {/* Centered the Action Header */}
            <th style={{ padding: '12px 8px', textAlign: 'center' }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {currentRecords.map((r, index) => {
            const statusText = renderValue(r.Status1);
            
            const s = statusText.toLowerCase();
            let colorClass = 'status-default';
            if (s.includes('active')) colorClass = 'status-active';
            else if (s.includes('issued')) colorClass = 'status-issued';
            else if (s.includes('reserved')) colorClass = 'status-reserved';

            const serialNumber = indexOfFirstRecord + index + 1;

            return (
              <tr key={r.ID || index}>
                  <td style={{ padding: '12px 8px' }}>{serialNumber}</td>
                  <td style={{ padding: '12px 8px' }}><div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{renderValue(r.Asset_Master_ID)}</div></td>
                  <td style={{ padding: '12px 8px', fontWeight: '500' }}><div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{renderValue(r.Asset_Type)}</div></td>
                  <td style={{ padding: '12px 8px' }}><ExpandableEditableText text={renderValue(r.Description)} recordId={r.ID} fieldName="Description"/></td>
                  <td style={{ padding: '12px 8px' }}><ExpandableEditableText text={renderValue(r.Model_number)} recordId={r.ID} fieldName="Model_number"/></td>
                  <td style={{ padding: '12px 8px' }}><ExpandableEditableText text={renderValue(r.Serial_Number)} recordId={r.ID} fieldName="Serial_Number"/></td>
                  <td style={{ padding: '12px 8px' }}><div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{renderValue(r.Asset_Tag_ID)}</div></td>
                  <td style={{ padding: '12px 8px' }}><ExpandableEditableText text={renderValue(r.Current_Holder)} recordId={r.ID} fieldName="Current_Holder"/></td>
                  
                  <td style={{ padding: '12px 8px' }}>
                    <span className={`status-badge ${colorClass}`}>
                      {statusText}
                    </span>
                  </td>
                  
                  <td style={{ padding: '12px 8px' }}>
                    {/* Increased gap to 12px and added justifyContent: 'center' */}
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center', justifyContent: 'center' }}>
                      <a href={generateLink("add_more_row", r)} onClick={(e) => handleLinkClick(e, "add_more_row", r)} target="_blank" rel="noopener noreferrer">
                          <button title="Add More" className="icon-btn" tabIndex="-1" style={{ padding: '2px' }}>
                              <CementIcon type="plus_row" />
                          </button>
                      </a>
                      <a href={generateLink("ownership", r)} onClick={(e) => handleLinkClick(e, "ownership", r)} target="_blank" rel="noopener noreferrer">
                          <button title="Change Owner" className="icon-btn" tabIndex="-1" style={{ padding: '2px' }}>
                              <CementIcon type="user" />
                          </button>
                      </a>
                      <button title="Return" className="icon-btn" onClick={() => handleReturnAction(r)} style={{ padding: '2px' }}>
                          <CementIcon type="return" />
                      </button>
                    </div>
                  </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* --- PAGINATION CONTROLS --- */}
      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', backgroundColor: '#fff' }}>
          <span style={{ fontSize: '13px', color: '#64748b' }}>
            Showing {indexOfFirstRecord + 1} to {Math.min(indexOfLastRecord, records.length)} of {records.length} entries
          </span>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: currentPage === 1 ? '#f8fafc' : '#fff', color: currentPage === 1 ? '#94a3b8' : '#334155', cursor: currentPage === 1 ? 'not-allowed' : 'pointer', fontSize: '13px', fontWeight: '500' }}
            >
              Previous
            </button>
            <span style={{ fontSize: '13px', fontWeight: '500', color: '#334155', padding: '0 8px' }}>
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: currentPage === totalPages ? '#f8fafc' : '#fff', color: currentPage === totalPages ? '#94a3b8' : '#334155', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer', fontSize: '13px', fontWeight: '500' }}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryTable;