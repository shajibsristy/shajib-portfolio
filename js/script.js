const menuToggle=document.getElementById("menuToggle");
const navMenu=document.getElementById("navMenu");
menuToggle.addEventListener("click",()=>{navMenu.classList.toggle("open");const i=menuToggle.querySelector("i");i.classList.toggle("fa-bars");i.classList.toggle("fa-xmark")});
document.querySelectorAll(".nav-link").forEach(l=>l.addEventListener("click",()=>{navMenu.classList.remove("open");const i=menuToggle.querySelector("i");i.classList.add("fa-bars");i.classList.remove("fa-xmark")}));

const themeToggle=document.getElementById("themeToggle");
const savedTheme=localStorage.getItem("portfolio-theme");
if(savedTheme==="dark"){document.body.classList.add("dark");themeToggle.innerHTML='<i class="fas fa-sun"></i>'}
themeToggle.addEventListener("click",()=>{document.body.classList.toggle("dark");const dark=document.body.classList.contains("dark");localStorage.setItem("portfolio-theme",dark?"dark":"light");themeToggle.innerHTML=dark?'<i class="fas fa-sun"></i>':'<i class="fas fa-moon"></i>'});

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll(".nav-link");
const sectionObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){navLinks.forEach(l=>l.classList.toggle("active",l.getAttribute("href")===`#${e.target.id}`))}}),{threshold:.3});
sections.forEach(s=>sectionObserver.observe(s));

const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");revealObserver.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll(".reveal").forEach(e=>revealObserver.observe(e));

const projects={
  "cholokerp": {
    "title": "CHOLOK ERP",
    "type": "Independent product initiative",
    "description": "A modular, multi-tenant enterprise platform with shared identity, authorization, BusinessUnit, workflows and reusable business services.",
    "decisions": [
      "Modular ERP",
      "Multi-tenancy",
      "Reusable platform services"
    ],
    "tech": ".NET, ASP.NET Core, EF Core, REST APIs, relational databases and web technologies"
  },
  "crm": {
    "title": "CRM",
    "type": "Independent product initiative",
    "description": "Customer and lead management, sales pipeline and business workflow automation within the enterprise product ecosystem.",
    "decisions": [
      "Customer and lead management",
      "Sales pipeline",
      "Workflow automation"
    ],
    "tech": ".NET, ASP.NET Core, EF Core, REST APIs, relational databases and web technologies"
  },
  "hrpayroll": {
    "title": "HR & Payroll",
    "type": "Enterprise application development",
    "description": "Employee lifecycle, attendance, leave, payroll, performance and recruitment applications, including in-house HR and payroll delivery for DBL Group.",
    "decisions": [
      "Employee lifecycle",
      "Attendance and payroll",
      "Performance and recruitment"
    ],
    "tech": ".NET, ASP.NET Core, EF Core, REST APIs, relational databases and web technologies"
  },
  "aiautomation": {
    "title": "AI Automation",
    "type": "Development focus",
    "description": "AI-enabled business applications, intelligent workflow automation and decision-support capabilities supported by AI-assisted engineering.",
    "decisions": [
      "AI integration",
      "Intelligent workflows",
      "Decision support"
    ],
    "tech": ".NET, ASP.NET Core, EF Core, REST APIs, relational databases and web technologies"
  },
  "tripbond": {
    "title": "TripBond",
    "type": "Independent product initiative",
    "description": "A hybrid travel marketplace and agency SaaS initiative for tour operations, booking requests, agency confirmation and online or offline payments.",
    "decisions": [
      "Travel marketplace",
      "Agency operations",
      "Booking and payments"
    ],
    "tech": ".NET, ASP.NET Core, EF Core, REST APIs, relational databases and web technologies"
  },
  "connectra": {
    "title": "ConnecTra",
    "type": "Independent product initiative",
    "description": "A reusable unified communication platform initiative for messaging, calls, email, notifications and third-party channels.",
    "decisions": [
      "Messaging and calls",
      "Email and notifications",
      "Channel integration"
    ],
    "tech": ".NET, ASP.NET Core, EF Core, REST APIs, relational databases and web technologies"
  },
  "diagnosphere": {
    "title": "DiagnoSphere",
    "type": "Independent SaaS product development",
    "description": "A multi-tenant diagnostic center billing platform covering patient registration, test requisitions, samples, invoices, payments, doctor commissions and reporting.",
    "decisions": [
      "Diagnostic billing",
      "Patient and test workflows",
      "Multi-tenant operations"
    ],
    "tech": ".NET, ASP.NET Core, EF Core, REST APIs, relational databases and web technologies"
  },
  "imart": {
    "title": "CHOLOK i-Mart",
    "type": "Independent product initiative",
    "description": "Inventory and POS business management for sales, purchase, expenses, profit and loss, receivables, payables and warranty tracking.",
    "decisions": [
      "Inventory and POS",
      "Business finances",
      "Warranty management"
    ],
    "tech": ".NET, ASP.NET Core, EF Core, REST APIs, relational databases and web technologies"
  },
  "empress": {
    "title": "EMPRESS – Enterprise HR & Payroll",
    "type": "Corporate and client delivery",
    "description": "HRIS development, analysis and implementation for clients including Meghna Group, Renata, Trust Bank, Intertek and Heidelberg Cement.",
    "decisions": [
      "HRIS development",
      "Client requirements",
      "Implementation and reporting"
    ],
    "tech": "C#, ASP.NET, relational databases, Crystal Reports and HRIS integration"
  },
  "oraclepayroll": {
    "title": "Oracle EBS Payroll",
    "type": "Corporate implementation",
    "description": "Designed, configured and implemented payroll for DBL Group, DBL Pharmaceuticals Ltd. and DBL Industries PLC, including end-to-end setup for DBL Pharmaceuticals.",
    "decisions": [
      "Payroll configuration",
      "Fast Formulas and reports",
      "Testing and production support"
    ],
    "tech": "Oracle EBS Payroll, Fast Formula, payroll configuration and reporting"
  },
  "radiology": {
    "title": "Radiology Platform",
    "type": "Independent product initiative",
    "description": "A radiology workflow initiative covering DICOM studies, worklists, assignment, commissions and settlement.",
    "decisions": [
      "DICOM study workflow",
      "Radiologist worklists",
      "Commission and settlement"
    ],
    "tech": ".NET, ASP.NET Core, EF Core, REST APIs, relational databases and web technologies"
  },
  "eprc": {
    "title": "EPRC Research Application",
    "type": "Government project",
    "description": "A web-based research application submission and funding management solution for a government project.",
    "decisions": [
      "Application intake",
      "Review workflow",
      "Funding management"
    ],
    "tech": "Web application, relational databases and workflow processing"
  },
  "etender": {
    "title": "E-Tender",
    "type": "Client delivery",
    "description": "Tender submission and processing application developed for Renata, supporting digital tender records and business workflows.",
    "decisions": [
      "Tender submission",
      "Processing workflow",
      "Digital records"
    ],
    "tech": "C#, ASP.NET, relational databases, Crystal Reports and HRIS integration"
  },
  "career": {
    "title": "Career Portal",
    "type": "Client delivery",
    "description": "A recruitment portal developed for Trust Bank and integrated with central HRIS to connect candidate intake and recruitment processes.",
    "decisions": [
      "Candidate applications",
      "Recruitment workflow",
      "HRIS integration"
    ],
    "tech": "C#, ASP.NET, relational databases, Crystal Reports and HRIS integration"
  },
  "university": {
    "title": "University Management System",
    "type": "Academic application development",
    "description": "Developed modules for admission, registrar functions, teacher and student dashboards, advising, course registration and results, with database design and reporting.",
    "decisions": [
      "Academic administration",
      "Student and teacher dashboards",
      "Course registration and results"
    ],
    "tech": "ASP.NET Web API, Entity Framework, SQL Server, HTML5, Bootstrap and SSRS"
  }
};
const modal=document.getElementById("projectModal"),modalContent=document.getElementById("modalContent");
document.querySelectorAll(".project-link").forEach(b=>b.addEventListener("click",()=>{const p=projects[b.dataset.project];modalContent.innerHTML=`<h3 class="modal-title">${p.title}</h3><p class="modal-description">${p.type}</p><div class="modal-section"><h4>Overview</h4><p>${p.description}</p></div><div class="modal-section"><h4>Scope</h4><div class="modal-flow">${p.decisions.map(x=>`<span class="modal-chip">${x}</span>`).join("")}</div></div><div class="modal-section"><h4>Technology</h4><p>${p.tech}</p></div>`;modal.classList.add("show");document.body.style.overflow="hidden"}));
function closeModal(){modal.classList.remove("show");document.body.style.overflow=""}
document.getElementById("modalClose").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});

const archData={
 platform:{title:"Modular Enterprise Platform",description:"A modular application keeps business capabilities isolated while shared platform services provide cross-cutting infrastructure.",nodes:[["Client Applications"],["ASP.NET Core API"],["Auth","Core","HRM","Platform"],["Workflow","Notification","Audit","Scheduler"],["Persistence"],["SQL Server","PostgreSQL","MySQL"]]},
 security:{title:"Security Architecture",description:"Security is layered: identity authenticates the actor, authorization determines capability, business grants constrain scope, and audit records important actions.",nodes:[["Client"],["Authentication"],["Role / Permission"],["User / Access Grants"],["Business Authorization"],["Audit"]]},
 data:{title:"Provider-Flexible Data Architecture",description:"The application can select a supported database provider through configuration while domain and application layers remain independent of provider-specific details.",nodes:[["Application"],["Persistence Abstraction"],["SQL Server","PostgreSQL","MySQL"],["Provider-specific Migrations"]]},
 processing:{title:"Background & Event Processing",description:"Long-running and asynchronous work is moved away from request threads using workers, an outbox pattern and platform services.",nodes:[["API Request"],["Transaction + Outbox"],["Worker / Scheduler"],["Processing Engine"],["Notification / Integration"],["Audit"]]}
};
const archVisual=document.getElementById("archVisual"),archDescription=document.getElementById("archDescription");
function renderArch(key){const d=archData[key];archVisual.innerHTML=d.nodes.map((row,i)=>`${i?'<div class="flow-arrow"></div>':""}<div class="${row.length>1?'flow-row':''}">${row.map((x,j)=>`<div class="flow-node ${i===1?'primary':i===row.length-1&&row.length===1?'accent':''}">${x}</div>`).join("")}</div>`).join("");archDescription.innerHTML=`<h3>${d.title}</h3><p>${d.description}</p>`}
renderArch("platform");
document.querySelectorAll(".arch-tab").forEach(t=>t.addEventListener("click",()=>{document.querySelectorAll(".arch-tab").forEach(x=>x.classList.remove("active"));t.classList.add("active");renderArch(t.dataset.arch)}));

document.getElementById("currentYear").textContent=new Date().getFullYear();
