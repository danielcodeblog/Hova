// HovaPay React Demo (Single-file app)
// File: App.jsx
// Purpose: Demo frontend showcasing HovaPay features from freelancer POV.
// How to run (quick):
// 1) Create a new Vite React app: `npm create vite@latest hovapay-demo -- --template react`
// 2) Replace src/App.jsx with this file, and src/main.jsx should import './App.css' and render <App />
// 3) Install dependencies: `npm install` (we only use React + dayjs)
// 4) Optional: install Tailwind or use the included basic CSS inlined below.

import React, { useState, useMemo } from 'react';
import dayjs from 'dayjs';

// --- Simple CSS fallback (paste into src/App.css or include in index.html) ---
// .hovapay { font-family: Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; }
// .card { background: white; border-radius: 12px; padding: 16px; box-shadow: 0 6px 18px rgba(20,20,30,0.06); }
// .muted { color: #6b7280; }
// .pill { padding: 6px 10px; border-radius: 999px; font-size: 12px; }

// -----------------------------
// Mock data & utilities
// -----------------------------
const mockProjects = [
  {
    id: 'p1',
    title: 'Landing page redesign',
    client: 'Acme Co',
    currency: 'USD',
    amount: 400,
    milestones: [
      { id: 'm1', title: 'Design', amount: 150, status: 'complete', due: '2025-08-05' },
      { id: 'm2', title: 'Dev', amount: 150, status: 'in-progress', due: '2025-08-12' },
      { id: 'm3', title: 'QA & Launch', amount: 100, status: 'pending', due: '2025-08-18' },
    ],
    lastPayment: { status: 'late', daysLate: 5 }
  },
  {
    id: 'p2',
    title: 'Explainer animation',
    client: 'Beta Labs',
    currency: 'NGN',
    amount: 200000,
    milestones: [ { id: 'm4', title: 'Storyboard', amount: 50000, status: 'complete', due: '2025-07-20' } ],
    lastPayment: { status: 'paid', daysLate: 0 }
  }
];

const currencies = {
  USD: { symbol: '$', rateToNGN: 1200 },
  EUR: { symbol: '€', rateToNGN: 1300 },
  GBP: { symbol: '£', rateToNGN: 1500 },
  NGN: { symbol: '₦', rateToNGN: 1 }
};

function formatAmount(amount, currency) {
  const symbol = currencies[currency]?.symbol || '';
  return `${symbol}${Number(amount).toLocaleString()}`;
}

// -----------------------------
// AI Mock Helpers (placeholders)
// -----------------------------
function aiSmartInvoice(project) {
  // Create an invoice from project milestones
  const invoice = {
    id: `INV-${Math.floor(Math.random()*9000)+1000}`,
    date: dayjs().format('YYYY-MM-DD'),
    due: dayjs().add(7, 'day').format('YYYY-MM-DD'),
    items: project.milestones.map(m => ({ desc: `${project.title} — ${m.title}`, amount: m.amount, currency: project.currency })),
    total: project.milestones.reduce((s,m)=>s+m.amount,0),
  };
  return invoice;
}

function aiPredictLatePayment(project) {
  // Simple heuristic: if last payment was late OR client name contains 'Acme' -> likely late
  const score = (project.lastPayment.status === 'late' ? 0.7 : 0.2) + (project.client.toLowerCase().includes('acme') ? 0.2 : 0);
  return { risk: Math.min(1, score), explanation: score > 0.5 ? 'History of late payments' : 'On-time historically' };
}

function aiDisputeAssistant(caseDetails) {
  // Returns recommended evidence & draft message
  return {
    recommendedEvidence: ['Contract/milestone checklist', 'Message thread showing sign-off', 'Proof of deliverable (URL)'],
    draft: `Hi ${caseDetails.client}, I attempted to resolve this directly. Based on the milestones and deliverables, I request release of funds for milestone ${caseDetails.milestoneId}. Attached: links to deliverables and sign-off messages.`
  };
}

// -----------------------------
// Components
// -----------------------------
function Header({ onCreateProject }){
  return (
    <header style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:16,marginBottom:16}}>
      <div>
        <h1 style={{margin:0}}>HovaPay — Freelancer Dashboard</h1>
        <div className="muted">Freelancer-first view • HovaVault • HovaAI</div>
      </div>
      <div style={{display:'flex',gap:8}}>
        <button className="pill card" onClick={onCreateProject}>+ New Project</button>
        <div className="card" style={{display:'flex',alignItems:'center',gap:8}}>
          <strong>Balance</strong>
          <div>₦{(250000).toLocaleString()}</div>
        </div>
      </div>
    </header>
  );
}

function ProjectCard({ project, onInvoice, onPredict, onOpenDispute }){
  const risk = aiPredictLatePayment(project);
  return (
    <div className="card" style={{marginBottom:12}}>
      <div style={{display:'flex',justifyContent:'space-between'}}>
        <div>
          <h3 style={{margin:'0 0 6px 0'}}>{project.title}</h3>
          <div className="muted">Client: {project.client} • {project.currency}</div>
        </div>
        <div style={{textAlign:'right'}}>
          <div style={{fontSize:18,fontWeight:700}}>{formatAmount(project.amount, project.currency)}</div>
          <div className="muted" style={{fontSize:12}}>Last payment: {project.lastPayment.status}</div>
        </div>
      </div>

      <div style={{display:'flex',gap:12,marginTop:12}}>
        <div style={{flex:1}}>
          <strong>Milestones</strong>
          <ul>
            {project.milestones.map(m=> (
              <li key={m.id}>{m.title} — {formatAmount(m.amount, project.currency)} — <span className="muted">{m.status} • due {m.due}</span></li>
            ))}
          </ul>
        </div>
        <div style={{width:220}}>
          <div style={{marginBottom:8}}><strong>AI Predictions</strong></div>
          <div className="card">Risk of late payment: {(risk.risk*100).toFixed(0)}%<div className="muted">{risk.explanation}</div></div>
          <div style={{display:'flex',gap:8,marginTop:8}}>
            <button className="pill" onClick={() => onInvoice(project)}>AI Invoice</button>
            <button className="pill" onClick={() => onPredict(project)}>Predict</button>
            <button className="pill" onClick={() => onOpenDispute(project)}>Dispute</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function InvoicePreview({ invoice }){
  if(!invoice) return null;
  return (
    <div className="card" style={{marginTop:12}}>
      <h4>Invoice {invoice.id}</h4>
      <div>Date: {invoice.date} • Due: {invoice.due}</div>
      <ul>
        {invoice.items.map((it,i)=> <li key={i}>{it.desc} — {formatAmount(it.amount, it.currency)}</li>)}
      </ul>
      <div style={{fontWeight:700}}>Total: {invoice.items.length ? formatAmount(invoice.total, invoice.items[0].currency) : '-'}</div>
      <div className="muted" style={{marginTop:8}}>Actions: Download • Send to Client • Add to HovaVault Escrow</div>
    </div>
  );
}

function DisputeAssistant({ project, onClose }){
  if(!project) return null;
  const ai = aiDisputeAssistant({ client: project.client, milestoneId: project.milestones[0]?.id });
  return (
    <div className="card" style={{marginTop:12}}>
      <h4>HovaAI — Dispute Assistant</h4>
      <div className="muted">For project: {project.title} • Client: {project.client}</div>
      <div style={{marginTop:8}}>
        <strong>Recommended Evidence</strong>
        <ul>{ai.recommendedEvidence.map((e,i)=>(<li key={i}>{e}</li>))}</ul>
      </div>
      <div style={{marginTop:8}}>
        <strong>Draft Message</strong>
        <div style={{whiteSpace:'pre-wrap',background:'#f8fafc',padding:10,borderRadius:8}}>{ai.draft}</div>
      </div>
      <div style={{display:'flex',gap:8,marginTop:12}}>
        <button className="pill" onClick={onClose}>Close</button>
        <button className="pill">Submit to HovaVault</button>
      </div>
    </div>
  );
}

// -----------------------------
// Main App
// -----------------------------
export default function App(){
  const [projects, setProjects] = useState(mockProjects);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [selectedProjectForDispute, setSelectedProjectForDispute] = useState(null);
  const [currencyView, setCurrencyView] = useState('NGN');

  const totals = useMemo(()=>{
    // Show total in selected currency (simple conversion)
    const sumNGN = projects.reduce((s,p)=> s + (p.currency === 'NGN' ? p.amount : p.amount * (currencies[p.currency].rateToNGN)), 0);
    const selectedRate = currencies[currencyView].rateToNGN;
    return { totalInSelected: sumNGN / selectedRate };
  },[projects, currencyView]);

  function handleCreateProject(){
    const newProject = { id: `p${Date.now()}`, title: 'New Project', client: 'New Client', currency: 'USD', amount: 100, milestones: [], lastPayment: { status:'pending', daysLate:0 } };
    setProjects(prev => [newProject, ...prev]);
  }

  function handleAIInvoice(project){
    const inv = aiSmartInvoice(project);
    setSelectedInvoice(inv);
  }

  function handlePredict(project){
    const prediction = aiPredictLatePayment(project);
    alert(`Payment risk: ${(prediction.risk*100).toFixed(0)}% — ${prediction.explanation}`);
  }

  function handleOpenDispute(project){
    setSelectedProjectForDispute(project);
  }

  return (
    <div className="hovapay" style={{padding:20,maxWidth:1100,margin:'0 auto'}}>
      <Header onCreateProject={handleCreateProject} />

      <div style={{display:'grid',gridTemplateColumns:'1fr 360px',gap:18}}>
        <main>
          <section className="card" style={{marginBottom:12}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <div>
                <h2 style={{margin:0}}>Projects</h2>
                <div className="muted">Manage milestones, payments, and HovaVault escrows</div>
              </div>
              <div style={{display:'flex',gap:8,alignItems:'center'}}>
                <label className="muted">View totals in</label>
                <select value={currencyView} onChange={e=>setCurrencyView(e.target.value)}>
                  {Object.keys(currencies).map(c=> <option key={c} value={c}>{c}</option>)}
                </select>
                <div className="card">Total: {formatAmount(totals.totalInSelected.toFixed(2), currencyView)}</div>
              </div>
            </div>
          </section>

          {projects.map(p=> (
            <ProjectCard key={p.id} project={p} onInvoice={handleAIInvoice} onPredict={handlePredict} onOpenDispute={handleOpenDispute} />
          ))}

          <InvoicePreview invoice={selectedInvoice} />
          <DisputeAssistant project={selectedProjectForDispute} onClose={()=>setSelectedProjectForDispute(null)} />

        </main>

        <aside>
          <div className="card" style={{marginBottom:12}}>
            <h3>HovaPay Features</h3>
            <ul>
              <li>HovaVault — Milestone Escrow</li>
              <li>HovaLink — Portfolio payment links</li>
              <li>HovaAI — Invoicing, dispute assistant, fraud detection</li>
              <li>HovaTrack — Milestone & income tracker</li>
            </ul>
          </div>

          <div className="card" style={{marginBottom:12}}>
            <h4>Finance Tools (Demo)</h4>
            <div className="muted">Invoice templates, tax calc, and budget saving goals.</div>
            <div style={{marginTop:8}}>
              <div><strong>Tax calc (est.)</strong></div>
              <div className="muted">Assumes flat 10% tax on USD earnings</div>
              <div style={{marginTop:8}}>Est. tax due: {formatAmount((projects.reduce((s,p)=> s + (p.currency==='USD'?p.amount:0),0)*0.1).toFixed(2),'USD')}</div>
            </div>
          </div>

          <div className="card">
            <h4>Innovations</h4>
            <ol>
              <li>AI Smart Invoice</li>
              <li>Payment Prediction</li>
              <li>AI Client Chatbot</li>
              <li>AI Fraud Detection</li>
              <li>Instant Withdrawals</li>
            </ol>
          </div>
        </aside>
      </div>

      <footer style={{marginTop:24,textAlign:'center'}} className="muted">HovaPay demo • Feature names: HovaVault, HovaLink, HovaAI, HovaTrack</footer>

    </div>
  );
}

/* --- README (paste into your project root) ---
# HovaPay Demo (React)

This is a single-file React demo showing a freelancer-focused dashboard and features inspired by Paystack pain points and HovaPay solutions. It is intentionally front-end only — AI features are mocked locally.

## Quick start
1. `npm create vite@latest hovapay-demo -- --template react`
2. `cd hovapay-demo`
3. Replace `src/App.jsx` with this file content, and install dayjs: `npm i dayjs`
4. `npm run dev`

## What this demo includes
- Freelancer dashboard with projects & milestones
- Multi-currency totals (mock rates)
- AI mock features: invoice generation, payment prediction, dispute assistant
- Hova product names included: HovaVault, HovaLink, HovaAI, HovaTrack

## To extend
- Wire to a backend (Node/Express + DB) for persistence
- Replace AI mocks with calls to an LLM for real drafts/predictions
- Add payments integration and escrow flows
- Add authentication, settings, and i18n
*/
