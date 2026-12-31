import React,{useState} from 'react';
import {Routes,Route,Link,useParams,useLocation} from 'react-router-dom';
import {ArrowRight,Globe2,Menu,X,Plane,ShieldCheck,GraduationCap,BriefcaseBusiness,MapPin,Mail,Phone,ChevronDown} from 'lucide-react';
import {services,countries,faqs} from './data/content.js';
const API=import.meta.env.VITE_API_URL||'http://127.0.0.1:8000/api';
const photos={hero:'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=2200&q=85',study:'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',city:'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=80',work:'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80'};
function Header(){const [open,setOpen]=useState(false);return <header className="header"><Link className="brand" to="/"><span className="brand-mark">T</span><span>TOMSON<small>IMMIGRATION PVT. LTD.</small></span></Link><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button><nav className={open?'nav open':'nav'}><Link onClick={()=>setOpen(false)} to="/">Home</Link><Link onClick={()=>setOpen(false)} to="/about">About</Link><div className="nav-drop">Services <ChevronDown size={14}/><div className="dropdown">{services.map(s=><Link key={s.slug} to={`/services/${s.slug}`}>{s.name}</Link>)}</div></div><div className="nav-drop">Destinations <ChevronDown size={14}/><div className="dropdown">{countries.map(c=><Link key={c.slug} to={`/countries/${c.slug}`}>{c.name}</Link>)}</div></div><Link onClick={()=>setOpen(false)} to="/study-abroad">Study Abroad</Link><Link onClick={()=>setOpen(false)} to="/work-abroad">Work Abroad</Link><Link onClick={()=>setOpen(false)} to="/blog">Insights</Link><Link onClick={()=>setOpen(false)} to="/contact">Contact</Link><Link className="nav-cta" to="/consultation">Book Consultation <ArrowRight size={15}/></Link></nav></header>}
function Footer(){return <footer><div className="footer-grid"><div><Link className="brand light" to="/"><span className="brand-mark">T</span><span>TOMSON<small>IMMIGRATION PVT. LTD.</small></span></Link><p className="muted">Thoughtful guidance for your next chapter abroad.</p><p className="tagline">Your Global Journey Begins Here.</p></div><div><h4>Explore</h4><Link to="/about">About us</Link><Link to="/study-abroad">Study abroad</Link><Link to="/work-abroad">Work abroad</Link><Link to="/success-stories">Success stories</Link></div><div><h4>Destinations</h4>{countries.slice(0,5).map(c=><Link key={c.slug} to={`/countries/${c.slug}`}>{c.name}</Link>)}</div><div><h4>Get in touch</h4><p><Phone size={15}/> +91 XXXXX XXXXX</p><p><Mail size={15}/> hello@tomsonimmigration.com</p><p><MapPin size={15}/> Office address to be added</p><Link className="gold-link" to="/contact">Send an enquiry <ArrowRight size={15}/></Link></div></div><div className="copyright">© {new Date().getFullYear()} TOMSON IMMIGRATION PVT. LTD. All rights reserved. <span>Visa decisions are made solely by the relevant authorities.</span></div></footer>}
function Shell({children}){return <><Header/>{children}<Footer/></>}
function Eyebrow({children}){return <div className="eyebrow"><span/>{children}</div>}
function SectionTitle({eyebrow,title,copy,center=false}){return <div className={`section-title ${center?'center':''}`}><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2>{copy&&<p>{copy}</p>}</div>}
function Home(){return <><section className="hero" style={{backgroundImage:`linear-gradient(90deg,rgba(35,12,19,.88),rgba(35,12,19,.25)),url(${photos.hero})`}}><div className="hero-content"><Eyebrow>PERSONALISED IMMIGRATION GUIDANCE</Eyebrow><h1>Your Global Journey <em>Begins Here.</em></h1><p>Make your next move with clarity, confidence and a plan shaped around your ambitions.</p><div className="hero-actions"><Link className="btn gold" to="/consultation">Book a consultation <ArrowRight size={17}/></Link><Link className="text-link" to="/services/permanent-residency">Explore our services <ArrowRight size={16}/></Link></div><div className="hero-note"><span>01 / 03</span><i/> Guidance. Clarity. Possibility.</div></div><div className="hero-seal"><Globe2/><span>GLOBAL<br/>POSSIBILITIES</span></div></section><section className="intro section-pad"><div className="intro-left"><Eyebrow>WELCOME TO TOMSON</Eyebrow><h2>A world of opportunity.<br/><em>A partner in every step.</em></h2></div><div className="intro-right"><p className="lead">Every international journey begins with a question. We help you understand your options and take informed next steps.</p><p>TOMSON IMMIGRATION PVT. LTD. offers guidance across study, work, visitor, family and long-term migration pathways. Our approach begins with listening, understanding your goals and explaining the process transparently.</p><Link className="under-link" to="/about">Discover our approach <ArrowRight size={16}/></Link></div></section><section className="maroon-band"><div><span>01</span><b>Clarity at every stage</b><small>Understand the process before you begin.</small></div><div><span>02</span><b>Guidance shaped around you</b><small>Advice starts with your individual profile.</small></div><div><span>03</span><b>Transparent communication</b><small>Realistic expectations, no guarantees.</small></div></section><section className="section-pad"><SectionTitle eyebrow="WHAT WE DO" title="Guidance for every kind of journey" copy="Explore services designed around your goals, circumstances and destination."/><div className="service-grid">{services.slice(0,6).map((s,i)=><Link className="service-card" to={`/services/${s.slug}`} key={s.slug}><span className="card-number">0{i+1}</span><div className="service-icon">{[<Globe2/>,<GraduationCap/>,<BriefcaseBusiness/>,<Plane/>,<MapPin/>,<ShieldCheck/>][i]}</div><h3>{s.name}</h3><p>{s.description}</p><span className="circle-arrow"><ArrowRight/></span></Link>)}</div><div className="center-action"><Link className="btn outline" to="/services/permanent-residency">Explore all services <ArrowRight size={16}/></Link></div></section><section className="split-feature"><div className="feature-image" style={{backgroundImage:`url(${photos.study})`}}/><div className="feature-copy"><Eyebrow>STUDY ABROAD</Eyebrow><h2>Let your ambition<br/><em>cross borders.</em></h2><p>From choosing a destination and course to understanding admission and visa documentation, build your study plan with clear guidance.</p><Link className="btn gold" to="/study-abroad">Explore study options <ArrowRight size={16}/></Link></div></section><section className="section-pad destinations"><SectionTitle eyebrow="THE WORLD, OPEN TO YOU" title="Explore your destination" copy="Every country has its own rules and opportunities. Start with a destination that matches your plans."/><div className="country-grid">{countries.map((c,i)=><Link className="country-tile" to={`/countries/${c.slug}`} key={c.slug}><span>0{i+1}</span><h3>{c.name}</h3><ArrowRight/></Link>)}</div></section><section className="split-feature reverse"><div className="feature-image" style={{backgroundImage:`url(${photos.work})`}}/><div className="feature-copy"><Eyebrow>WORK ABROAD</Eyebrow><h2>Build a career<br/><em>without borders.</em></h2><p>Explore skilled migration and work-permit pathways, and understand the factors that may shape your eligibility.</p><Link className="btn gold" to="/work-abroad">Explore work options <ArrowRight size={16}/></Link></div></section><section className="section-pad process"><SectionTitle eyebrow="A CLEARER WAY FORWARD" title="Your journey, thoughtfully mapped"/><div className="process-grid">{[['01','Understand','We learn about your goals, background and preferred destination.'],['02','Explore','We explain relevant routes, key requirements and possible limitations.'],['03','Prepare','You receive guidance on forms, supporting documents and next steps.'],['04','Move forward','Stay informed as you progress through the process.']].map(x=><div key={x[0]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></div>)}</div></section><section className="quote-section"><div className="quote-mark">“</div><Eyebrow>OUR COMMITMENT</Eyebrow><h2>Good decisions begin<br/>with <em>clear information.</em></h2><p>We believe immigration guidance should be personal, transparent and grounded in the requirements that matter.</p><Link className="text-link" to="/contact">Start a conversation <ArrowRight size={16}/></Link></section><section className="section-pad faq-section"><SectionTitle eyebrow="COMMON QUESTIONS" title="A few things you may be wondering"/><FAQ/></section><CTA/></>}
function CTA(){return <section className="cta"><div><Eyebrow>TAKE THE FIRST STEP</Eyebrow><h2>Let’s talk about<br/><em>what’s possible.</em></h2></div><Link className="btn gold" to="/consultation">Book your consultation <ArrowRight/></Link></section>}
function FAQ(){const [active,setActive]=useState(0);return <div className="faq-list">{faqs.map(([q,a],i)=><div className="faq-item" key={q}><button onClick={()=>setActive(active===i?-1:i)}><span>{q}</span><b>{active===i?'−':'+'}</b></button>{active===i&&<p>{a}</p>}</div>)}</div>}
function PageHero({eyebrow,title,copy}){return <section className="page-hero"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p>{copy}</p><div className="breadcrumbs"><Link to="/">Home</Link> / {title}</div></section>}
function About(){return <><PageHero eyebrow="WHO WE ARE" title="A considered approach to global opportunity." copy="We help people navigate complex immigration journeys with clear information and thoughtful guidance."/><section className="section-pad two-col"><div><Eyebrow>OUR PURPOSE</Eyebrow><h2>Make the complex<br/><em>feel clearer.</em></h2></div><div><p className="lead">TOMSON IMMIGRATION PVT. LTD. is built around a simple belief: every person deserves to understand their options before making an important international decision.</p><p>Our mission is to provide accessible, transparent guidance. Our vision is to be a trusted source of support for individuals and families exploring opportunities across borders. We value integrity, care, accountability and continuous learning.</p></div></section><section className="section-pad soft"><SectionTitle eyebrow="OUR VALUES" title="The principles behind every conversation"/><div className="value-grid">{[['Integrity','Honest communication and realistic expectations.'],['Personal attention','Guidance begins with your individual circumstances.'],['Clarity','Complex requirements explained in practical language.'],['Responsibility','Respect for official rules and decision-making authorities.']].map(([a,b],i)=><article key={a}><span>0{i+1}</span><h3>{a}</h3><p>{b}</p></article>)}</div></section><CTA/></>}
function ServiceDetail(){const {slug}=useParams();const s=services.find(x=>x.slug===slug);if(!s)return <NotFound/>;return <><PageHero eyebrow="IMMIGRATION SERVICES" title={s.name} copy={s.description}/><section className="section-pad detail-layout"><div><Eyebrow>HOW WE CAN HELP</Eyebrow><h2>A more informed<br/><em>next step.</em></h2><p className="lead">The right pathway depends on your destination, qualifications, personal circumstances and current immigration rules.</p><p>Our guidance can help you understand the broad process, identify the information you may need and prepare questions for a profile discussion. Specific eligibility and document requirements must be checked against the latest official government guidance.</p><h3>What we can help you understand</h3><ul className="check-list"><li>Common route types and their purpose</li><li>Key eligibility factors to review</li><li>Typical supporting document categories</li><li>Application stages and practical preparation</li><li>Questions to clarify before you apply</li></ul></div><aside className="side-panel"><h3>Discuss your plans</h3><p>Share a few details and our team can follow up using the contact information you provide.</p><Link className="btn gold full" to="/consultation">Request a consultation <ArrowRight/></Link><small>Visa outcomes are determined by the relevant authorities. No outcome is guaranteed.</small></aside></section><section className="section-pad soft"><SectionTitle eyebrow="RELATED DESTINATIONS" title="Explore country information"/><div className="country-grid">{countries.slice(0,6).map(c=><Link className="country-tile" key={c.slug} to={`/countries/${c.slug}`}><span>↗</span><h3>{c.name}</h3><ArrowRight/></Link>)}</div></section></>}
function CountryDetail(){const {slug}=useParams();const c=countries.find(x=>x.slug===slug);if(!c)return <NotFound/>;return <><PageHero eyebrow="DESTINATION GUIDE" title={c.name} copy={`Explore study, work, visitor and longer-term immigration topics for ${c.name}. Requirements depend on your profile and the current rules.`}/><section className="section-pad detail-layout"><div><Eyebrow>YOUR DESTINATION OVERVIEW</Eyebrow><h2>Understand the routes<br/><em>before you plan.</em></h2><p className="lead">Immigration pathways are different in every country and can change without notice. Use this page as a starting point, not as a final eligibility assessment.</p><h3>Topics to explore</h3><ul className="check-list"><li>Study options and student permission routes</li><li>Employment, employer sponsorship and skilled work routes</li><li>Long-term residence pathways, where available</li><li>Visitor and family-related categories</li><li>Language, education, experience and funds criteria</li></ul><h3>Documents to prepare for an initial discussion</h3><p>Passport details, education records, employment history, language test information (if available), family details and your intended timeline. The exact checklist depends on the visa category.</p><h3>Application process</h3><p>Identify the appropriate route, verify official eligibility rules, gather current supporting documents, submit through the authorised channel and respond to any requests from the authority.</p><p className="notice">Always verify current requirements and fees on the official government immigration website for {c.name} before applying.</p></div><aside className="side-panel"><h3>Planning a move to {c.name}?</h3><p>Tell us about your goals and request an initial discussion.</p><Link className="btn gold full" to="/consultation">Book consultation <ArrowRight/></Link><Link className="under-link" to="/contact">Send an enquiry <ArrowRight/></Link></aside></section><section className="section-pad soft"><SectionTitle eyebrow="QUESTIONS" title={`Frequently asked about ${c.name}`}/><FAQ/></section></>}
function InfoPage({type}){let study=type==='study';return <><PageHero eyebrow={study?'STUDY ABROAD':'WORK ABROAD'} title={study?'An education that takes you further.':'Take your skills to a new horizon.'} copy={study?'Explore international education options with a clear plan for courses, admissions and student visa requirements.':'Understand international employment routes, work permits and skilled migration options.'}/><section className="section-pad two-col"><div><Eyebrow>{study?'YOUR STUDY PLAN':'YOUR CAREER PLAN'}</Eyebrow><h2>{study?'Choose with purpose.':'Move with preparation.'}</h2></div><div><p className="lead">{study?'A strong study plan connects your academic background, course choice, institution and future goals.':'A work-abroad plan starts with your occupation, experience, qualifications and the rules of your destination.'}</p><p>{study?'We can help you organise questions around destinations, institutions, courses, admission steps, finances and visa documentation.':'We can help you understand employer sponsorship, skilled worker categories, credential recognition, language requirements and document preparation.'}</p><Link className="btn gold" to="/consultation">Discuss your plans <ArrowRight/></Link></div></section><section className="section-pad soft"><SectionTitle eyebrow="POSSIBLE DESTINATIONS" title="Start exploring"/><div className="country-grid">{countries.map(c=><Link className="country-tile" key={c.slug} to={`/countries/${c.slug}`}><span>↗</span><h3>{c.name}</h3><ArrowRight/></Link>)}</div></section><CTA/></>}
function Stories(){return <><PageHero eyebrow="PEOPLE & POSSIBILITIES" title="Every journey is personal." copy="A place for real experiences, shared with permission and presented with care."/><section className="section-pad"><div className="demo-banner">DEMO CONTENT — No genuine client testimonials have been supplied yet. Replace this section only with verified stories and documented client consent.</div><div className="story-grid">{['Study journey','Career pathway','Family plans'].map((x,i)=><article className="story-card" key={x}><span>DEMO PLACEHOLDER 0{i+1}</span><h3>{x}</h3><p>Reserved for a genuine client story, including their own words and approved media.</p></article>)}</div></section></>}
function Blog(){return <><PageHero eyebrow="INSIGHTS & RESOURCES" title="Information for your next step." copy="Guides and explainers to help you ask better questions and stay informed."/><section className="section-pad"><div className="demo-banner">Editorial placeholder: publish reviewed, dated articles with links to official sources before launch.</div><div className="story-grid">{['Preparing for a study abroad conversation','Understanding skilled migration factors','Building a visitor visa document checklist'].map((x,i)=><article className="story-card" key={x}><span>GUIDE · EDITORIAL DRAFT</span><h3>{x}</h3><p>Content to be reviewed by an appropriately qualified immigration professional.</p><Link className="under-link" to="/contact">Ask a question <ArrowRight/></Link></article>)}</div></section></>}
function FormPage({consult=false}){const [values,setValues]=useState({name:'',email:'',phone:'',country:'',category:'',education:'',experience:'',date:'',message:''});const [status,setStatus]=useState('');const update=e=>setValues({...values,[e.target.name]:e.target.value});async function submit(e){e.preventDefault();setStatus('Sending…');try{let r=await fetch(`${API}/${consult?'consultations':'enquiries'}`,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(values)});let data=await r.json();if(!r.ok)throw new Error(data.message||'Please check the details and try again.');setStatus('Thank you. Your request has been received.');setValues({name:'',email:'',phone:'',country:'',category:'',education:'',experience:'',date:'',message:''});}catch(err){setStatus(`Could not submit: ${err.message}. Check that the Laravel API is running.`)}}return <><PageHero eyebrow={consult?'PERSONAL CONSULTATION':'WE’RE HERE TO HELP'} title={consult?'Let’s plan your next step.':'Start a conversation with us.'} copy={consult?'Request a consultation and tell us a little about your intended destination and goals.':'Share your question and contact details. Our team can follow up with you.'}/><section className="section-pad form-layout"><div><Eyebrow>{consult?'BOOK A CONSULTATION':'SEND AN ENQUIRY'}</Eyebrow><h2>Tell us a little<br/><em>about your plans.</em></h2><p>Fields marked * are required. Please do not submit passwords, payment card details or other sensitive information.</p><div className="contact-lines"><p><Phone/> +91 XXXXX XXXXX</p><p><Mail/> hello@tomsonimmigration.com</p><p><MapPin/> Company address to be added</p></div><a className="whatsapp" href="https://wa.me/910000000000" target="_blank" rel="noreferrer">WhatsApp us <ArrowRight/></a><small>Replace this demo WhatsApp number before publishing.</small></div><form className="enquiry-form" onSubmit={submit}><div className="field-grid"><label>Full name *<input name="name" value={values.name} onChange={update} required/></label><label>Email address *<input type="email" name="email" value={values.email} onChange={update} required/></label><label>Phone number *<input name="phone" value={values.phone} onChange={update} required/></label><label>Destination country<select name="country" value={values.country} onChange={update}><option value="">Select destination</option>{countries.map(c=><option key={c.slug}>{c.name}</option>)}</select></label><label>Visa category<select name="category" value={values.category} onChange={update}><option value="">Select category</option>{services.map(s=><option key={s.slug}>{s.name}</option>)}</select></label><label>Education<input name="education" value={values.education} onChange={update}/></label><label>Work experience<input name="experience" value={values.experience} onChange={update}/></label>{consult&&<label>Preferred date<input type="date" name="date" value={values.date} onChange={update} min={new Date().toISOString().slice(0,10)}/></label>}</div><label>How can we help?<textarea name="message" rows="4" value={values.message} onChange={update}/></label><button className="btn gold" type="submit">{consult?'Request consultation':'Submit enquiry'} <ArrowRight/></button>{status&&<p className="form-status" role="status">{status}</p>}<small>Submitting this form permits our team to contact you about this request. Add a complete privacy policy and consent flow before production.</small></form></section><section className="map-placeholder"><MapPin/><h3>Visit our office</h3><p>Office address and verified Google Maps embed to be added by the company.</p></section></>}

function Admin() {
  const [token, setToken] = useState(() => sessionStorage.getItem('tomson_admin_token') || '');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [enquiries, setEnquiries] = useState([]);
  const [consultations, setConsultations] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);

  React.useEffect(() => {
    if (!token) return;

    async function loadDashboard() {
      setDataLoading(true);
      setError('');

      try {
        const headers = {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json'
        };

        const [enquiryResponse, consultationResponse] = await Promise.all([
          fetch(`${API}/admin/enquiries`, { headers }),
          fetch(`${API}/admin/consultations`, { headers })
        ]);

        if (!enquiryResponse.ok || !consultationResponse.ok) {
          throw new Error('Session expired. Please login again.');
        }

        const enquiryData = await enquiryResponse.json();
        const consultationData = await consultationResponse.json();

        setEnquiries(enquiryData.data?.data || []);
        setConsultations(consultationData.data?.data || []);
      } catch (err) {
        setError(err.message);
        sessionStorage.removeItem('tomson_admin_token');
        setToken('');
      } finally {
        setDataLoading(false);
      }
    }

    loadDashboard();
  }, [token]);

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API}/admin/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Login failed.');
      }

      sessionStorage.setItem('tomson_admin_token', result.token);
      setToken(result.token);
      setPassword('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    try {
      await fetch(`${API}/admin/logout`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json'
        }
      });
    } catch (err) {
      console.error('Logout error:', err);
    }

    sessionStorage.removeItem('tomson_admin_token');
    setToken('');
    setEnquiries([]);
    setConsultations([]);
    setEmail('');
    setPassword('');
    setError('');
  }

  if (!token) {
    return (
      <>
        <PageHero
          eyebrow="ADMINISTRATION"
          title="Welcome back."
          copy="Sign in to access your website administration dashboard."
        />

        <section className="section-pad">
          <form className="enquiry-form" onSubmit={handleLogin} style={{ maxWidth: '500px', margin: 'auto' }}>
            <h2>Admin Login</h2>

            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter admin email"
              required
            />

            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />

            {error && <p style={{ color: '#b42318' }}>{error}</p>}

            <button type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Login to Dashboard'}
            </button>
          </form>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="ADMINISTRATION"
        title="Website control centre."
        copy="Manage customer enquiries and consultation requests."
      />

      <section className="section-pad">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
          <h2>Admin Dashboard</h2>
          <button onClick={handleLogout}>Logout</button>
        </div>

        {error && <p style={{ color: '#b42318' }}>{error}</p>}

        <div className="admin-stats">
          <div>
            <span>Total Enquiries</span>
            <strong>{enquiries.length}</strong>
          </div>
          <div>
            <span>Total Consultations</span>
            <strong>{consultations.length}</strong>
          </div>
          <div>
            <span>Dashboard Status</span>
            <strong style={{ fontSize: '20px' }}>Active</strong>
          </div>
          <div>
            <span>Account</span>
            <strong style={{ fontSize: '20px' }}>Admin</strong>
          </div>
        </div>

        {dataLoading ? (
          <p>Loading dashboard data...</p>
        ) : (
          <>
            <h2 style={{ marginTop: '40px' }}>Customer Enquiries</h2>

            {enquiries.length === 0 ? (
              <p>No enquiries found.</p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
                  <thead>
                    <tr>
                      <th align="left">Name</th>
                      <th align="left">Email</th>
                      <th align="left">Phone</th>
                      <th align="left">Country</th>
                      <th align="left">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enquiries.map(item => (
                      <tr key={item.id}>
                        <td>{item.name}</td>
                        <td>{item.email}</td>
                        <td>{item.phone}</td>
                        <td>{item.country || '-'}</td>
                        <td>{item.status || 'Pending'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <h2 style={{ marginTop: '45px' }}>Consultation Requests</h2>

            {consultations.length === 0 ? (
              <p>No consultations found.</p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
                  <thead>
                    <tr>
                      <th align="left">Name</th>
                      <th align="left">Email</th>
                      <th align="left">Phone</th>
                      <th align="left">Country</th>
                      <th align="left">Date</th>
                      <th align="left">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {consultations.map(item => (
                      <tr key={item.id}>
                        <td>{item.name}</td>
                        <td>{item.email}</td>
                        <td>{item.phone}</td>
                        <td>{item.country || '-'}</td>
                        <td>{item.date || '-'}</td>
                        <td>{item.status || 'Pending'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
}

function NotFound(){return <PageHero eyebrow="404" title="This page has moved." copy="The page you are looking for could not be found."/>}
function App(){const loc=useLocation();React.useEffect(()=>{window.scrollTo(0,0)},[loc.pathname]);return <Shell><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/services/:slug" element={<ServiceDetail/>}/><Route path="/countries/:slug" element={<CountryDetail/>}/><Route path="/study-abroad" element={<InfoPage type="study"/>}/><Route path="/work-abroad" element={<InfoPage type="work"/>}/><Route path="/success-stories" element={<Stories/>}/><Route path="/blog" element={<Blog/>}/><Route path="/contact" element={<FormPage/>}/><Route path="/consultation" element={<FormPage consult/>}/><Route path="/admin" element={<Admin/>}/><Route path="*" element={<NotFound/>}/></Routes></Shell>}
export default App;
