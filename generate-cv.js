const PDFDocument = require('pdfkit');
const fs = require('fs');

const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 40, bottom: 40, left: 45, right: 45 },
  info: {
    Title: 'Mohamed Inshaf - Software Engineer CV',
    Author: 'Mohamed Inshaf',
    Subject: 'Professional CV',
  },
});

const stream = fs.createWriteStream('public/cv/Mohamed_Inshaf_CV.pdf');
doc.pipe(stream);

// ─── COLORS ───
const DARK = '#1A1A2E';
const PRIMARY = '#0077B6';
const ACCENT = '#00B4D8';
const TEXT = '#2D2D2D';
const LIGHT_TEXT = '#555555';
const SECTION_BG = '#F0F7FA';
const DIVIDER = '#D1E3EA';
const WHITE = '#FFFFFF';

const pageW = 595.28;
const pageH = 841.89;
const marginL = 45;
const marginR = 45;
const contentW = pageW - marginL - marginR;
let y = 40;

// ─── HELPER FUNCTIONS ───
function drawLine(yPos, color = DIVIDER, width = contentW) {
  doc.moveTo(marginL, yPos).lineTo(marginL + width, yPos).strokeColor(color).lineWidth(0.8).stroke();
}

function sectionHeader(title) {
  y += 18;

  // Section background bar
  doc.rect(marginL, y - 2, contentW, 22).fill(SECTION_BG);

  // Accent left bar
  doc.rect(marginL, y - 2, 3, 22).fill(PRIMARY);

  doc.font('Helvetica-Bold').fontSize(11).fillColor(PRIMARY);
  doc.text(title.toUpperCase(), marginL + 12, y + 3, { width: contentW });
  y += 28;
}

function bulletItem(text, indent = 12) {
  doc.font('Helvetica').fontSize(9).fillColor(TEXT);
  const bulletX = marginL + indent;
  const textX = bulletX + 10;
  const textW = contentW - indent - 10;
  doc.fillColor(ACCENT).text('▸', bulletX, y, { continued: false });
  doc.fillColor(TEXT).text(text, textX, y, { width: textW, lineGap: 1.5 });
  y = doc.y + 3;
}

// ════════════════════════════════════════════════
// HEADER SECTION
// ════════════════════════════════════════════════

// Header background
doc.rect(0, 0, pageW, 105).fill(DARK);

// Name
doc.font('Helvetica-Bold').fontSize(26).fillColor(WHITE);
doc.text('MOHAMED INSHAF', marginL, 22, { width: contentW });

// Title
doc.font('Helvetica').fontSize(12).fillColor(ACCENT);
doc.text('Full Stack Developer  |  Backend Specialist', marginL, 52, { width: contentW });

// Contact row
doc.font('Helvetica').fontSize(8.5).fillColor('#B0C4CE');
const contactLine = [
  'armohamedinshaf3@gmail.com',
  '0760764539',
  'Colombo, Sri Lanka',
  'github.com/mohamedinshaf',
  'linkedin.com/in/mohamedinshaf',
];
doc.text(contactLine.join('   •   '), marginL, 75, { width: contentW });

y = 115;

// ════════════════════════════════════════════════
// PROFESSIONAL SUMMARY
// ════════════════════════════════════════════════
sectionHeader('Professional Summary');
doc.font('Helvetica').fontSize(9.2).fillColor(TEXT);
doc.text(
  'Motivated Software Engineering student at Cardiff Metropolitan University with hands-on experience in full-stack web development. Proficient in Spring Boot, MERN stack, REST API design, and payment gateway integrations. Demonstrated ability to deliver production-quality applications independently. Actively seeking internship and junior developer roles to contribute to real-world software products.',
  marginL, y, { width: contentW, lineGap: 2.5 }
);
y = doc.y + 6;

// ════════════════════════════════════════════════
// TECHNICAL SKILLS
// ════════════════════════════════════════════════
sectionHeader('Technical Skills');

const skillGroups = [
  { label: 'Languages', skills: 'Java, JavaScript, C++, HTML5, CSS3' },
  { label: 'Frontend', skills: 'React.js, Next.js 14, Tailwind CSS, Responsive Design' },
  { label: 'Backend', skills: 'Node.js, Express.js, Spring Boot, REST API, JWT Authentication' },
  { label: 'Databases', skills: 'MongoDB, MySQL, RDBMS Design & Normalization' },
  { label: 'Tools & Services', skills: 'Git, GitHub, Postman, VS Code, Stripe Payment Gateway' },
  { label: 'Currently Learning', skills: 'TypeScript, Docker, AWS (EC2, S3), CI/CD Basics' },
];

skillGroups.forEach((group) => {
  doc.font('Helvetica-Bold').fontSize(9).fillColor(DARK);
  doc.text(group.label + ':', marginL + 12, y, { continued: true, width: 110 });
  doc.font('Helvetica').fontSize(9).fillColor(TEXT);
  doc.text('  ' + group.skills, { width: contentW - 125 });
  y = doc.y + 4;
});
y += 2;

// ════════════════════════════════════════════════
// WORK EXPERIENCE
// ════════════════════════════════════════════════
sectionHeader('Experience');

// Experience 1
doc.font('Helvetica-Bold').fontSize(10).fillColor(DARK);
doc.text('Freelance Full Stack Developer', marginL + 12, y, { width: contentW * 0.6 });
doc.font('Helvetica').fontSize(8.5).fillColor(LIGHT_TEXT);
doc.text('2023 – Present  |  Remote', marginL + contentW * 0.65, y, { width: contentW * 0.35, align: 'right' });
y = doc.y + 5;

bulletItem('Developed and delivered custom web applications for clients across Sri Lanka');
bulletItem('Built MERN stack solutions with responsive UI and backend API integration');
bulletItem('Handled end-to-end project lifecycle: requirements, UI/UX, development, deployment');
bulletItem('Integrated Stripe payment gateway and third-party REST APIs for e-commerce clients');
y += 6;

// Experience 2
doc.font('Helvetica-Bold').fontSize(10).fillColor(DARK);
doc.text('Backend Development Intern (Self-Directed)', marginL + 12, y, { width: contentW * 0.6 });
doc.font('Helvetica').fontSize(8.5).fillColor(LIGHT_TEXT);
doc.text('2024  |  Personal / Academic', marginL + contentW * 0.65, y, { width: contentW * 0.35, align: 'right' });
y = doc.y + 5;

bulletItem('Built and tested production-style REST APIs using Spring Boot framework');
bulletItem('Implemented JWT-based authentication with Role-Based Access Control (RBAC)');
bulletItem('Designed normalized database schemas for multi-entity relational systems');
bulletItem('Used Postman for comprehensive API testing and documentation');
y += 6;

// Experience 3
doc.font('Helvetica-Bold').fontSize(10).fillColor(DARK);
doc.text('Open Source Contributor & Community Learner', marginL + 12, y, { width: contentW * 0.6 });
doc.font('Helvetica').fontSize(8.5).fillColor(LIGHT_TEXT);
doc.text('Ongoing', marginL + contentW * 0.65, y, { width: contentW * 0.35, align: 'right' });
y = doc.y + 5;

bulletItem('Actively contributes to GitHub repositories and maintains personal projects');
bulletItem('Engages with developer communities, technical forums, and online learning');
bulletItem('Continuously upskills in modern frameworks, cloud services, and DevOps tooling');

// ════════════════════════════════════════════════
// PROJECTS
// ════════════════════════════════════════════════
sectionHeader('Key Projects');

const projects = [
  {
    name: 'Multi-Vendor eCommerce System',
    tech: 'Spring Boot, JWT, REST API, MySQL',
    desc: 'Backend platform with role-based access (Admin, Vendor, Customer), product management, vendor onboarding, and JWT auth.',
  },
  {
    name: 'Grocery Delivery Website',
    tech: 'React.js, Node.js, Express.js, MongoDB, Stripe',
    desc: 'Full-stack delivery platform with cart management, order tracking, and Stripe payment integration.',
  },
  {
    name: 'Task Management App',
    tech: 'React.js, Node.js, MongoDB, JWT',
    desc: 'Productivity app with authentication, task CRUD, priority labels, deadlines, and responsive dashboard.',
  },
  {
    name: 'Student Result Management System',
    tech: 'Java, Spring Boot, MySQL, REST API',
    desc: 'Backend system for academic records, grade computation, report generation with secured CRUD endpoints.',
  },
  {
    name: 'Real-Time Chat Application',
    tech: 'Node.js, Socket.IO, Express.js, MongoDB',
    desc: 'Real-time messaging with WebSocket communication, user rooms, and persistent message history.',
  },
];

projects.forEach((proj) => {
  doc.font('Helvetica-Bold').fontSize(9.2).fillColor(DARK);
  doc.text(proj.name, marginL + 12, y, { continued: true });
  doc.font('Helvetica').fontSize(8).fillColor(LIGHT_TEXT);
  doc.text('  —  ' + proj.tech);
  y = doc.y + 1;
  doc.font('Helvetica').fontSize(8.5).fillColor(TEXT);
  doc.text(proj.desc, marginL + 22, y, { width: contentW - 30, lineGap: 1 });
  y = doc.y + 7;
});

// ════════════════════════════════════════════════
// EDUCATION
// ════════════════════════════════════════════════
sectionHeader('Education');

const education = [
  {
    degree: 'Higher Diploma in Software Engineering (Reading)',
    inst: 'Cardiff Metropolitan University, UK — via ICBT Batticaloa',
    year: '2023 – Present',
  },
  {
    degree: 'Diploma in Information Technology — OTHM Level 3',
    inst: 'ICBT Batticaloa',
    year: '2022 – 2023',
  },
  {
    degree: 'G.C.E. Ordinary Level — Results: 4A, 2B, 3C',
    inst: '',
    year: '2019',
  },
];

education.forEach((edu) => {
  doc.font('Helvetica-Bold').fontSize(9.5).fillColor(DARK);
  doc.text(edu.degree, marginL + 12, y, { width: contentW * 0.7 });
  doc.font('Helvetica').fontSize(8.5).fillColor(LIGHT_TEXT);
  doc.text(edu.year, marginL + contentW * 0.72, y, { width: contentW * 0.28, align: 'right' });
  y = doc.y + 1;
  if (edu.inst) {
    doc.font('Helvetica').fontSize(8.5).fillColor(LIGHT_TEXT);
    doc.text(edu.inst, marginL + 12, y, { width: contentW });
    y = doc.y;
  }
  y += 8;
});

// ════════════════════════════════════════════════
// LANGUAGES
// ════════════════════════════════════════════════
sectionHeader('Languages');
doc.font('Helvetica').fontSize(9.2).fillColor(TEXT);

const langs = [
  { name: 'Tamil', level: 'Native' },
  { name: 'English', level: 'Professional Working Proficiency' },
  { name: 'Sinhala', level: 'Conversational' },
];

langs.forEach((lang) => {
  doc.font('Helvetica-Bold').fontSize(9).fillColor(DARK);
  doc.text(lang.name + ': ', marginL + 12, y, { continued: true });
  doc.font('Helvetica').fontSize(9).fillColor(TEXT);
  doc.text(lang.level);
  y = doc.y + 3;
});

// ════════════════════════════════════════════════
// FOOTER
// ════════════════════════════════════════════════
y = pageH - 35;
drawLine(y, DIVIDER);
y += 8;
doc.font('Helvetica').fontSize(7.5).fillColor(LIGHT_TEXT);
doc.text(
  'References available upon request  •  Portfolio: mohamedinshaf.dev',
  marginL, y, { width: contentW, align: 'center' }
);

doc.end();

stream.on('finish', () => {
  console.log('✅ Professional ATS-friendly CV generated successfully!');
});

