"use client";

import { useState, useEffect, useRef } from "react";

const CALENDLY = "https://calendly.com/gabriel-keystonesystems/30min";

const C = {
  accent: "#e94560", accentHover: "#d63a54", accentLight: "#fef2f4", accentBorder: "#fcd5dc",
  bg: "#ffffff", bgOff: "#f7f7fa", dark: "#111118", text: "#1a1a2e",
  muted: "#5c5c6e", mutedLight: "#8a8a9a", border: "#e8e8ee",
  greenBg: "#f0faf4", greenBorder: "#c6ecd4", green: "#1a8a4a", greenDark: "#16643a",
  redBg: "#fef2f4", red: "#c23152",
  warmBg: "#faf8f5", warmBorder: "#e8e0d4",
};

function useReveal() {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true); }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return { ref, v };
}
const rs = (v, d = 0) => ({ opacity: v ? 1 : 0, transform: v ? "translateY(0)" : "translateY(24px)", transition: `all 0.65s cubic-bezier(0.25,0.46,0.45,0.94) ${d}s` });

const TABS = {
  cutting: {
    headline: "Your Office Is the Ceiling on Your Growth",
    items: [
      {
        title: "Never show up with the wrong rig again",
        reality: "Your office takes a call, misses one detail (diameter, post-tension, overhead) and the operator shows up with the wrong rig. Wasted trip. Burned GC relationship.",
        ansley: "Every call runs through a structured spec tree. Diameter, depth, material, direction, GPR. Nothing gets missed. A complete, dispatch-ready job card hits your phone in seconds.",
      },
      {
        title: "Know exactly which GCs drive your revenue",
        reality: "Your top GCs drive most of your revenue, but you don\u2019t know which ones. When a key GC goes quiet, nobody notices until the numbers drop.",
        ansley: "Every call is logged by company, contact, job, and value. You see which GCs are your top 10, which are growing, and which haven\u2019t called in 30 days. Before you lose them.",
      },
      {
        title: "Catch GPR requirements before dispatch",
        reality: "A job needs GPR before the operator can cut. Nobody tracked it. Your guy shows up to an unscanned slab. He can\u2019t cut. The GC is furious.",
        ansley: "Any call mentioning post-tension or unknown rebar gets flagged automatically. The job card says \u201CGPR required. Do not dispatch without scan clearance.\u201D No more blind arrivals.",
      },
      {
        title: "Scale your trucks without scaling your office",
        reality: "Your office staff handles 30+ calls a day. Adding trucks means adding headcount. New hires take months to learn what to ask. The office is your bottleneck.",
        ansley: "Ansley handles 60-70% of your routine intake. Your team focuses on dispatch, scheduling, and relationships. You add trucks without adding office staff.",
      },
      {
        title: "Never lose a job to voicemail",
        reality: "A GC calls at 6am Saturday. He needs you on site Monday at 7. Your voicemail doesn\u2019t close deals. He calls the next company on his list.",
        ansley: "24/7 coverage. Ansley answers, captures full specs, and escalates emergencies to your cell. The GC gets a response, not a voicemail.",
      },
    ],
  },
  pouring: {
    headline: "Weather Days Shouldn\u2019t Shut Down Your Office Too",
    items: [
      {
        title: "Handle weather day call floods automatically",
        reality: "Rain in the forecast. Every customer, GC, and ready-mix supplier calls to ask \u201Care we still on?\u201D You\u2019re fielding 30 calls while trying to reschedule 8 crews.",
        ansley: "Ansley handles the surge. Confirms or reschedules based on your rules. Sends batch texts to affected customers. You focus on the actual schedule, not the phone.",
      },
      {
        title: "Sync your crews and your concrete deliveries",
        reality: "The ready-mix truck shows up early and the crew isn\u2019t ready. Or it shows up late and the crew\u2019s been idle for an hour at $50+/head. One bad delivery cascades across your whole day.",
        ansley: "Ansley confirms delivery windows, texts your crew lead when the truck\u2019s dispatched, and fields the calls when timing shifts. Your dispatcher manages the schedule, not 30 phone calls.",
      },
      {
        title: "Confirm site readiness before the truck rolls",
        reality: "Your crew shows up to pour. The plumber didn\u2019t finish roughing in. Nobody confirmed the site was ready. The ready-mix truck is 20 minutes out. You\u2019re eating $2,000+ in wasted labor.",
        ansley: "Ansley texts the GC 24 hours before the pour: \u201CCan you confirm site is ready? Plumbing done, forms inspected, access clear?\u201D If the site\u2019s not ready, you know before the truck rolls.",
      },
      {
        title: "Get accurate yardage on every call",
        reality: "The driveway needs 4.5 yards. The plant charges a short-load fee. Your estimator guessed wrong and you need a partial load at $300. On a $5,000 job with $1,000 profit, one mistake wipes your margin.",
        ansley: "Ansley captures square footage, thickness, and reinforcement on every call. Volume gets calculated correctly from the start. Standard residential jobs get estimated without the owner touching them.",
      },
      {
        title: "Eliminate post-pour callback interruptions",
        reality: "\u201CCan I walk on it yet?\u201D \u201CCan I park on it?\u201D \u201CIt rained last night. Is it ruined?\u201D Every residential pour generates 3 calls that interrupt your day with questions Google could answer.",
        ansley: "Automated post-pour texts on a schedule. Day 1: don\u2019t walk. Day 3: light foot traffic OK. Day 7: vehicles in 3 more days. Day 30: fully cured. Kills 80% of those callbacks.",
      },
    ],
  },
  finishing: {
    headline: "Stop Driving to Quotes That Were Never Going to Close",
    items: [
      {
        title: "Stop driving to quotes that won\u2019t close",
        reality: "You drive 45 minutes to a site visit. Measure, consult, discuss patterns and colors. Then the homeowner ghosts when they see the quote. They thought stamped concrete was $3/sqft. It\u2019s $15.",
        ansley: "Ansley pre-qualifies every lead on the phone. Captures scope, finish type, and budget range before you drive anywhere. You only visit sites that are actually going to close.",
      },
      {
        title: "Protect yourself from color and scope disputes",
        reality: "\u201CThe color isn\u2019t what I expected.\u201D You don\u2019t see the final result until the next day after rinsing. Now a $15K payment is frozen while you manage a dispute instead of doing the next job.",
        ansley: "Ansley records the initial call and texts the customer a summary of what they described: finish type, color, pattern, scope. A timestamped record of what was agreed to before any work starts.",
      },
      {
        title: "Follow up on every quote automatically",
        reality: "You sent a quote three weeks ago. The homeowner said \u201Clet me think about it.\u201D You never followed up. They went with the contractor who texted them a week later.",
        ansley: "Automated follow-up at 3 days, 7 days, and 14 days. \u201CWe have availability opening up. Want to lock it in?\u201D Persistent, personalized, hands-free. Close rate goes up 30-50%.",
      },
      {
        title: "Turn one-time jobs into recurring revenue",
        reality: "You sealed a patio two years ago. It\u2019s due for a reseal. $800 job, easy money. But you don\u2019t track past jobs. The customer forgets. The revenue disappears.",
        ansley: "Every completed job is logged with finish type and date. Ansley texts the customer 18-24 months later: \u201CYour patio\u2019s probably due for a reseal. Want us to schedule it?\u201D One-time jobs become recurring revenue.",
      },
      {
        title: "Screen and qualify leads before you talk to them",
        reality: "Homeowners call with no idea what they want. \u201CWhat\u2019s the difference between stamped and stained?\u201D Every call is a 15-minute consultation before you even know if they\u2019re a real lead.",
        ansley: "Ansley walks them through the basics. Explains finish types, gives ballpark pricing, sets expectations. You get a qualified lead summary with scope, budget, and timeline. Not a cold call from someone still browsing Pinterest.",
      },
    ],
  },
};

const FEATURES = [
  { title: "Automated payment links", desc: "Customer gets a text with a tap-to-pay link. No checks, no \u201CI\u2019ll mail it.\u201D" },
  { title: "Invoice generation", desc: "Job complete, invoice generated from the quote, sent automatically." },
  { title: "Payment reminders", desc: "15, 30, 45 days. Automatic. You stop spending Sunday night doing invoicing." },
  { title: "24/7/365 call coverage", desc: "Nights, weekends, holidays. A real conversation, not a voicemail." },
  { title: "Call recordings and summaries", desc: "Every call logged and transcribed. Review any call in 30 seconds." },
  { title: "Customer database", desc: "Every caller, job, quote, and payment. Searchable. Permanent." },
];

const STATS = [
  { n: "27%", l: "of calls to contractors go unanswered." },
  { n: "85%", l: "of those callers never call back. They call your competitor." },
  { n: "80%", l: "of callers who hit voicemail don\u2019t leave a message." },
  { n: "$126K", l: "average revenue lost per year to unanswered calls." },
  { n: "51-83 days", l: "how long the average contractor waits to get paid." },
  { n: "7+ hrs/wk", l: "time spent chasing late payments." },
];

export default function Page() {
  const [scrollY, setScrollY] = useState(0);
  const [heroVis, setHeroVis] = useState(false);
  const [activeTab, setActiveTab] = useState("cutting");

  useEffect(() => { setHeroVis(true); const h = () => setScrollY(window.scrollY); window.addEventListener("scroll", h, { passive: true }); return () => window.removeEventListener("scroll", h); }, []);

  const r1 = useReveal(), r2 = useReveal(), r3 = useReveal(), r4 = useReveal(), r5 = useReveal();

  const tab = TABS[activeTab];

  return (<>
    <style jsx global>{`
      @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800&family=Space+Mono:wght@400;700&display=swap');
      *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
      html{scroll-behavior:smooth;-webkit-font-smoothing:antialiased}
      body{background:${C.bg};color:${C.text};font-family:'DM Sans',sans-serif;overflow-x:hidden}
      ::selection{background:${C.accent};color:white}a{color:inherit;text-decoration:none}
      .cta-p{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:${C.accent};color:white;padding:18px 40px;font-size:16px;font-weight:600;font-family:'DM Sans',sans-serif;border:none;border-radius:8px;cursor:pointer;text-decoration:none;transition:all .3s ease}
      .cta-p:hover{background:${C.accentHover};transform:translateY(-2px);box-shadow:0 8px 32px rgba(233,69,96,.25)}
      .mono{font-family:'Space Mono',monospace}
      .sec{max-width:1060px;margin:0 auto;padding:96px 28px}
      .sec-t{max-width:820px;margin:0 auto;padding:96px 28px}
      @media(max-width:900px){.g3{grid-template-columns:1fr!important}.g2{grid-template-columns:1fr!important}.sec,.sec-t{padding:56px 20px}.hm{display:none!important}.stat-grid{grid-template-columns:1fr 1fr!important}.pair-row{flex-direction:column!important}}
      @media(max-width:600px){.hero-h{font-size:32px!important}.stat-grid{grid-template-columns:1fr!important}}
    `}</style>

    {/* NAV */}
    <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:1000,background:scrollY>50?"rgba(255,255,255,.97)":"transparent",backdropFilter:scrollY>50?"blur(16px)":"none",borderBottom:scrollY>50?`1px solid ${C.border}`:"1px solid transparent",transition:"all .35s ease",padding:"0 28px"}}>
      <div style={{maxWidth:1060,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center",height:64}}>
        <div style={{display:"flex",alignItems:"center",gap:9}}>
          <div style={{width:30,height:30,background:C.accent,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{color:"white",fontWeight:800,fontSize:15}}>A</span></div>
          <div style={{display:"flex",flexDirection:"column",lineHeight:1.1}}>
            <span style={{fontWeight:700,fontSize:19,letterSpacing:"-.5px",color:C.dark}}>ansley</span>
            <span style={{fontSize:10,color:C.mutedLight,letterSpacing:".3px"}}>by Keystone Systems</span>
          </div>
        </div>
        <a href={CALENDLY} className="cta-p" style={{padding:"9px 22px",fontSize:13}}>Book a Free Audit</a>
      </div>
    </nav>

    {/* HERO */}
    <section style={{paddingTop:120,paddingBottom:0,background:`linear-gradient(180deg, ${C.bgOff} 0%, ${C.bg} 100%)`}}>
      <div style={{maxWidth:1060,margin:"0 auto",padding:"0 28px"}}>
        <h1 className="hero-h" style={{...rs(heroVis,.15),fontSize:"clamp(34px,5vw,54px)",fontWeight:800,lineHeight:1.12,letterSpacing:"-2px",maxWidth:720,marginBottom:20,color:C.dark}}>
          Your Office Can&apos;t Keep Up With Your Trucks
        </h1>

        <p style={{...rs(heroVis,.28),fontSize:"clamp(15px,1.6vw,17px)",color:C.muted,lineHeight:1.75,maxWidth:600,marginBottom:32}}>
          Ansley is the AI back office for concrete contractors. We handle calls, quoting, invoicing, and collections so your team focuses on what actually makes money.
        </p>

        <div style={{...rs(heroVis,.4),marginBottom:16}}>
          <a href={CALENDLY} className="cta-p" style={{fontSize:16,padding:"18px 40px"}}>
            Book a Free Audit &rarr;
          </a>
        </div>
      </div>
    </section>

    {/* TRUST BAR */}
    <section style={{background:C.bg,borderBottom:`1px solid ${C.border}`,padding:"24px 28px"}}>
      <div style={{maxWidth:1060,margin:"0 auto",display:"flex",justifyContent:"center",alignItems:"center"}}>
        <span style={{fontSize:14,color:C.muted,textAlign:"center"}}>
          Built exclusively for concrete contractors: cutting, pouring, and finishing.
        </span>
      </div>
    </section>

    {/* PICK YOUR TRADE */}
    <section ref={r1.ref}>
      <div className="sec">
        <div style={{...rs(r1.v),textAlign:"center",marginBottom:40}}>
          <h2 style={{fontSize:"clamp(26px,3.5vw,38px)",fontWeight:700,letterSpacing:"-1.5px",color:C.dark,marginBottom:10}}>
            Pick Your Trade
          </h2>
        </div>

        {/* Tabs */}
        <div style={{...rs(r1.v,.1),display:"flex",justifyContent:"center",gap:8,marginBottom:40,flexWrap:"wrap"}}>
          {[
            { key: "cutting", label: "Cutting" },
            { key: "pouring", label: "Pouring" },
            { key: "finishing", label: "Finishing" },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              style={{
                padding: "12px 32px",
                fontSize: 15,
                fontWeight: 600,
                fontFamily: "'DM Sans',sans-serif",
                border: activeTab === t.key ? `2px solid ${C.accent}` : `1.5px solid ${C.border}`,
                borderRadius: 8,
                background: activeTab === t.key ? C.accentLight : C.bg,
                color: activeTab === t.key ? C.accent : C.muted,
                cursor: "pointer",
                transition: "all .25s ease",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab headline */}
        <div style={{textAlign:"center",marginBottom:36}}>
          <h3 style={{fontSize:"clamp(20px,2.5vw,28px)",fontWeight:700,letterSpacing:"-1px",color:C.dark}}>
            {tab.headline}
          </h3>
        </div>

        {/* Pain/Solution pairs */}
        <div style={{display:"flex",flexDirection:"column",gap:20}}>
          {tab.items.map((item, i) => (
            <div key={`${activeTab}-${i}`}>
              {/* One-liner title */}
              <div style={{marginBottom:8,paddingLeft:4}}>
                <span style={{fontSize:15,fontWeight:700,color:C.dark}}>{item.title}</span>
              </div>
              <div className="pair-row" style={{
                display:"flex",gap:0,borderRadius:12,overflow:"hidden",
                border:`1px solid ${C.border}`,boxShadow:"0 1px 6px rgba(0,0,0,.03)",
              }}>
                {/* Current Reality */}
                <div style={{
                  flex:1,padding:"24px 28px",
                  background:C.bgOff,
                  borderRight:`1px solid ${C.border}`,
                }}>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
                    <span className="mono" style={{fontSize:11,fontWeight:700,letterSpacing:"1px",textTransform:"uppercase",color:C.mutedLight}}>Current Reality</span>
                  </div>
                  <p style={{fontSize:14,color:C.muted,lineHeight:1.7}}>{item.reality}</p>
                </div>
                {/* With Ansley */}
                <div style={{
                  flex:1,padding:"24px 28px",
                  background:C.bg,
                }}>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
                    <span className="mono" style={{fontSize:11,fontWeight:700,letterSpacing:"1px",textTransform:"uppercase",color:C.accent}}>With Ansley</span>
                  </div>
                  <p style={{fontSize:14,color:C.text,lineHeight:1.7}}>{item.ansley}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* WHAT ELSE ANSLEY HANDLES */}
    <section ref={r2.ref} style={{background:C.bgOff,borderTop:`1px solid ${C.border}`,borderBottom:`1px solid ${C.border}`}}>
      <div className="sec">
        <div style={{...rs(r2.v),textAlign:"center",marginBottom:48}}>
          <h2 style={{fontSize:"clamp(26px,3.5vw,38px)",fontWeight:700,letterSpacing:"-1.5px",color:C.dark}}>
            Here&apos;s What Else Ansley Handles
          </h2>
        </div>

        <div className="g2" style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:14,maxWidth:860,margin:"0 auto"}}>
          {FEATURES.map((f, i) => (
            <div key={i} style={{
              ...rs(r2.v, .05 + i * .06),
              display:"flex",alignItems:"flex-start",gap:14,
              padding:"22px 24px",
              background:C.bg,border:`1px solid ${C.border}`,borderRadius:10,
              boxShadow:"0 1px 4px rgba(0,0,0,.02)",
            }}>
              <span style={{color:C.accent,fontSize:16,fontWeight:700,flexShrink:0,marginTop:1}}>&#10003;</span>
              <div>
                <div style={{fontSize:15,fontWeight:700,color:C.dark,marginBottom:4}}>{f.title}</div>
                <p style={{fontSize:13,color:C.muted,lineHeight:1.6}}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* HOW WE WORK */}
    <section ref={r3.ref}>
      <div className="sec-t" style={{textAlign:"center"}}>
        <div style={rs(r3.v)}>
          <h2 style={{fontSize:"clamp(26px,3.5vw,38px)",fontWeight:700,letterSpacing:"-1.5px",color:C.dark,marginBottom:8}}>
            Audit. Build. Run.
          </h2>
          <p style={{fontSize:15,color:C.muted,maxWidth:500,margin:"0 auto 40px"}}>
            Not a SaaS tool. A full-service AI operations partner.
          </p>
        </div>
        <div className="g3" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,textAlign:"left"}}>
          {[
            {
              step: "1",
              title: "Audit",
              timeline: "1-2 Weeks",
              desc: "We map your call flow, quote pipeline, invoicing, and collections. We show you exactly where you\u2019re leaking revenue and what it\u2019s costing you.",
            },
            {
              step: "2",
              title: "Build",
              timeline: "4-8 Weeks",
              desc: "We deploy your custom AI workflows: receptionist, spec capture, quoting, invoicing, payment links, follow-ups. Configured to your pricing, your terminology, your team. Not a template.",
            },
            {
              step: "3",
              title: "Run",
              timeline: "Monthly",
              desc: "We operate your AI systems on an ongoing basis. Optimization, reporting, continuous improvement. Monthly report showing calls handled, quotes sent, revenue collected, and trends.",
            },
          ].map((s, i) => (
            <div key={i} style={{
              ...rs(r3.v, .1 + i * .1),
              background:C.bg,border:`1px solid ${C.border}`,borderRadius:12,padding:"32px 24px",
              boxShadow:"0 2px 8px rgba(0,0,0,.04)",position:"relative",overflow:"hidden",
            }}>
              <div style={{
                position:"absolute",top:16,right:16,
                width:40,height:40,borderRadius:20,
                background:C.accentLight,
                display:"flex",alignItems:"center",justifyContent:"center",
              }}>
                <span className="mono" style={{fontSize:18,fontWeight:700,color:C.accent}}>{s.step}</span>
              </div>
              <h3 style={{fontSize:20,fontWeight:700,marginBottom:4,color:C.dark}}>{s.title}</h3>
              <span className="mono" style={{fontSize:11,fontWeight:700,color:C.accent,letterSpacing:"1px",textTransform:"uppercase"}}>{s.timeline}</span>
              <p style={{fontSize:14,color:C.muted,lineHeight:1.7,marginTop:14}}>{s.desc}</p>
            </div>
          ))}
        </div>

        <div style={{marginTop:44}}>
          <a href={CALENDLY} className="cta-p">Book a Free Audit &rarr;</a>
        </div>
      </div>
    </section>

    {/* THE NUMBERS */}
    <section ref={r4.ref} style={{background:C.dark}}>
      <div className="sec" style={{paddingTop:72,paddingBottom:72}}>
        <div style={{...rs(r4.v),textAlign:"center",marginBottom:48}}>
          <h2 style={{fontSize:"clamp(26px,3.5vw,38px)",fontWeight:700,letterSpacing:"-1.5px",color:"white"}}>
            The Numbers
          </h2>
        </div>
        <div className="stat-grid" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:20,maxWidth:900,margin:"0 auto"}}>
          {STATS.map((st, i) => (
            <div key={i} style={{
              ...rs(r4.v, i * .08),
              textAlign:"center",padding:"28px 20px",
              borderRadius:12,
              background:"rgba(255,255,255,.05)",
              border:"1px solid rgba(255,255,255,.08)",
            }}>
              <div className="mono" style={{fontSize:"clamp(28px,3.5vw,42px)",fontWeight:700,color:C.accent,marginBottom:8,letterSpacing:"-1px"}}>{st.n}</div>
              <div style={{fontSize:14,lineHeight:1.5,color:"rgba(255,255,255,.55)"}}>{st.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* FINAL CTA */}
    <section style={{background:C.bgOff,borderTop:`1px solid ${C.border}`,padding:"80px 28px",textAlign:"center"}}>
      <div style={{maxWidth:640,margin:"0 auto"}}>
        <h2 style={{fontSize:"clamp(28px,4vw,44px)",fontWeight:800,letterSpacing:"-2px",color:C.dark,marginBottom:16}}>
          Your Office Can&apos;t Keep Up With Your Trucks
        </h2>
        <p style={{fontSize:17,color:C.muted,lineHeight:1.7,marginBottom:32}}>
          Book a free audit. We&apos;ll show you exactly where you&apos;re leaking revenue and what it&apos;s costing you.
        </p>
        <a href={CALENDLY} className="cta-p" style={{fontSize:17,padding:"20px 48px"}}>Book a Free Audit &rarr;</a>
      </div>
    </section>

    {/* FOOTER */}
    <footer style={{borderTop:`1px solid ${C.border}`,padding:"36px 28px",background:C.bg}}>
      <div style={{maxWidth:1060,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:16}}>
        <div>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
            <div style={{width:24,height:24,background:C.accent,borderRadius:5,display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{color:"white",fontWeight:800,fontSize:12}}>A</span></div>
            <span style={{fontWeight:600,fontSize:15,color:C.dark}}>ansley</span>
            <span style={{fontSize:12,color:C.mutedLight,marginLeft:2}}>by Keystone Systems</span>
          </div>
          <p style={{fontSize:12,color:C.mutedLight,marginTop:4}}>The AI back office for concrete contractors.</p>
        </div>
        <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:6}}>
          <div style={{display:"flex",gap:24,alignItems:"center"}}>
            <a href="mailto:hello@getansley.com" style={{fontSize:13,color:C.muted}}>hello@getansley.com</a>
            <a href={CALENDLY} style={{fontSize:13,color:C.accent,fontWeight:600}}>Book a Free Audit</a>
          </div>
          <span style={{fontSize:11,color:C.mutedLight}}>&copy; 2026 Keystone Systems</span>
        </div>
      </div>
    </footer>
  </>);
}
