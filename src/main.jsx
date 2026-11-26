import './closing-sections.css';
import FounderSection from './FounderSection';
import './engineering-section.css';
import fumindLogo from './assets/fumind-logo.png';
import smartSystemsHubLogo from './assets/smart-systems-hub.png';
import smartSystemsHubDarkLogo from './assets/smart-systems-hub-dark.png';
import rwthAachenLogo from './assets/rwth-aachen.png';
import rwthAachenDarkLogo from './assets/rwth-aachen-dark.png';
import deHubLogo from './assets/de-hub.png';
import deHubDarkLogo from './assets/de-hub-dark.png';
import poweredByAwsLogo from './assets/powered-by-aws.png';
import poweredByAwsDarkLogo from './assets/powered-by-aws-dark.png';
import UsecaseDemo from './UsecaseDemo';
import HarmonizerDemo from './HarmonizerDemo';
import WorkflowScene from './WorkflowScene';
import React, {useState, useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {motion, MotionConfig} from 'motion/react';
import {Sun, Moon, ArrowUpRight, ArrowRight, ArrowDown, Diamond, Database, Network, ChartNoAxesCombined, Sparkles, Factory, Layers, ScanLine, Check, Menu, X, Plus, Minus, FlaskConical, ShieldCheck, Lock} from 'lucide-react';
import './style.css';
import FactoryScene from './FactoryScene';
import {Architecture, SemanticMap, InvestigationMap, MiniScene, FusionEmblem, ProductOrbit, ThinkingGraphic} from './Graphics';
import './original-layout.css';
import ConvergingFlow from './ConvergingFlow';
import {FooterBackdrop, FuMindEmblem} from './FooterBlueprint';
import {VisualizerDemo, InsightsDemo} from './CapabilityDemos';
import PlatformBento from './PlatformBento';
import StickyUsecaseCarousel from './StickyUsecaseCarousel';
import WorkflowMemoryStory from './WorkflowMemoryStory';
import {ProductSuiteTabs} from './ProductSuite';
import Header from './Header';
import ProductPage from './ProductPage';
import { CALENDLY_URL, openCalendlyPopup, prefetchCalendly } from './calendly';
import './themes.css';
import './sections-upgrade.css';
import './typography-scale.css';
import './fusion-sovereignty.css';

const capabilities=[
 {name:'Data Harmonizer',eyebrow:'A common language for your factory',title:'Different systems.\nShared meaning.',description:'Connect fragmented data with the engineering context that gives it meaning. Review mappings and build a trusted operational foundation.',points:['Confidence-guided mapping suggestions','Human review and approvals','Provenance and quality metadata'],icon:Database},
 {name:'Data Visualizer',eyebrow:'See the relationships that matter',title:'Your operations.\nIn perspective.',description:'Explore manufacturing performance through connected views. Move from an overview to the source context behind each signal.',points:['Traceable trends and KPIs','Comparisons across production context','Connected views and drill-downs'],icon:ChartNoAxesCombined},
 {name:'AI Insights',eyebrow:'From questions to investigation',title:'Ask better questions.\nFind deeper insight.',description:'Investigate operational questions with evidence-linked AI insights. Bring data and manufacturing knowledge into the same conversation.',points:['Evidence-linked investigation','Context-aware hypotheses','Human expertise in the loop'],icon:Sparkles}
];

function Reveal({children,className=''}){return <motion.div className={className} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.65}}>{children}</motion.div>}
function Brand({onNavigate}){return <a className="brand" href="#home" onClick={(e)=>{if(onNavigate){e.preventDefault();onNavigate('home');}}} aria-label="FuMind home"><img className="brand-logo" src={fumindLogo} alt="" width="28" height="28"/>FuMind<span>.</span></a>}
function Diagram({mode=0}){return <div className="diagram"><div className="window-bar"><span><i/><i/><i/></span><span>FUSION / {capabilities[mode].name.toUpperCase()}</span><small><b className="status"/> CONCEPT VIEW</small></div>{mode===0?<HarmonizerDemo/>:mode===1?<VisualizerDemo/>:<InsightsDemo/>}<div className="diagram-note">Illustrative system view · Not live product or customer data</div></div>}

const cases=[
 {name:'Quality & scrap',label:'QUALITY INTELLIGENCE / SCENARIO 01',title:'Why has scrap increased on Line 5?',body:'Investigate quality measurements alongside shifts, production orders, equipment events, and maintenance history to see where the change is concentrated.',steps:[['Connect the signals','Inspection + MES + machine + maintenance'],['Surface a pattern','Compare affected variants, shifts and events'],['Validate the hypothesis','Review evidence before concluding cause']]},
 {name:'Production performance',label:'PRODUCTION INTELLIGENCE / SCENARIO 02',title:'What changed between these shifts?',body:'Compare production performance alongside orders, machine events, and operating conditions to understand where differences emerge.',steps:[['Connect the context','Production orders + shifts + equipment'],['Compare the conditions','Explore differences across shifts and batches'],['Validate the explanation','Review source evidence with the production team']]},
 {name:'Maintenance context',label:'OPERATIONAL INTELLIGENCE / SCENARIO 03',title:'What happened before the interruption?',body:'Bring equipment signals, maintenance records, and production events together to explore the sequence leading to an interruption.',steps:[['Build the timeline','Machine events + work orders + production'],['Explore related events','Look at the operational context around the stop'],['Identify the next check','Verify conditions before drawing conclusions']]}
];

function Tabs({items,value,onChange,prefix,label}){return <div className="tabs" role="tablist" aria-label={label}>{items.map((c,i)=><button key={c.name} role="tab" id={`${prefix}-tab-${i}`} aria-controls={`${prefix}-panel`} aria-selected={value===i} tabIndex={value===i?0:-1} onClick={()=>onChange(i)} onKeyDown={e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?items.length-1:(i+(e.key==='ArrowRight'?1:items.length-1))%items.length;onChange(next);document.getElementById(`${prefix}-tab-${next}`).focus()}}}><span>0{i+1}</span>{c.name}<ArrowUpRight size={15}/></button>)}</div>}
function SectionHeading({number,label,title,children}){return <><div className="eyebrow">{number} / {label}</div><div className="section-heading"><h2>{title}</h2><div className="heading-description">{children}</div></div></>}
function SectionFoot({children,href='#contact',link='Explore the Fusion platform',onClick}){return <div className="section-foot"><div>{children}</div>{link?<a href={href} onClick={onClick}>{link}<ArrowUpRight size={13}/></a>:null}</div>}

function getRouteFromLocation() {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash || '';
  if (hash.startsWith('#/solution/') || hash.startsWith('#solution-')) {
    const id = hash.replace(/^#\/?solution-?/, '').replace(/^\//, '').toLowerCase();
    if (['orbit', 'edgeiot'].includes(id)) {
      return `solution-${id}`;
    }
  }
  const path = window.location.pathname || '';
  if (path.startsWith('/solution/') || path.startsWith('/solutions/')) {
    const parts = path.split('/');
    const id = (parts[2] || '').toLowerCase();
    if (['orbit', 'edgeiot'].includes(id)) {
      return `solution-${id}`;
    }
  }
  return 'home';
}

function App(){
  const [theme, setTheme] = useState(()=>{
    try{return localStorage.getItem("fumind-theme") || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark")}
    catch{return "dark"}
  });

  useEffect(()=>{
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try{localStorage.setItem("fumind-theme", theme)}catch{}
  },[theme]);

  useEffect(() => {
    prefetchCalendly();
  }, []);

  const [animation, setAnimation] = useState(true);
  const [currentRoute, setCurrentRoute] = useState(getRouteFromLocation);

  useEffect(()=>{
    const handlePopState = () => {
      setCurrentRoute(getRouteFromLocation());
    };
    window.addEventListener('hashchange', handlePopState);
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('hashchange', handlePopState);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const navigate = (toRoute, anchor) => {
    if (toRoute === 'home') {
      setCurrentRoute('home');
      if (anchor) {
        window.location.hash = anchor;
        setTimeout(() => {
          const el = document.getElementById(anchor);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.location.hash = '';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (toRoute.startsWith('solution-')) {
      const productId = toRoute.replace('solution-', '');
      setCurrentRoute(toRoute);
      window.location.hash = `/solution/${productId}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isProductRoute = currentRoute.startsWith('solution-');
  const activeProductId = isProductRoute ? currentRoute.replace('solution-', '') : null;

  return (
    <MotionConfig reducedMotion="user">
      <div data-theme={theme} className={'original-layout ' + (!animation ? 'motion-off' : '')}>
        <a className="skip" href="#main">Skip to content</a>

        {/* Global Header with Solution Dropdown */}
        <Header
          theme={theme}
          setTheme={setTheme}
          currentRoute={currentRoute}
          onNavigate={navigate}
        />

        <main id="main">
          {isProductRoute ? (
            /* Dedicated Product Page View */
            <ProductPage
              productId={activeProductId}
              onNavigate={navigate}
              motionEnabled={animation}
            />
          ) : (
            /* Full Home Page View */
            <>
              <section className="hero wrap" id="home">
                <div className="hero-copy">
                  <Reveal>
                    <div className="eyebrow"><span className="status"/> INDUSTRIAL AI · BUILT FOR MANUFACTURING</div>
                    <h1>
                      Turn siloed{' '}
                      <br className="hero-break-desktop" />
                      factory data{' '}
                      <br className="hero-break-desktop" />
                      into{' '}
                      <br className="hero-break-stack" />
                      <span className="hero-title-accent">
                        governed{' '}
                        <br className="hero-break-desktop" />
                        intelligence.
                      </span>
                    </h1>
                    <p>FuMind connects machines, production systems, quality records, and documents—giving manufacturing teams trusted context to investigate issues and make better decisions.</p>
                    <div className="actions">
                      <a className="button primary" href="#fusion" onClick={(e)=>{e.preventDefault();navigate('home','fusion');}}>
                        Explore FuMind Fusion <ArrowUpRight size={16}/>
                      </a>
                      <a className="button" href="#products" onClick={(e)=>{e.preventDefault();navigate('home','products');}}>
                        Discover our products <ArrowUpRight size={16}/>
                      </a>
                    </div>
                  </Reveal>
                </div>
                <FactoryScene motionEnabled={animation}/>
                <div className="hero-bottom">
                  <div className="hero-values" aria-label="FuMind engineering principles">
                    {[[Factory,'Manufacturing-first'],[FlaskConical,'Research-backed AI'],[ShieldCheck,'Built for brownfield factories']].map(([Icon,label])=>(
                      <span className="hero-value" key={label}><Icon size={13} aria-hidden="true"/>{label}</span>
                    ))}
                  </div>
                  <a href="#fusion" onClick={(e)=>{e.preventDefault();navigate('home','fusion');}}>
                    Explore the FuMind ecosystem <ArrowDown size={14}/>
                  </a>
                </div>
              </section>

              <section className="wrap section" id="fusion">
                <Reveal>
                  <SectionHeading number="02" label="MEET FUMIND FUSION" title={<>Meet FuMind Fusion.<br/><span>The intelligence layer for modern manufacturing.</span></>}>
                    <p>FuMind Fusion connects fragmented manufacturing data across machines, production systems, quality platforms, and enterprise applications—building a governed Operational Memory for the plant.</p>
                  </SectionHeading>
                  <Architecture/>
                  <div className="fusion-source-chips" aria-label="Supported data sources">
                    {['ERP', 'MES', 'SCADA / PLC', 'Quality systems', 'PDF documents', 'Spreadsheets', 'Historians'].map((src) => (
                      <span className="fusion-source-chip" key={src}>{src}</span>
                    ))}
                  </div>
                  <SectionFoot href="#capabilities" link="Explore the full Fusion platform">
                    <span className="status"/> Built to work with your existing manufacturing environment
                  </SectionFoot>
                </Reveal>
              </section>

              <section className="workflow-section" id="approach">
                <div className="wrap section">
                  <Reveal>
                    <div className="eyebrow">03 / HOW FUSION WORKS</div>
                    <h2>From disconnected systems<br/><span>to connected intelligence.</span></h2>
                    <div className="workflow-intro">
                      <p>Manufacturing data lives in different systems, formats, and contexts. Fusion brings it together, understands what it means, and turns it into a reliable foundation for investigation.</p>
                    </div>
                    <div className="steps">
                      <svg className="workflow-rail" viewBox="0 0 1000 24" preserveAspectRatio="none" aria-hidden="true">
                        <path d="M90 12 H910" className="workflow-rail-track"/>
                        <path d="M90 12 H910" pathLength="100" className="workflow-rail-pulse"/>
                        {[90,295,500,705,910].map((x,i)=>(
                          <g key={x}><path d={`M${x} 0 V12`} className="workflow-rail-track"/><circle cx={x} cy="12" r="3" className="workflow-rail-node" style={{animationDelay:`${i*2}s`}}/></g>
                        ))}
                      </svg>
                      {[['Connect','Machines, MES, ERP, quality systems and documents.'],['Understand','Semantic mappings, relationships and source context.'],['Unify','Approved canonical records with provenance and governance.'],['Visualize','Traceable trends, KPIs, comparisons and drill-downs.'],['Investigate','Evidence-linked AI insights, hypotheses and next steps.']].map(([title,desc],i)=>(
                        <div className="step" key={title} style={{'--step-delay':`${i*2}s`}}>
                          <span className="step-number">0{i+1}</span>
                          <WorkflowScene type={i}/>
                          <h3>{title}</h3>
                          <p>{desc}</p>
                        </div>
                      ))}
                    </div>
                    <SectionFoot link={null}>
                      <strong>Human judgment stays in control.</strong> Fusion can propose high-confidence mappings, while uncertain decisions are reviewed before records are published.
                    </SectionFoot>
                  </Reveal>
                </div>
              </section>

              <section className="wrap section" id="capabilities">
                <Reveal>
                  <SectionHeading number="04" label="THE FUSION PLATFORM" title={<>One platform.<br/><span>Three connected capabilities.</span></>}>
                    <p>From harmonizing industrial data to exploring performance and investigating operational questions, Fusion brings these essential workflows together.</p>
                  </SectionHeading>
                  <PlatformBento capabilities={capabilities}/>
                  <SectionFoot href="#contact" link="Explore the platform in depth">
                    Connected by one governed operational foundation.
                  </SectionFoot>
                </Reveal>
              </section>

              <WorkflowMemoryStory />

              <section className="solutions-section" id="solutions">
                <StickyUsecaseCarousel cases={cases} motionEnabled={animation}/>
              </section>

              <section className="sovereignty-section" id="research">
                <div className="wrap section">
                  <Reveal>
                    <div className="sovereignty-meta">
                      <span>06 / INDUSTRIAL SOVEREIGNTY</span>
                      <span>DATA STAYS LOCAL</span>
                    </div>
                    <div className="sovereignty-layout">
                      <div className="sovereignty-lead">
                        <span className="sovereignty-pill">RUNS INSIDE YOUR ENVIRONMENT</span>
                        <h2>Designed for<br/><span>industrial sovereignty.</span></h2>
                        <p>
                          Fusion runs inside your environment, so sensitive production data and process
                          know-how do not need to leave the factory. Local models or customer-controlled
                          enterprise AI infrastructure can be used depending on deployment requirements.
                        </p>
                      </div>
                      <div className="sovereignty-list" role="list">
                        {[
                          [ShieldCheck, 'On-premise by default', 'Deployed inside your network, alongside the systems it integrates.'],
                          [Layers, 'Your models, your control', 'Local models or customer-controlled enterprise AI infrastructure.'],
                          [Lock, 'Data stays on-site', 'Sensitive production data does not need to leave the plant to use Fusion.'],
                        ].map(([Icon, title, body], i) => (
                          <article className="sovereignty-item" key={title} role="listitem">
                            <span className="sovereignty-item-icon" aria-hidden="true">
                              <Icon size={16} />
                            </span>
                            <div className="sovereignty-item-copy">
                              <div className="sovereignty-item-head">
                                <span className="sovereignty-index">0{i + 1}</span>
                                <h3>{title}</h3>
                              </div>
                              <p>{body}</p>
                            </div>
                          </article>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                </div>
              </section>

              <div className="fusion-banner">
                <ConvergingFlow/>
                <div className="wrap">
                  <div className="fusion-banner-copy">
                    <div className="eyebrow"><span className="status"/> FUMIND FUSION / EXPLORE THE PLATFORM</div>
                    <h3>See the full picture<br/><span>with FuMind Fusion.</span></h3>
                    <p>Connect your factory data. Understand the context. Investigate what matters.</p>
                    <div className="fusion-banner-actions">
                      <a className="button primary" href={CALENDLY_URL} onClick={openCalendlyPopup}>
                        Discuss your use case <ArrowUpRight size={15}/>
                      </a>
                      <a className="text-link fusion-banner-next" href="#products" onClick={(e)=>{e.preventDefault();navigate('home','products');}}>
                        Continue to the FuMind suite <ArrowDown size={14}/>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <section className="wrap section" id="products">
                <Reveal>
                  <SectionHeading number="07" label="THE FUMIND SUITE" title={<>Understanding factories.<br/><span>Building industrial intelligence.</span></>}>
                    <p>Fusion is part of a wider FuMind suite—bringing production-engineering knowledge and applied AI to every layer of the factory.</p>
                  </SectionHeading>
                  <ProductSuiteTabs motionEnabled={animation} onNavigate={navigate}/>
                  <SectionFoot href={CALENDLY_URL} link="Discuss the FuMind suite" onClick={openCalendlyPopup} />
                </Reveal>
              </section>

              <div id="about" />
              <section className="wrap section" id="founder">
                <Reveal>
                  <SectionHeading number="08" label="THE FOUNDER" title={<>Engineering experience.<br/><span>Industrial perspective.</span></>}>
                    <p>FuMind’s approach brings production-engineering research together with hands-on experience applying AI in industrial environments.</p>
                  </SectionHeading>
                  <FounderSection/>
                </Reveal>
              </section>

              <section className="supporter-section" id="supporters">
                <div className="wrap section">
                  <Reveal>
                    <SectionHeading number="09" label="OUR SUPPORTERS" title={<>Connected through<br/><span>industrial innovation.</span></>}>
                      <p>With support from organizations across research, technology, and industrial innovation.</p>
                    </SectionHeading>
                    <div className="supporter-grid">
                      {[[smartSystemsHubLogo,smartSystemsHubDarkLogo,'Smart Systems Hub','supporter-logo-ssh'],[rwthAachenLogo,rwthAachenDarkLogo,'RWTH Aachen University Innovation','supporter-logo-rwth'],[deHubLogo,deHubDarkLogo,'de:hub German Ecosystems','supporter-logo-dehub'],[poweredByAwsLogo,poweredByAwsDarkLogo,'Powered by AWS','supporter-logo-aws']].map(([lightSrc,darkSrc,name,cls])=>(
                        <article key={name}>
                          <img className={'supporter-logo '+cls} src={theme==='dark'?darkSrc:lightSrc} alt={name} loading="lazy"/>
                        </article>
                      ))}
                    </div>
                  </Reveal>
                </div>
              </section>
            </>
          )}

          {/* Contact Section & Footer */}
          <section className="contact-section" id="contact">
              <FooterBackdrop/>
              <div className="wrap">
                <Reveal>
                  <div className="contact-grid">
                    <div>
                      <div className="eyebrow">10 / START A CONVERSATION</div>
                      <h2>Your manufacturing challenge.<br/><span>Our next conversation.</span></h2>
                      <p>Tell us what you’re working on. Explore how FuMind could help connect your data and bring context to your operations.</p>
                      <Contact/>
                    </div>
                    <FuMindEmblem/>
                  </div>
                </Reveal>
                <div className="footer-columns">
                  <div className="footer-brand-col">
                    <Brand onNavigate={navigate}/>
                    <p>Turning fragmented factory data into governed operational intelligence—grounded in production-engineering research and applied AI.</p>
                    <span className="footer-meta-pill"><span className="status"/> Industrial AI · Built for manufacturing</span>
                  </div>
                  <div className="footer-col">
                    <h4>Platform</h4>
                    <ul>
                      <li><a href="#fusion" onClick={(e)=>{e.preventDefault();navigate('home','fusion');}}>FuMind Fusion</a></li>
                      <li><a href="#approach" onClick={(e)=>{e.preventDefault();navigate('home','approach');}}>How Fusion Works</a></li>
                      <li><a href="#capabilities" onClick={(e)=>{e.preventDefault();navigate('home','capabilities');}}>Core Capabilities</a></li>
                      <li><a href="#research" onClick={(e)=>{e.preventDefault();navigate('home','research');}}>Industrial Sovereignty</a></li>
                      <li><a href="#solutions" onClick={(e)=>{e.preventDefault();navigate('home','solutions');}}>Use Cases</a></li>
                    </ul>
                  </div>
                  <div className="footer-col">
                    <h4>FuMind Suite</h4>
                    <ul>
                      <li><a href="#/solution/orbit" onClick={(e)=>{e.preventDefault();navigate('solution-orbit');}}>Orbit</a></li>
                      <li><a href="#/solution/edgeiot" onClick={(e)=>{e.preventDefault();navigate('solution-edgeiot');}}>EdgeIoT</a></li>
                    </ul>
                  </div>
                  <div className="footer-col">
                    <h4>Company</h4>
                    <ul>
                      <li><a href="#founder" onClick={(e)=>{e.preventDefault();navigate('home','founder');}}>The Founder</a></li>
                      <li><a href="#supporters" onClick={(e)=>{e.preventDefault();navigate('home','supporters');}}>Our Supporters</a></li>
                      <li><a href={CALENDLY_URL} onClick={openCalendlyPopup}>Start a Conversation</a></li>
                    </ul>
                  </div>
                </div>
                <footer className="footer">
                  <span className="footer-utility-note">FuMind · Industrial intelligence for modern manufacturing</span>
                  <div className="footer-utility-actions">
                    <button className="motion-toggle" onClick={()=>setAnimation(!animation)} aria-pressed={!animation}>
                      {animation ? 'Pause animations' : 'Play animations'}
                    </button>
                    <a className="footer-top-link" href="#home" onClick={(e)=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'});}}>
                      Back to top ↑
                    </a>
                  </div>
                </footer>
              </div>
            </section>
        </main>
      </div>
    </MotionConfig>
  );
}

function Contact(){
  return (
    <div className="contact-pending">
      <a className="button primary" href={CALENDLY_URL} onClick={openCalendlyPopup}>
        Request a Fusion demo <ArrowUpRight size={18}/>
      </a>
      <p className="contact-status"><span className="status"/>Direct engineering walkthrough · 30 min</p>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App/>);
