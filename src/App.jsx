// import React, { useState, useMemo, useRef } from "react";
// import { Plus, Trash2, Printer, Download } from "lucide-react";
// import html2pdf from "html2pdf.js";

// // Root-relative path. Any file placed in /public is served from the site
// // root once the app is built and deployed — on Vite, CRA, Netlify, Vercel,
// // etc. "../public/logo-icon.png" only resolves while running from certain
// // dev setups; after a real build there is no /public folder in the output,
// // so that path 404s and the <img> silently shows nothing. Using "/logo-icon.png"
// // works both in dev and once hosted. Also double check the exact filename —
// // most hosts are case-sensitive (logo-icon.png ≠ Logo-Icon.PNG).
// const LOGO_ICON = "/logo-icon.png";

// const COMPANY = {
//   name: "SRI Security System",
//   tagline: "Complete Security Solutions",
//   owner: "RR Pandian",
//   phone: "+91 96267 40286",
//   email: "pandianrr0@gmail.com",
//   address: "106/12, Thiruvathur Road, Melur, Madurai - 625 016",
// };

// const todayStr = () => {
//   const d = new Date();
//   return d.toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "2-digit" });
// };

// const quoteNo = () => {
//   const d = new Date();
//   return `SSS-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(
//     d.getDate()
//   ).padStart(2, "0")}-${String(Math.floor(Math.random() * 900) + 100)}`;
// };

// const digitsOnly = (v) => (v || "").replace(/\D/g, "");

// let idCounter = 1;
// const newRow = () => ({
//   id: idCounter++,
//   desc: "",
//   qty: 1,
//   price: 0,
// });

// // Simple WhatsApp glyph (speech-bubble + handset), drawn as a plain path
// // rather than importing a brand icon package.
// const WhatsAppIcon = ({ size = 16 }) => (
//   <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
//     <path d="M16.04 3C9.4 3 4 8.4 4 15.04c0 2.24.62 4.34 1.68 6.14L4 29l8.02-1.64a12.02 12.02 0 0 0 4.02.7c6.64 0 12.04-5.4 12.04-12.04S22.68 3 16.04 3zm0 21.9c-1.36 0-2.68-.36-3.84-1.04l-.28-.16-4.76.98.98-4.64-.18-.3a9.9 9.9 0 0 1-1.5-5.2c0-5.46 4.44-9.9 9.9-9.9 5.46 0 9.9 4.44 9.9 9.9 0 5.46-4.44 9.9-9.9 9.9zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.34.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.34.45-.5.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.6-.92-2.2-.24-.57-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
//   </svg>
// );

// export default function App() {
//   const [quoteNumber, setQuoteNumber] = useState(quoteNo());
//   const [date, setDate] = useState(todayStr());
//   const [validTill, setValidTill] = useState("1 day");
//   const [customer, setCustomer] = useState({ name: "", phone: "", address: "" });
//   const [rows, setRows] = useState([
//     { id: idCounter++, desc: "CCTV Camera Supply & Installation", qty: 4, price: 3500 },
//     { id: idCounter++, desc: "DVR / NVR Unit", qty: 1, price: 6000 },
//     { id: idCounter++, desc: "Cabling & Networking", qty: 1, price: 2500 },
//   ]);
//   const [discountPct, setDiscountPct] = useState(0);
//   const [taxPct, setTaxPct] = useState(18);
//   const [notes, setNotes] = useState(
//     "Prices are inclusive of standard installation. Warranty as per manufacturer terms. Payment: 50% advance, balance on completion."
//   );
//   const [sharing, setSharing] = useState(false);
//   const [errors, setErrors] = useState({});
//   const quotationRef = useRef(null); // editable on-screen sheet
//   const printRef = useRef(null); // clean static sheet, used for Print/PDF/Share only

//   const updateRow = (id, field, value) => {
//     setRows((rs) => rs.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
//   };
//   const addRow = () => setRows((rs) => [...rs, newRow()]);
//   const removeRow = (id) => setRows((rs) => (rs.length > 1 ? rs.filter((r) => r.id !== id) : rs));

//   const subtotal = useMemo(
//     () => rows.reduce((sum, r) => sum + (Number(r.qty) || 0) * (Number(r.price) || 0), 0),
//     [rows]
//   );
//   const discountAmt = (subtotal * (Number(discountPct) || 0)) / 100;
//   const taxable = subtotal - discountAmt;
//   const taxAmt = (taxable * (Number(taxPct) || 0)) / 100;
//   const total = taxable + taxAmt;

//   const inr = (n) =>
//     "₹" + (Number(n) || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 });

//   // Customer name is mandatory, phone must be exactly 10 digits. Runs
//   // before Print / Save PDF / Share so a quotation never goes out with
//   // a missing name or a malformed phone number.
//   const validate = () => {
//     const errs = {};
//     if (!customer.name.trim()) errs.name = "Customer name is required";
//     const phoneDigits = digitsOnly(customer.phone);
//     if (!phoneDigits) errs.phone = "Phone number is required";
//     else if (phoneDigits.length !== 10) errs.phone = "Enter a valid 10-digit phone number";
//     setErrors(errs);
//     return Object.keys(errs).length === 0;
//   };

//   const pdfFilename = `Quotation-${quoteNumber || "quotation"}.pdf`;

//   const getPdfOptions = () => ({
//     margin: 0,
//     filename: pdfFilename,
//     image: { type: "jpeg", quality: 0.98 },
//     html2canvas: {
//       scale: 2,
//       useCORS: true,
//       windowWidth: printRef.current.scrollWidth,
//       scrollY: 0,
//     },
//     jsPDF: {
//       unit: "mm",
//       format: "a4",
//       orientation: "portrait",
//     },
//     pagebreak: { mode: ["avoid-all", "css", "legacy"] },
//   });

//   const handlePrint = () => {
//     if (!validate()) return;
//     window.print();
//   };

//   const handleSavePdf = () => {
//     if (!validate()) return;
//     html2pdf().set(getPdfOptions()).from(printRef.current).save();
//   };

//   // Shares the generated PDF straight into WhatsApp. Browsers only let a
//   // site hand a *file* to another app through the native Web Share API
//   // (navigator.share with a `files` array) — this is what actually opens
//   // WhatsApp's own share sheet with the PDF pre-attached, and only works
//   // on https + mobile browsers that support file sharing (most modern
//   // Android/iOS browsers). Where that API isn't available (e.g. desktop
//   // Chrome), there is no URL scheme that can attach a file into WhatsApp
//   // for you, so we fall back to downloading the PDF and opening
//   // WhatsApp with a prompt to attach it manually.
//   const handleShareWhatsApp = async () => {
//     if (sharing) return;
//     if (!validate()) return;
//     setSharing(true);
//     try {
//       const pdfBlob = await html2pdf()
//         .set(getPdfOptions())
//         .from(printRef.current)
//         .outputPdf("blob");

//       const file = new File([pdfBlob], pdfFilename, { type: "application/pdf" });

//       if (navigator.canShare && navigator.canShare({ files: [file] })) {
//         await navigator.share({
//           files: [file],
//           title: `Quotation ${quoteNumber}`,
//           text: `Quotation from ${COMPANY.name}`,
//         });
//       } else {
//         const url = URL.createObjectURL(pdfBlob);
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = pdfFilename;
//         document.body.appendChild(a);
//         a.click();
//         a.remove();
//         URL.revokeObjectURL(url);

//         window.open(
//           `https://wa.me/?text=${encodeURIComponent(
//             `Quotation ${quoteNumber} from ${COMPANY.name} — I've downloaded the PDF, attach it here.`
//           )}`,
//           "_blank"
//         );
//       }
//     } catch (err) {
//       if (err && err.name !== "AbortError") {
//         console.error("WhatsApp share failed:", err);
//       }
//     } finally {
//       setSharing(false);
//     }
//   };

//   const itemAmount = (r) => (Number(r.qty) || 0) * (Number(r.price) || 0);

//   return (
//     <div style={{ fontFamily: "var(--font-body)", color: "var(--ink)", background: "#fafbfc", minHeight: "100vh" }}>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&family=Space+Grotesk:wght@600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap');
//         :root {
//           --navy: #203162;
//           --navy-deep: #131f42;
//           --cyan: #00b9c7;
//           --whatsapp: #25d366;
//           --whatsapp-deep: #128c46;
//           --ink: #1c2333;
//           --muted: #64708a;
//           --line: #dfe4ee;
//           --error: #c8375a;
//           --font-display: 'Space Grotesk', sans-serif;
//           --font-brand: 'Baloo 2', sans-serif;
//           --font-body: 'Inter', sans-serif;
//           --font-mono: 'JetBrains Mono', monospace;
//         }
//         * { box-sizing: border-box; }
//         input, textarea {
//           font-family: var(--font-body);
//           border: 1px solid var(--line);
//           border-radius: 6px;
//           padding: 8px 10px;
//           font-size: 13.5px;
//           color: var(--ink);
//           width: 100%;
//           background: #fff;
//         }
//         input:focus, textarea:focus { outline: 0px solid var(--cyan);  border-color: var(--cyan); }
//         input.has-error, textarea.has-error { border-color: var(--error); }
//         .field-error { color: var(--error); font-size: 11.5px; margin-top: 4px; display: block; }
//         .cell-input { border: 1px solid transparent; background: transparent; padding: 6px 4px; }
//         .cell-input:focus {  background: #fff; }
//         .btn {
//           display: inline-flex; align-items: center; gap: 7px;
//           padding: 10px 18px; border-radius: 6px; font-weight: 600; font-size: 14px;
//           border: none; cursor: pointer;
//         }
//         .btn-cyan { background: var(--cyan); color: var(--navy-deep); }
//         .btn-ghost { background: #fff; color: var(--navy); border: 1.5px solid var(--line); }
//         .btn-ghost:hover { border-color: var(--cyan); }
//         .btn-whatsapp { background: var(--whatsapp); color: #fff; }
//         .btn-whatsapp:hover { background: var(--whatsapp-deep); }
//         .btn-whatsapp:disabled { opacity: 0.6; cursor: default; }
//         .label {
//           font-family: var(--font-mono); font-size: 10.5px; letter-spacing: 0.06em;
//           text-transform: uppercase; color: var(--muted); margin-bottom: 4px; display: block;
//         }
//         table { border-collapse: collapse; width: 100%; }
//         th { text-align: left; font-size: 11px; font-family: var(--font-mono); text-transform: uppercase;
//              letter-spacing: 0.05em; color: var(--navy); background: #f4f6fa; padding: 11px 10px; border-bottom: 1.5px solid var(--navy); }
//         td { padding: 4px 10px; border-bottom: 1px solid var(--line); vertical-align: middle; }
//         .toolbar { max-width: 860px; margin: 0 auto 18px; padding: 0 18px; display: flex; justify-content: flex-end; gap: 10px; }
//         .sheet { max-width: 860px; margin: 0 auto 60px; background: #fff; box-shadow: 0 4px 24px rgba(28,35,51,0.08); border: 1px solid var(--line); border-radius: 6px; overflow: hidden; }

//         /* Static, capture-only sheet used for Print / PDF / WhatsApp — kept
//            off-screen (never display:none, so html2canvas can still render
//            it) so it doesn't interfere with the editable sheet above. */
//         .print-sheet-holder { position: absolute; top: 0; left: -10000px; }
//         .print-sheet { width: 800px; background: #fff; }
//         .print-th { text-align: left; font-size: 11px; font-family: var(--font-mono); text-transform: uppercase;
//              letter-spacing: 0.05em; color: var(--navy); background: #f4f6fa; padding: 11px 10px; border-bottom: 1.5px solid var(--navy); }
//         .print-td { padding: 9px 10px; border-bottom: 1px solid var(--line); vertical-align: top; font-size: 13.5px; }

//         @media print {
//           body { background: #fff; }
//           .toolbar { display: none !important; }
//           .sheet { display: none !important; }
//           .print-sheet-holder { position: static !important; left: 0 !important; }
//           .print-sheet { width: 100% !important; margin: 0 auto; }
//           @page { margin: 14mm; }
//         }
//       `}</style>

//       <div className="toolbar no-print">
//         <button className="btn btn-whatsapp" onClick={handleShareWhatsApp} disabled={sharing}>
//           <WhatsAppIcon size={16} /> {sharing ? "Preparing…" : "Share via WhatsApp"}
//         </button>

//         <button className="btn btn-ghost" onClick={handlePrint}>
//           <Printer size={16} /> Print
//         </button>

//         <button className="btn btn-ghost" onClick={handleSavePdf}>
//           <Download size={16} /> Save as PDF
//         </button>
//       </div>

//       {/* ===================== EDITABLE SHEET (on-screen only) ===================== */}
//       <div ref={quotationRef} className="sheet">
//         {/* ===== Letterhead ===== */}
//         <div style={{ padding: "32px 40px 24px", borderBottom: "2px solid var(--navy)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
//           <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//             <img
//               src={LOGO_ICON}
//               alt="SRI Security System logo"
//               style={{
//                 height: 54,
//                 width: 54,
//                 minWidth: 54,
//                 objectFit: "contain",
//                 display: "block",
//                 flexShrink: 0,
//               }}
//             />
//             <div>
//               <div style={{ color: "var(--navy)", fontFamily: "var(--font-brand)", fontWeight: 700, fontSize: 20, letterSpacing: "0.01em" }}>
//                 {COMPANY.name.toUpperCase()}
//               </div>
//               <div style={{ color: "var(--cyan)", fontSize: 12, fontFamily: "var(--font-brand)", letterSpacing: "0.04em", fontWeight: 600 }}>
//                 {COMPANY.tagline}
//               </div>
//             </div>
//           </div>
//           <div style={{ textAlign: "right", color: "var(--muted)", fontSize: 12.5, lineHeight: 1.7 }}>
//             <div>{COMPANY.phone}</div>
//             <div>{COMPANY.email}</div>
//             <div style={{ maxWidth: 220 }}>{COMPANY.address}</div>
//           </div>
//         </div>

//         <div style={{ padding: "36px 40px" }}>
//           {/* ===== Title + meta ===== */}
//           <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 30, flexWrap: "wrap", gap: 20 }}>
//             <h1 style={{ fontFamily: "var(--font-display)", fontSize: 26, color: "var(--navy)", margin: 0, borderLeft: "4px solid var(--cyan)", paddingLeft: 14 }}>
//               Quotation
//             </h1>
//             <div style={{ display: "grid", gridTemplateColumns: "auto auto", gap: "6px 14px", fontSize: 13 }}>
//               <span className="label" style={{ margin: 0, alignSelf: "center" }}>Quote No.</span>
//               <input className="cell-input" style={{ textAlign: "right", fontWeight: 600 }} value={quoteNumber} onChange={(e) => setQuoteNumber(e.target.value)} />
//               <span className="label" style={{ margin: 0, alignSelf: "center" }}>Date</span>
//               <input className="cell-input" style={{ textAlign: "right" }} value={date} onChange={(e) => setDate(e.target.value)} />
//               <span className="label" style={{ margin: 0, alignSelf: "center" }}>Valid Till</span>
//               <input className="cell-input" style={{ textAlign: "right" }} placeholder="e.g. 15 days" value={validTill} onChange={(e) => setValidTill(e.target.value)} />
//             </div>
//           </div>

//           {/* ===== Bill To ===== */}
//           <div style={{ marginBottom: 30, maxWidth: 340 }}>
//             <span className="label">Quotation For</span>
//             <input
//               placeholder="Customer / Business name *"
//               value={customer.name}
//               onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
//               className={errors.name ? "has-error" : ""}
//               style={{ marginBottom: errors.name ? 2 : 8, fontWeight: 600 }}
//             />
//             {errors.name && <span className="field-error" style={{ marginBottom: 6 }}>{errors.name}</span>}

//             <input
//               placeholder="Phone number *"
//               value={customer.phone}
//               onChange={(e) => setCustomer({ ...customer, phone: digitsOnly(e.target.value).slice(0, 10) })}
//               className={errors.phone ? "has-error" : ""}
//               inputMode="numeric"
//               maxLength={10}
//               style={{ marginBottom: errors.phone ? 2 : 8 }}
//             />
//             {errors.phone && <span className="field-error" style={{ marginBottom: 6 }}>{errors.phone}</span>}

//             <textarea placeholder="Site / delivery address" rows={2} value={customer.address} onChange={(e) => setCustomer({ ...customer, address: e.target.value })} />
//           </div>

//           {/* ===== Items table ===== */}
//           <table>
//             <thead>
//               <tr>
//                 <th style={{ width: "6%", textAlign: "center" }}>S.No</th>
//                 <th style={{ width: "40%" }}>Description</th>
//                 <th style={{ width: "12%", textAlign: "center" }}>Qty</th>
//                 <th style={{ width: "18%", textAlign: "right" }}>Unit Price</th>
//                 <th style={{ width: "18%", textAlign: "right" }}>Amount</th>
//                 <th style={{ width: "6%" }} className="no-print"></th>
//               </tr>
//             </thead>
//             <tbody>
//               {rows.map((r, idx) => (
//                 <tr key={r.id}>
//                   <td style={{ textAlign: "center", color: "var(--muted)" }}>{idx + 1}</td>
//                   <td>
//                     <input
//                       className="cell-input"
//                       placeholder="Item / service description"
//                       value={r.desc}
//                       onChange={(e) => updateRow(r.id, "desc", e.target.value)}
//                     />
//                   </td>
//                   <td>
//                     <input
//                       className="cell-input"
//                       type="number"
//                       min="0"
//                       style={{ textAlign: "center" }}
//                       value={r.qty}
//                       onChange={(e) => updateRow(r.id, "qty", e.target.value)}
//                     />
//                   </td>
//                   <td>
//                     <input
//                       className="cell-input"
//                       type="number"
//                       min="0"
//                       style={{ textAlign: "right" }}
//                       value={r.price}
//                       onChange={(e) => updateRow(r.id, "price", e.target.value)}
//                     />
//                   </td>
//                   <td style={{ textAlign: "right", fontWeight: 600 }}>
//                     {inr(itemAmount(r))}
//                   </td>
//                   <td className="no-print">
//                     <button
//                       onClick={() => removeRow(r.id)}
//                       style={{ background: "none", border: "none", cursor: "pointer", color: "#b8506a", padding: 4 }}
//                       aria-label="Remove row"
//                     >
//                       <Trash2 size={15} />
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>

//           <div className="no-print" style={{ marginTop: 10, marginBottom: 24 }}>
//             <button className="btn btn-ghost" onClick={addRow} style={{ fontSize: 13, padding: "7px 14px" }}>
//               <Plus size={14} /> Add Row
//             </button>
//           </div>

//           {/* ===== Totals ===== */}
//           <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 30 }}>
//             <div style={{ width: 280 }}>
//               <div style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", fontSize: 14 }}>
//                 <span style={{ color: "var(--muted)" }}>Subtotal</span>
//                 <span style={{ fontWeight: 600 }}>{inr(subtotal)}</span>
//               </div>
//               <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", fontSize: 14 }}>
//                 <span style={{ color: "var(--muted)", display: "flex", alignItems: "center", gap: 6 }}>
//                   Discount
//                   <input
//                     className="cell-input"
//                     type="number"
//                     min="0"
//                     max="100"
//                     value={discountPct}
//                     onChange={(e) => setDiscountPct(e.target.value)}
//                     style={{ width: 44, textAlign: "center", padding: "2px 4px" }}
//                   />
//                   %
//                 </span>
//                 <span style={{ fontWeight: 600 }}>- {inr(discountAmt)}</span>
//               </div>
//               <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", fontSize: 14 }}>
//                 <span style={{ color: "var(--muted)", display: "flex", alignItems: "center", gap: 6 }}>
//                   GST / Tax
//                   <input
//                     className="cell-input"
//                     type="number"
//                     min="0"
//                     max="100"
//                     value={taxPct}
//                     onChange={(e) => setTaxPct(e.target.value)}
//                     style={{ width: 44, textAlign: "center", padding: "2px 4px" }}
//                   />
//                   %
//                 </span>
//                 <span style={{ fontWeight: 600 }}>+ {inr(taxAmt)}</span>
//               </div>
//               <div
//                 style={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   padding: "12px 14px",
//                   marginTop: 10,
//                   background: "#f4f6fa",
//                   border: "1.5px solid var(--navy)",
//                   borderRadius: 6,
//                   color: "var(--navy)",
//                 }}
//               >
//                 <span style={{ fontFamily: "var(--font-mono)", fontSize: 12.5, alignSelf: "center", letterSpacing: "0.04em" }}>TOTAL</span>
//                 <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 19, color: "var(--navy)" }}>{inr(total)}</span>
//               </div>
//             </div>
//           </div>

//           {/* ===== Notes ===== */}
//           <div style={{ marginBottom: 10 }}>
//             <span className="label">Terms & Notes</span>
//             <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} style={{ fontSize: 13, color: "var(--muted)" }} />
//           </div>

//           <div style={{ marginTop: 40, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
//             <div style={{ fontSize: 12.5, color: "var(--muted)" }}>
//               Thank you for considering {COMPANY.name}.<br />Your safety is our responsibility.
//             </div>
//             <div style={{ textAlign: "center" }}>
//               <div style={{ borderTop: "1.5px solid var(--line)", paddingTop: 6, width: 160, fontSize: 12.5, color: "var(--muted)" }}>
//                 For {COMPANY.name}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ===================== STATIC SHEET (Print / PDF / WhatsApp source) =====================
//           Same layout and data, but every field is plain text — no <input>,
//           no <textarea>, no Add Row button, no delete icons. This is what
//           fixes the earlier PDF problems: nothing gets clipped inside an
//           input box, no editor-only controls leak into the output, and the
//           text wraps and sizes exactly like normal printed content. */}
//       <div className="print-sheet-holder">
//         <div ref={printRef} className="print-sheet">
//           <div style={{ padding: "32px 40px 24px", borderBottom: "2px solid var(--navy)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//             <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//               <img
//                 src={LOGO_ICON}
//                 alt="SRI Security System logo"
//                 style={{ height: 54, width: 54, minWidth: 54, objectFit: "contain", display: "block" }}
//               />
//               <div>
//                 <div style={{ color: "var(--navy)", fontFamily: "var(--font-brand)", fontWeight: 700, fontSize: 20 }}>
//                   {COMPANY.name.toUpperCase()}
//                 </div>
//                 <div style={{ color: "var(--cyan)", fontSize: 12, fontFamily: "var(--font-brand)", fontWeight: 600 }}>
//                   {COMPANY.tagline}
//                 </div>
//               </div>
//             </div>
//             <div style={{ textAlign: "right", color: "var(--muted)", fontSize: 12.5, lineHeight: 1.7 }}>
//               <div>{COMPANY.phone}</div>
//               <div>{COMPANY.email}</div>
//               <div style={{ maxWidth: 220 }}>{COMPANY.address}</div>
//             </div>
//           </div>

//           <div style={{ padding: "36px 40px" }}>
//             <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 30 }}>
//               <h1 style={{ fontFamily: "var(--font-display)", fontSize: 26, color: "var(--navy)", margin: 0, borderLeft: "4px solid var(--cyan)", paddingLeft: 14 }}>
//                 Quotation
//               </h1>
//               <div style={{ display: "grid", gridTemplateColumns: "auto auto", gap: "6px 14px", fontSize: 13 }}>
//                 <span className="label" style={{ margin: 0 }}>Quote No.</span>
//                 <span style={{ textAlign: "right", fontWeight: 600 }}>{quoteNumber}</span>
//                 <span className="label" style={{ margin: 0 }}>Date</span>
//                 <span style={{ textAlign: "right" }}>{date}</span>
//                 <span className="label" style={{ margin: 0 }}>Valid Till</span>
//                 <span style={{ textAlign: "right" }}>{validTill || "—"}</span>
//               </div>
//             </div>

//             <div style={{ marginBottom: 30, maxWidth: 340 }}>
//               <span className="label">Quotation For</span>
//               <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{customer.name}</div>
//               <div style={{ fontSize: 13.5, color: "var(--muted)", marginBottom: 4 }}>{customer.phone}</div>
//               {customer.address && (
//                 <div style={{ fontSize: 13.5, color: "var(--muted)", whiteSpace: "pre-wrap" }}>{customer.address}</div>
//               )}
//             </div>

//             <table>
//               <thead>
//                 <tr>
//                   <th className="print-th" style={{ width: "8%", textAlign: "center" }}>S.No</th>
//                   <th className="print-th" style={{ width: "44%" }}>Description</th>
//                   <th className="print-th" style={{ width: "14%", textAlign: "center" }}>Qty</th>
//                   <th className="print-th" style={{ width: "17%", textAlign: "right" }}>Unit Price</th>
//                   <th className="print-th" style={{ width: "17%", textAlign: "right" }}>Amount</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {rows.map((r, idx) => (
//                   <tr key={r.id}>
//                     <td className="print-td" style={{ textAlign: "center", color: "var(--muted)" }}>{idx + 1}</td>
//                     <td className="print-td" style={{ whiteSpace: "pre-wrap" }}>{r.desc || "—"}</td>
//                     <td className="print-td" style={{ textAlign: "center" }}>{r.qty}</td>
//                     <td className="print-td" style={{ textAlign: "right" }}>{inr(r.price)}</td>
//                     <td className="print-td" style={{ textAlign: "right", fontWeight: 600 }}>{inr(itemAmount(r))}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>

//             <div style={{ display: "flex", justifyContent: "flex-end", margin: "22px 0 30px" }}>
//               <div style={{ width: 280 }}>
//                 <div style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", fontSize: 14 }}>
//                   <span style={{ color: "var(--muted)" }}>Subtotal</span>
//                   <span style={{ fontWeight: 600 }}>{inr(subtotal)}</span>
//                 </div>
//                 <div style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", fontSize: 14 }}>
//                   <span style={{ color: "var(--muted)" }}>Discount ({Number(discountPct) || 0}%)</span>
//                   <span style={{ fontWeight: 600 }}>- {inr(discountAmt)}</span>
//                 </div>
//                 <div style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", fontSize: 14 }}>
//                   <span style={{ color: "var(--muted)" }}>GST / Tax ({Number(taxPct) || 0}%)</span>
//                   <span style={{ fontWeight: 600 }}>+ {inr(taxAmt)}</span>
//                 </div>
//                 <div
//                   style={{
//                     display: "flex",
//                     justifyContent: "space-between",
//                     padding: "12px 14px",
//                     marginTop: 10,
//                     background: "#f4f6fa",
//                     border: "1.5px solid var(--navy)",
//                     borderRadius: 6,
//                     color: "var(--navy)",
//                   }}
//                 >
//                   <span style={{ fontFamily: "var(--font-mono)", fontSize: 12.5, alignSelf: "center" }}>TOTAL</span>
//                   <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 19 }}>{inr(total)}</span>
//                 </div>
//               </div>
//             </div>

//             {notes && (
//               <div style={{ marginBottom: 10 }}>
//                 <span className="label">Terms & Notes</span>
//                 <div style={{ fontSize: 13, color: "var(--muted)", whiteSpace: "pre-wrap", lineHeight: 1.6 }}>{notes}</div>
//               </div>
//             )}

//             <div style={{ marginTop: 40, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
//               <div style={{ fontSize: 12.5, color: "var(--muted)" }}>
//                 Thank you for considering {COMPANY.name}.<br />Your safety is our responsibility.
//               </div>
//               <div style={{ textAlign: "center" }}>
//                 <div style={{ borderTop: "1.5px solid var(--line)", paddingTop: 6, width: 160, fontSize: 12.5, color: "var(--muted)" }}>
//                   For {COMPANY.name}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
import React, { useState, useMemo, useRef } from "react";
import { Plus, Trash2, Printer, Download } from "lucide-react";
import html2pdf from "html2pdf.js";

// Root-relative path. Any file placed in /public is served from the site
// root once the app is built and deployed — on Vite, CRA, Netlify, Vercel,
// etc. "../public/logo-icon.png" only resolves while running from certain
// dev setups; after a real build there is no /public folder in the output,
// so that path 404s and the <img> silently shows nothing. Using "/logo-icon.png"
// works both in dev and once hosted. Also double check the exact filename —
// most hosts are case-sensitive (logo-icon.png ≠ Logo-Icon.PNG).
const LOGO_ICON = "/logo-icon.png";

const COMPANY = {
  name: "SRI Security System",
  tagline: "Complete Security Solutions",
  owner: "RR Pandian",
  phone: "+91 96267 40286",
  email: "srisecuritysystems01@gmail.com",
  address: "106/12, Thiruvathur Road, Melur, Madurai - 625 016",
};

const todayStr = () => {
  const d = new Date();
  return d.toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "2-digit" });
};

const quoteNo = () => {
  const d = new Date();
  return `SSS-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(
    d.getDate()
  ).padStart(2, "0")}-${String(Math.floor(Math.random() * 900) + 100)}`;
};

const digitsOnly = (v) => (v || "").replace(/\D/g, "");

let idCounter = 1;
const newRow = () => ({
  id: idCounter++,
  desc: "",
  qty: 1,
  price: 0,
});

// Simple WhatsApp glyph (speech-bubble + handset), drawn as a plain path
// rather than importing a brand icon package.
const WhatsAppIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
    <path d="M16.04 3C9.4 3 4 8.4 4 15.04c0 2.24.62 4.34 1.68 6.14L4 29l8.02-1.64a12.02 12.02 0 0 0 4.02.7c6.64 0 12.04-5.4 12.04-12.04S22.68 3 16.04 3zm0 21.9c-1.36 0-2.68-.36-3.84-1.04l-.28-.16-4.76.98.98-4.64-.18-.3a9.9 9.9 0 0 1-1.5-5.2c0-5.46 4.44-9.9 9.9-9.9 5.46 0 9.9 4.44 9.9 9.9 0 5.46-4.44 9.9-9.9 9.9zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.34.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.34.45-.5.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.6-.92-2.2-.24-.57-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
  </svg>
);

export default function App() {
  const [quoteNumber, setQuoteNumber] = useState(quoteNo());
  const [date, setDate] = useState(todayStr());
  const [validTill, setValidTill] = useState("1 day");
  const [customer, setCustomer] = useState({ name: "", phone: "", address: "" });
  const [rows, setRows] = useState([
    { id: idCounter++, desc: "CCTV Camera Supply & Installation", qty: 4, price: 3500 },
    { id: idCounter++, desc: "DVR / NVR Unit", qty: 1, price: 6000 },
    { id: idCounter++, desc: "Cabling & Networking", qty: 1, price: 2500 },
  ]);
  const [discountPct, setDiscountPct] = useState(0);
  const [taxPct, setTaxPct] = useState(18);
  // One item per line — rendered as a numbered list in the printable sheet.
  const [notes, setNotes] = useState(
    "100% advance payment\nThe proposal is only for the supply of the above-mentioned hardware.\nWarranty as per manufacturer terms"
  );
  const [sharing, setSharing] = useState(false);
  const [errors, setErrors] = useState({});
  const quotationRef = useRef(null); // editable on-screen sheet
  const printRef = useRef(null); // clean static sheet, used for Print/PDF/Share only

  const updateRow = (id, field, value) => {
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };
  const addRow = () => setRows((rs) => [...rs, newRow()]);
  const removeRow = (id) => setRows((rs) => (rs.length > 1 ? rs.filter((r) => r.id !== id) : rs));

  const subtotal = useMemo(
    () => rows.reduce((sum, r) => sum + (Number(r.qty) || 0) * (Number(r.price) || 0), 0),
    [rows]
  );
  const discountAmt = (subtotal * (Number(discountPct) || 0)) / 100;
  const taxable = subtotal - discountAmt;
  const taxAmt = (taxable * (Number(taxPct) || 0)) / 100;
  const total = taxable + taxAmt;

  const inr = (n) =>
    "₹" + (Number(n) || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 });

  // Customer name is mandatory, phone must be exactly 10 digits. Runs
  // before Print / Save PDF / Share so a quotation never goes out with
  // a missing name or a malformed phone number.
  const validate = () => {
    const errs = {};
    if (!customer.name.trim()) errs.name = "Customer name is required";
    const phoneDigits = digitsOnly(customer.phone);
    if (!phoneDigits) errs.phone = "Phone number is required";
    else if (phoneDigits.length !== 10) errs.phone = "Enter a valid 10-digit phone number";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const pdfFilename = `Quotation-${quoteNumber || "quotation"}.pdf`;

  const getPdfOptions = () => ({
    margin: 0,
    filename: pdfFilename,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      windowWidth: printRef.current.scrollWidth,
      scrollY: 0,
    },
    jsPDF: {
      unit: "mm",
      format: "a4",
      orientation: "portrait",
    },
    pagebreak: { mode: ["avoid-all", "css", "legacy"] },
  });

  const handlePrint = () => {
    if (!validate()) return;
    window.print();
  };

  const handleSavePdf = () => {
    if (!validate()) return;
    html2pdf().set(getPdfOptions()).from(printRef.current).save();
  };

  // Shares the generated PDF straight into WhatsApp. Browsers only let a
  // site hand a *file* to another app through the native Web Share API
  // (navigator.share with a `files` array) — this is what actually opens
  // WhatsApp's own share sheet with the PDF pre-attached, and only works
  // on https + mobile browsers that support file sharing (most modern
  // Android/iOS browsers). Where that API isn't available (e.g. desktop
  // Chrome), there is no URL scheme that can attach a file into WhatsApp
  // for you, so we fall back to downloading the PDF and opening
  // WhatsApp with a prompt to attach it manually.
  const handleShareWhatsApp = async () => {
    if (sharing) return;
    if (!validate()) return;
    setSharing(true);
    try {
      const pdfBlob = await html2pdf()
        .set(getPdfOptions())
        .from(printRef.current)
        .outputPdf("blob");

      const file = new File([pdfBlob], pdfFilename, { type: "application/pdf" });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `Quotation ${quoteNumber}`,
          text: `Quotation from ${COMPANY.name}`,
        });
      } else {
        const url = URL.createObjectURL(pdfBlob);
        const a = document.createElement("a");
        a.href = url;
        a.download = pdfFilename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);

        window.open(
          `https://wa.me/?text=${encodeURIComponent(
            `Quotation ${quoteNumber} from ${COMPANY.name} — I've downloaded the PDF, attach it here.`
          )}`,
          "_blank"
        );
      }
    } catch (err) {
      if (err && err.name !== "AbortError") {
        console.error("WhatsApp share failed:", err);
      }
    } finally {
      setSharing(false);
    }
  };

  const itemAmount = (r) => (Number(r.qty) || 0) * (Number(r.price) || 0);

  return (
    <div style={{ fontFamily: "var(--font-body)", color: "var(--ink)", background: "#fafbfc", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&family=Space+Grotesk:wght@600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap');
        :root {
          --navy: #203162;
          --navy-deep: #131f42;
          --cyan: #00b9c7;
          --whatsapp: #25d366;
          --whatsapp-deep: #128c46;
          --ink: #1c2333;
          --muted: #64708a;
          --line: #dfe4ee;
          --error: #c8375a;
          --font-display: 'Space Grotesk', sans-serif;
          --font-brand: 'Baloo 2', sans-serif;
          --font-body: 'Inter', sans-serif;
          --font-mono: 'JetBrains Mono', monospace;
        }
        * { box-sizing: border-box; }
        input, textarea {
          font-family: var(--font-body);
          border: 1px solid var(--line);
          border-radius: 6px;
          padding: 8px 10px;
          font-size: 13.5px;
          color: var(--ink);
          width: 100%;
          background: #fff;
        }
        input:focus, textarea:focus { outline: 0px solid var(--cyan);  border-color: var(--cyan); }
        input.has-error, textarea.has-error { border-color: var(--error); }
        .field-error { color: var(--error); font-size: 11.5px; margin-top: 4px; display: block; }
        .cell-input { border: 1px solid transparent; background: transparent; padding: 6px 4px; }
        .cell-input:focus {  background: #fff; }
        .btn {
          display: inline-flex; align-items: center; gap: 7px;
          padding: 10px 18px; border-radius: 6px; font-weight: 600; font-size: 14px;
          border: none; cursor: pointer;
        }
        .btn-cyan { background: var(--cyan); color: var(--navy-deep); }
        .btn-ghost { background: #fff; color: var(--navy); border: 1.5px solid var(--line); }
        .btn-ghost:hover { border-color: var(--cyan); }
        .btn-whatsapp { background: var(--whatsapp); color: #fff; }
        .btn-whatsapp:hover { background: var(--whatsapp-deep); }
        .btn-whatsapp:disabled { opacity: 0.6; cursor: default; }
        .label {
          font-family: var(--font-mono); font-size: 10.5px; letter-spacing: 0.06em;
          text-transform: uppercase; color: var(--muted); margin-bottom: 4px; display: block;
        }
        table { border-collapse: collapse; width: 100%; }
        th { text-align: left; font-size: 11px; font-family: var(--font-mono); text-transform: uppercase;
             letter-spacing: 0.05em; color: var(--navy); background: #f4f6fa; padding: 11px 10px; border-bottom: 1.5px solid var(--navy); }
        td { padding: 4px 10px; border-bottom: 1px solid var(--line); vertical-align: middle; }
        .toolbar { max-width: 860px; margin: 0 auto 18px; padding: 0 18px; display: flex; justify-content: flex-end; gap: 10px; }
        .sheet { max-width: 860px; margin: 0 auto 60px; background: #fff; box-shadow: 0 4px 24px rgba(28,35,51,0.08); border: 1px solid var(--line); border-radius: 6px; overflow: hidden; }

        /* Static, capture-only sheet used for Print / PDF / WhatsApp — kept
           off-screen (never display:none, so html2canvas can still render
           it) so it doesn't interfere with the editable sheet above. */
        .print-sheet-holder { position: absolute; top: 0; left: -10000px; }
        .print-sheet { width: 800px; background: #fff; }
        .print-th { text-align: left; font-size: 11px; font-family: var(--font-mono); text-transform: uppercase;
             letter-spacing: 0.05em; color: var(--navy); background: #f4f6fa; padding: 11px 10px; border-bottom: 1.5px solid var(--navy); }
        .print-td { padding: 9px 10px; border-bottom: 1px solid var(--line); vertical-align: top; font-size: 13.5px; }

        @media print {
          body { background: #fff; }
          .toolbar { display: none !important; }
          .sheet { display: none !important; }
          .print-sheet-holder { position: static !important; left: 0 !important; }
          .print-sheet { width: 100% !important; margin: 0 auto; }
          @page { margin: 14mm; }
        }
      `}</style>

      <div className="toolbar no-print">
        <button className="btn btn-whatsapp" onClick={handleShareWhatsApp} disabled={sharing}>
          <WhatsAppIcon size={16} /> {sharing ? "Preparing…" : "Share via WhatsApp"}
        </button>

        <button className="btn btn-ghost" onClick={handlePrint}>
          <Printer size={16} /> Print
        </button>

        <button className="btn btn-ghost" onClick={handleSavePdf}>
          <Download size={16} /> Save as PDF
        </button>
      </div>

      {/* ===================== EDITABLE SHEET (on-screen only) ===================== */}
      <div ref={quotationRef} className="sheet">
        {/* ===== Letterhead ===== */}
        <div style={{ padding: "32px 40px 24px", borderBottom: "2px solid var(--navy)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <img
              src={LOGO_ICON}
              alt="SRI Security System logo"
              style={{
                height: 54,
                width: 54,
                minWidth: 54,
                objectFit: "contain",
                display: "block",
                flexShrink: 0,
              }}
            />
            <div>
              <div style={{ color: "var(--navy)", fontFamily: "var(--font-brand)", fontWeight: 700, fontSize: 20, letterSpacing: "0.01em" }}>
                {COMPANY.name.toUpperCase()}
              </div>
              <div style={{ color: "var(--cyan)", fontSize: 12, fontFamily: "var(--font-brand)", letterSpacing: "0.04em", fontWeight: 600 }}>
                {COMPANY.tagline}
              </div>
            </div>
          </div>
          <div style={{ textAlign: "right", color: "var(--muted)", fontSize: 12.5, lineHeight: 1.7 }}>
            <div>{COMPANY.phone}</div>
            <div style={{ letterSpacing: "0.02em" }}>{COMPANY.email}</div>
            <div style={{ maxWidth: 220 }}>{COMPANY.address}</div>
          </div>
        </div>

        <div style={{ padding: "36px 40px" }}>
          {/* ===== Title + meta ===== */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 30, flexWrap: "wrap", gap: 20 }}>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: 26, color: "var(--navy)", margin: 0, borderLeft: "4px solid var(--cyan)", paddingLeft: 14 }}>
              Quotation
            </h1>
            <div style={{ display: "grid", gridTemplateColumns: "auto auto", gap: "6px 14px", fontSize: 13 }}>
              <span className="label" style={{ margin: 0, alignSelf: "center" }}>Quote No.</span>
              <input className="cell-input" style={{ textAlign: "right", fontWeight: 600 }} value={quoteNumber} onChange={(e) => setQuoteNumber(e.target.value)} />
              <span className="label" style={{ margin: 0, alignSelf: "center" }}>Date</span>
              <input className="cell-input" style={{ textAlign: "right" }} value={date} onChange={(e) => setDate(e.target.value)} />
              <span className="label" style={{ margin: 0, alignSelf: "center" }}>Valid Till</span>
              <input className="cell-input" style={{ textAlign: "right" }} placeholder="e.g. 15 days" value={validTill} onChange={(e) => setValidTill(e.target.value)} />
            </div>
          </div>

          {/* ===== Bill To ===== */}
          <div style={{ marginBottom: 30, maxWidth: 340 }}>
            <span className="label">Quotation For</span>
            <input
              placeholder="Customer / Business name *"
              value={customer.name}
              onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
              className={errors.name ? "has-error" : ""}
              style={{ marginBottom: errors.name ? 2 : 8, fontWeight: 600 }}
            />
            {errors.name && <span className="field-error" style={{ marginBottom: 6 }}>{errors.name}</span>}

            <input
              placeholder="Phone number *"
              value={customer.phone}
              onChange={(e) => setCustomer({ ...customer, phone: digitsOnly(e.target.value).slice(0, 10) })}
              className={errors.phone ? "has-error" : ""}
              inputMode="numeric"
              maxLength={10}
              style={{ marginBottom: errors.phone ? 2 : 8 }}
            />
            {errors.phone && <span className="field-error" style={{ marginBottom: 6 }}>{errors.phone}</span>}

            <textarea placeholder="Site / delivery address" rows={2} value={customer.address} onChange={(e) => setCustomer({ ...customer, address: e.target.value })} />
          </div>

          {/* ===== Items table ===== */}
          <table>
            <thead>
              <tr>
                <th style={{ width: "6%", textAlign: "center" }}>S.No</th>
                <th style={{ width: "40%" }}>Description</th>
                <th style={{ width: "12%", textAlign: "center" }}>Qty</th>
                <th style={{ width: "18%", textAlign: "right" }}>Unit Price</th>
                <th style={{ width: "18%", textAlign: "right" }}>Amount</th>
                <th style={{ width: "6%" }} className="no-print"></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, idx) => (
                <tr key={r.id}>
                  <td style={{ textAlign: "center", color: "var(--muted)" }}>{idx + 1}</td>
                  <td>
                    <input
                      className="cell-input"
                      placeholder="Item / service description"
                      value={r.desc}
                      onChange={(e) => updateRow(r.id, "desc", e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      className="cell-input"
                      type="number"
                      min="0"
                      style={{ textAlign: "center" }}
                      value={r.qty}
                      onChange={(e) => updateRow(r.id, "qty", e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      className="cell-input"
                      type="number"
                      min="0"
                      style={{ textAlign: "right" }}
                      value={r.price}
                      onChange={(e) => updateRow(r.id, "price", e.target.value)}
                    />
                  </td>
                  <td style={{ textAlign: "right", fontWeight: 600 }}>
                    {inr(itemAmount(r))}
                  </td>
                  <td className="no-print">
                    <button
                      onClick={() => removeRow(r.id)}
                      style={{ background: "none", border: "none", cursor: "pointer", color: "#b8506a", padding: 4 }}
                      aria-label="Remove row"
                    >
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="no-print" style={{ marginTop: 10, marginBottom: 24 }}>
            <button className="btn btn-ghost" onClick={addRow} style={{ fontSize: 13, padding: "7px 14px" }}>
              <Plus size={14} /> Add Row
            </button>
          </div>

          {/* ===== Totals ===== */}
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 30 }}>
            <div style={{ width: 280 }}>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", fontSize: 14 }}>
                <span style={{ color: "var(--muted)" }}>Subtotal</span>
                <span style={{ fontWeight: 600 }}>{inr(subtotal)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", fontSize: 14 }}>
                <span style={{ color: "var(--muted)", display: "flex", alignItems: "center", gap: 6 }}>
                  Discount
                  <input
                    className="cell-input"
                    type="number"
                    min="0"
                    max="100"
                    value={discountPct}
                    onChange={(e) => setDiscountPct(e.target.value)}
                    style={{ width: 44, textAlign: "center", padding: "2px 4px" }}
                  />
                  %
                </span>
                <span style={{ fontWeight: 600 }}>- {inr(discountAmt)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", fontSize: 14 }}>
                <span style={{ color: "var(--muted)", display: "flex", alignItems: "center", gap: 6 }}>
                  GST / Tax
                  <input
                    className="cell-input"
                    type="number"
                    min="0"
                    max="100"
                    value={taxPct}
                    onChange={(e) => setTaxPct(e.target.value)}
                    style={{ width: 44, textAlign: "center", padding: "2px 4px" }}
                  />
                  %
                </span>
                <span style={{ fontWeight: 600 }}>+ {inr(taxAmt)}</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "12px 14px",
                  marginTop: 10,
                  background: "#f4f6fa",
                  border: "1.5px solid var(--navy)",
                  borderRadius: 6,
                  color: "var(--navy)",
                }}
              >
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12.5, alignSelf: "center", letterSpacing: "0.04em" }}>TOTAL</span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 19, color: "var(--navy)" }}>{inr(total)}</span>
              </div>
            </div>
          </div>

          {/* ===== Notes ===== */}
          <div style={{ marginBottom: 10 }}>
            <span className="label">Terms & Notes</span>
            <textarea
              rows={4}
              placeholder="One item per line"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              style={{ fontSize: 13, color: "var(--muted)" }}
            />
          </div>

          <div style={{ marginTop: 40, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div style={{ fontSize: 12.5, color: "var(--muted)" }}>
              Thank you for considering {COMPANY.name}.<br />Your safety is our responsibility.
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ borderTop: "1.5px solid var(--line)", paddingTop: 6, width: 160, fontSize: 12.5, color: "var(--muted)" }}>
                For {COMPANY.name}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===================== STATIC SHEET (Print / PDF / WhatsApp source) =====================
          Same layout and data, but every field is plain text — no <input>,
          no <textarea>, no Add Row button, no delete icons. This is what
          fixes the earlier PDF problems: nothing gets clipped inside an
          input box, no editor-only controls leak into the output, and the
          text wraps and sizes exactly like normal printed content. */}
      <div className="print-sheet-holder">
        <div ref={printRef} className="print-sheet">
          <div style={{ padding: "32px 40px 24px", borderBottom: "2px solid var(--navy)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <img
                src={LOGO_ICON}
                alt="SRI Security System logo"
                style={{ height: 54, width: 54, minWidth: 54, objectFit: "contain", display: "block" }}
              />
              <div>
                <div style={{ color: "var(--navy)", fontFamily: "var(--font-brand)", fontWeight: 700, fontSize: 20 }}>
                  {COMPANY.name.toUpperCase()}
                </div>
                <div style={{ color: "var(--cyan)", fontSize: 12, fontFamily: "var(--font-brand)", fontWeight: 600 }}>
                  {COMPANY.tagline}
                </div>
              </div>
            </div>
            <div style={{ textAlign: "right", color: "var(--muted)", fontSize: 12.5, lineHeight: 1.7 }}>
              <div>{COMPANY.phone}</div>
              <div style={{ letterSpacing: "0.02em" }}>{COMPANY.email}</div>
              <div style={{ maxWidth: 220 }}>{COMPANY.address}</div>
            </div>
          </div>

          <div style={{ padding: "36px 40px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 30 }}>
              <h1 style={{ fontFamily: "var(--font-display)", fontSize: 26, color: "var(--navy)", margin: 0, borderLeft: "4px solid var(--cyan)", paddingLeft: 14 }}>
                Quotation
              </h1>
              <div style={{ display: "grid", gridTemplateColumns: "auto auto", gap: "6px 14px", fontSize: 13 }}>
                <span className="label" style={{ margin: 0 }}>Quote No.</span>
                <span style={{ textAlign: "right", fontWeight: 600 }}>{quoteNumber}</span>
                <span className="label" style={{ margin: 0 }}>Date</span>
                <span style={{ textAlign: "right" }}>{date}</span>
                <span className="label" style={{ margin: 0 }}>Valid Till</span>
                <span style={{ textAlign: "right" }}>{validTill || "—"}</span>
              </div>
            </div>

            <div style={{ marginBottom: 30, maxWidth: 340 }}>
              <span className="label">Quotation For</span>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{customer.name}</div>
              <div style={{ fontSize: 13.5, color: "var(--muted)", marginBottom: 4 }}>{customer.phone}</div>
              {customer.address && (
                <div style={{ fontSize: 13.5, color: "var(--muted)", whiteSpace: "pre-wrap" }}>{customer.address}</div>
              )}
            </div>

            <table>
              <thead>
                <tr>
                  <th className="print-th" style={{ width: "8%", textAlign: "center" }}>S.No</th>
                  <th className="print-th" style={{ width: "44%" }}>Description</th>
                  <th className="print-th" style={{ width: "14%", textAlign: "center" }}>Qty</th>
                  <th className="print-th" style={{ width: "17%", textAlign: "right" }}>Unit Price</th>
                  <th className="print-th" style={{ width: "17%", textAlign: "right" }}>Amount</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, idx) => (
                  <tr key={r.id}>
                    <td className="print-td" style={{ textAlign: "center", color: "var(--muted)" }}>{idx + 1}</td>
                    <td className="print-td" style={{ whiteSpace: "pre-wrap" }}>{r.desc || "—"}</td>
                    <td className="print-td" style={{ textAlign: "center" }}>{r.qty}</td>
                    <td className="print-td" style={{ textAlign: "right" }}>{inr(r.price)}</td>
                    <td className="print-td" style={{ textAlign: "right", fontWeight: 600 }}>{inr(itemAmount(r))}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ display: "flex", justifyContent: "flex-end", margin: "22px 0 30px" }}>
              <div style={{ width: 280 }}>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", fontSize: 14 }}>
                  <span style={{ color: "var(--muted)" }}>Subtotal</span>
                  <span style={{ fontWeight: 600 }}>{inr(subtotal)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", fontSize: 14 }}>
                  <span style={{ color: "var(--muted)" }}>Discount ({Number(discountPct) || 0}%)</span>
                  <span style={{ fontWeight: 600 }}>- {inr(discountAmt)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", fontSize: 14 }}>
                  <span style={{ color: "var(--muted)" }}>GST / Tax ({Number(taxPct) || 0}%)</span>
                  <span style={{ fontWeight: 600 }}>+ {inr(taxAmt)}</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "12px 14px",
                    marginTop: 10,
                    background: "#f4f6fa",
                    border: "1.5px solid var(--navy)",
                    borderRadius: 6,
                    color: "var(--navy)",
                  }}
                >
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 12.5, alignSelf: "center" }}>TOTAL</span>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 19 }}>{inr(total)}</span>
                </div>
              </div>
            </div>

            {notes.trim() && (
              <div style={{ marginBottom: 10 }}>
                <span className="label">Terms & Notes</span>
                <ol style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: "var(--muted)", lineHeight: 1.6 }}>
                  {notes
                    .split("\n")
                    .map((line) => line.trim())
                    .filter(Boolean)
                    .map((line, i) => (
                      <li key={i} style={{ marginBottom: 2 }}>{line}</li>
                    ))}
                </ol>
              </div>
            )}

            <div style={{ marginTop: 40, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
              <div style={{ fontSize: 12.5, color: "var(--muted)" }}>
                Thank you for considering {COMPANY.name}.<br />Your safety is our responsibility.
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ borderTop: "1.5px solid var(--line)", paddingTop: 6, width: 160, fontSize: 12.5, color: "var(--muted)" }}>
                  For {COMPANY.name}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}