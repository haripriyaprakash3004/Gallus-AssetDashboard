import React, { useState, useEffect } from 'react';

// --- EXPANDABLE TEXT COMPONENT ---
const ExpandableText = ({ text }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const style = {
    maxWidth: '200px',
    minWidth: '150px',
    whiteSpace: isExpanded ? 'normal' : 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    cursor: 'pointer',
    userSelect: 'none',
    color: 'inherit' 
  };
  return (
    <div style={style} onClick={() => setIsExpanded(!isExpanded)} title={isExpanded ? "Click to collapse" : "Click to view full text"}>
      {text}
    </div>
  );
};

const RequestTable = ({ records }) => {
  const [baseURL, setBaseURL] = useState("https://gallus.raptee.com/raptee.hv/gallus-redefining-electric-motorcycles");

  useEffect(() => {
    try {
      const referrer = document.referrer || window.location.href;
      if (referrer.includes("creatorapp.zoho.in") && !referrer.includes("raptee.com")) {
         setBaseURL("https://creatorapp.zoho.in/raptee.hv/gallus-redefining-electric-motorcycles");
      }
    } catch (e) {
      console.error("URL Detect Failed", e);
    }
  }, []);

  const generateIssueLink = (record) => {
    const form_name = "Issue_Assets"; 
    
    const getLookupID = (val) => {
      if (!val) return "";
      return (typeof val === 'object' && val.ID) ? val.ID : val;
    };

    const r_id = record.ID;
    const r_group_id = getLookupID(record.Asset_Group);
    const r_class_id = getLookupID(record.Asset_Class);
    const r_type_id  = getLookupID(record.Asset_Type);

    let urlHash = `#Form:${form_name}?Requested_id=${r_id}`;
    if(r_group_id) urlHash += `&Asset_Group=${r_group_id}`;
    if(r_class_id) urlHash += `&Asset_Class=${r_class_id}`;
    if(r_type_id)  urlHash += `&Asset_Type=${r_type_id}`;

    const separator = urlHash.includes("?") ? "&" : "?";
    const uniqueParam = `${separator}ForceNewWindow=${new Date().getTime()}`;

    return `${baseURL}/${urlHash}${uniqueParam}`;
  };

  const handleLinkClick = (e, record) => {
      if (window.ZOHO && window.ZOHO.CREATOR && window.ZOHO.CREATOR.UTIL) {
          e.preventDefault(); 
          const uniqueID = "Win_" + new Date().getTime();
          let urlHashForSDK = generateIssueLink(record).replace(baseURL + "/", "");

          window.ZOHO.CREATOR.UTIL.navigateParentURL({
              action: "open",
              url: urlHashForSDK,
              window: uniqueID
          });
      }
  };

  const renderValue = (val) => {
    if (val === null || val === undefined) return "N/A";
    if (typeof val === 'object' && val.zc_display_value) return val.zc_display_value;
    if (typeof val === 'object') return ""; 
    return val.toString();
  };

  const safeRecords = Array.isArray(records) ? records : [];

  return (
    <div className="table-wrapper">
      <table className="custom-table">
        <thead>
          <tr>
            <th>S.No</th>
            <th>Date</th>
            <th>Asset Type</th>
            <th>Asset Description</th>
            <th>Brand</th>
            <th>Quantity</th>
            <th>Requested By</th>
            <th>Approval Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {safeRecords.length === 0 ? (
            <tr><td colSpan="9" style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>No requests found</td></tr>
          ) : (
            safeRecords.map((r, index) => {
              const approvalText = renderValue(r.Approval_Status) || 'Approved';
              
              // Assign CSS class based on text
              const a = approvalText.toLowerCase();
              let colorClass = 'approval-pending';
              if (a.includes('approved')) colorClass = 'approval-approved';
              else if (a.includes('rejected')) colorClass = 'approval-rejected';

              return (
                <tr key={r.ID || index}>
                  <td>{index + 1}</td>
                  <td>{renderValue(r.Date_field1)}</td>
                  <td className="text-dark">{renderValue(r.Asset_Type)}</td>
                  <td><ExpandableText text={renderValue(r.Asset_Description)} /></td>
                  <td>{renderValue(r.Brand)}</td>
                  <td>{renderValue(r.Quantity)}</td>
                  <td>{renderValue(r.Requested_by)}</td>
                  
                  {/* Using the classes from App.css */}
                  <td>
                    <span className={`status-badge ${colorClass}`}>
                      {approvalText}
                    </span>
                  </td>
                  
                  <td>
                    <a 
                      href={generateIssueLink(r)} 
                      onClick={(e) => handleLinkClick(e, r)}
                      target="_blank" 
                      rel="noopener noreferrer"
                      style={{ textDecoration: 'none' }}
                    >
                      <button className="btn-primary" style={{ padding: '6px 12px' }} tabIndex="-1">
                        Issue Asset
                      </button>
                    </a>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};

export default RequestTable;