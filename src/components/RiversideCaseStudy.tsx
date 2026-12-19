import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, Globe, LayoutDashboard, FlaskConical } from 'lucide-react';
import CaseStudyParagraph from './CaseStudyParagraph';
import './genofit-case-study.css';
import './riverside-case-study.css';

const tools = [ ['Next.js + React', 'Two App Router applications'], ['TypeScript', 'Typed forms, content and service boundaries'], ['CSS Modules', 'Responsive public website'], ['Tailwind CSS + shadcn/ui', 'Staff interface'], ['Supabase', 'Database, authentication and image storage'], ['Resend', 'Tour-request email notifications'], ['Cloudflare Turnstile', 'Form abuse protection'], ['Playwright + GitHub Actions', 'Browser regression and CI'], ['Vercel', 'Deployment and scheduled maintenance'] ];
const sections = [
  { id: 'stack', label: 'Technology stack', title: 'Two applications, one coherent service.', paragraphs: [] },
  { id: 'experience', label: 'Public website', title: 'Help families discover the preschool and arrange a visit.', paragraphs: [
    '**Home:** Implemented a responsive introduction to Riverside, including programme cards, parent benefits, preschool photography, frequently asked questions and visit calls to action. Custom wave shapes, illustrations, image treatments and shared navigation carry the supplied visual identity across screen sizes.',
    '**About and services:** Dedicated pages explain the school, its educational values, spaces, staff, age groups and programmes. Content is available in English, Slovak and Russian through locale-specific resources and shared page components.',
    '**Tour requests:** A validated, accessible inquiry form helps families arrange a preschool visit and communicates submission feedback.' ] },
  { id: 'integrations', label: 'Integrations', title: 'Integrated services for admissions and content.', paragraphs: [
    '**Supabase:** Database services, authentication and content storage support the website and staff portal.',
    '**Resend:** Integrated branded notifications for preschool tour inquiries.',
    '**Cloudflare Turnstile:** Integrated form abuse protection.',
    '**Vercel and SEO:** Deployment configuration, localized metadata, sitemap and search visibility support.' ] },
  { id: 'architecture', label: 'Architecture & quality', title: 'Two applications with shared business capabilities.', paragraphs: [
    '**Public application:** Next.js, reusable components, localized content and CSS Modules support a consistent responsive experience.',
    '**Staff application:** A dedicated Next.js portal supports admissions and programme content management.',
    '**Playwright:** Implemented smoke and regression coverage for public pages, responsive navigation, language selection, form validation and staff workflows. Synthetic test fixtures support isolated verification.',
    '**Delivery:** Automated browser checks and HTML reports with GitHub Actions, plus technical and staff handover documentation.' ] },
  { id: 'admin', label: 'Admin panel', title: 'Give staff the tools to maintain the website.', paragraphs: [
    '**Booking inbox:** A responsive staff interface for reviewing tour inquiries and supporting admissions follow-up.',
    '**Programme editor:** Multilingual content and imagery management with previews and staff handover documentation.' ] },
];

export default function RiversideCaseStudy() {
  useEffect(() => {
    window.scrollTo(0, 0);
    const previous = document.title;
    document.title = 'Riverside Preschool International | Sandro Saralidze';
    return () => { document.title = previous; };
  }, []);
  return <main className="gen-case river-case">
    <nav className="gen-top"><a href="#projects"><ArrowLeft size={17}/> All projects</a><span>Selected work / Riverside</span></nav>
    <header className="river-hero"><div><p className="gen-kicker">Freelance full-stack development · November–December 2026</p><h1>Riverside Preschool International</h1><p className="gen-intro">A multilingual preschool website and staff portal connecting family inquiries, tour requests and everyday content management.</p><a className="gen-live" href="https://riversidepreschool.sk/" target="_blank" rel="noopener noreferrer">Visit Riverside <ArrowUpRight size={18}/></a></div><div className="river-brand"><img src="/images/riverside-logo.png" alt="Riverside Preschool International logo"/></div></header>
    <div className="river-highlights">{[[Globe,'3 languages','English · Slovak · Russian'],[LayoutDashboard,'2 applications','Public site + staff portal'],[FlaskConical,'Browser QA','Public and admin scenarios']].map(([Icon,title,detail]) => { const Feature = Icon as typeof Globe; return <div key={String(title)}><Feature size={24}/><strong>{String(title)}</strong><span>{String(detail)}</span></div>; })}</div>
    <div className="gen-layout"><aside><p className="gen-kicker">Inside the project</p>{sections.map(s => <a key={s.id} href="#/projects/riverside" onClick={e => { e.preventDefault(); document.getElementById(`river-${s.id}`)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }}>{s.label}</a>)}</aside><div>{sections.map(s => <section id={`river-${s.id}`} key={s.id}><p className="gen-kicker">{s.label}</p><h2>{s.title}</h2>{s.id === 'stack' && <dl className="case-tech-grid">{tools.map(([name,purpose]) => <div key={name}><dt>{name}</dt><dd>{purpose}</dd></div>)}</dl>}{s.paragraphs.map(p => <CaseStudyParagraph key={p} text={p}/>)}</section>)}<footer className="gen-bottom"><h2>Explore the public website.</h2><a className="gen-live" href="https://riversidepreschool.sk/" target="_blank" rel="noopener noreferrer">Open Riverside <ArrowUpRight size={18}/></a><a href="#projects">Back to projects</a></footer></div></div>
  </main>;
}
