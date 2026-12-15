import { useState, useRef, useCallback } from "react";
import { Plus, CheckCircle2, BookPlus } from "lucide-react";
import Modal from "./Modal";
import BatchRowInput from "./BatchRowInput";
import { uid } from "../lib/helpers";

// "Add Chapter" inside an existing batch.
// Lets a teacher add one or many chapters to the SAME batch, without creating a new batch.
// `existingNames` = chapter names already in this batch (used to block accidental duplicates).
export default function AddChaptersModal({batchCode,existingNames=[],onSave,onClose,subject,masterChapters}) {
  const [rows,setRows]=useState(()=>[{id:uid(),name:"",hours:""}]);
  const [error,setError]=useState("");
  const [saving,setSaving]=useState(false);
  const rowDataRef=useRef({});

  const addRow=()=>{
    const id=uid();
    rowDataRef.current[id]={name:"",hours:""};
    setRows(prev=>[...prev,{id,name:"",hours:""}]);
  };
  const removeRow=id=>{
    delete rowDataRef.current[id];
    setRows(prev=>prev.filter(r=>r.id!==id));
  };
  const onNameChange=useCallback((id,val)=>{
    if(!rowDataRef.current[id]) rowDataRef.current[id]={name:"",hours:""};
    rowDataRef.current[id].name=val;
  },[]);
  const onHoursChange=useCallback((id,val)=>{
    if(!rowDataRef.current[id]) rowDataRef.current[id]={name:"",hours:""};
    rowDataRef.current[id].hours=val;
  },[]);

  const handleSave=async()=>{
    if(saving) return;
    const valid=rows
      .map(r=>rowDataRef.current[r.id]||{name:"",hours:""})
      .filter(r=>r.name.trim()&&parseFloat(r.hours)>0);
    if(valid.length===0){ setError("Enter at least one chapter name with its allotted hours."); return; }
    // Block duplicates (already in this batch, or typed twice here)
    const seen=new Set(existingNames.map(n=>n.trim().toLowerCase()));
    for(const r of valid){
      const key=r.name.trim().toLowerCase();
      if(seen.has(key)){ setError(`"${r.name.trim()}" is already in batch ${batchCode}.`); return; }
      seen.add(key);
    }
    setError("");
    setSaving(true);
    try{ await onSave(valid); }
    finally{ setSaving(false); }
  };

  return(
    <Modal title={<span style={{display:"flex",alignItems:"center",gap:8}}><BookPlus size={17}/> Add Chapters to {batchCode}</span>} onClose={onClose}>
      <div style={{fontSize:12,color:"#64748b",fontWeight:600,marginBottom:14,lineHeight:1.5}}>
        These chapters will be added to <b style={{color:"#4338ca"}}>{batchCode}</b>. Your existing chapters and hours are not changed.
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:12}}>
        {rows.map((row,i)=>(
          <BatchRowInput key={row.id} rowId={row.id} initialName={row.name} initialHours={row.hours}
            onNameChange={onNameChange} onHoursChange={onHoursChange} onRemove={removeRow}
            showRemove={rows.length>1} subject={subject} masterChapters={masterChapters} index={i}/>
        ))}
      </div>
      <button onClick={addRow} style={{width:"100%",padding:"10px",background:"#eef2ff",color:"#6366f1",border:"2px dashed #c7d2fe",borderRadius:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit",fontSize:14,marginBottom:14}}>
        <span style={{display:"flex",alignItems:"center",justifyContent:"center",gap:6}}><Plus size={15}/> Add Another Chapter</span>
      </button>
      {error&&<div style={{background:"#fef2f2",border:"1.5px solid #fecaca",color:"#b91c1c",borderRadius:10,padding:"9px 12px",fontSize:12,fontWeight:700,marginBottom:12}}>{error}</div>}
      <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
        <button onClick={onClose} style={{background:"#f1f5f9",color:"#475569",border:"none",borderRadius:12,padding:"11px 22px",fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Cancel</button>
        <button onClick={handleSave} disabled={saving} style={{background:"linear-gradient(135deg,#6366f1,#4338ca)",color:"#fff",border:"none",borderRadius:12,padding:"11px 22px",fontWeight:700,cursor:saving?"default":"pointer",opacity:saving?.7:1,fontFamily:"inherit",boxShadow:"0 4px 14px rgba(99,102,241,.3)"}}>
          <span style={{display:"flex",alignItems:"center",gap:6}}><CheckCircle2 size={15}/> {saving?"Saving…":"Add to Batch"}</span>
        </button>
      </div>
    </Modal>
  );
}
