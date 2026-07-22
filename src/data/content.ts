import { FAQItem, ModuleItem, StatItem, TestimonialItem, CompanyValue, IndustryUseCase } from '../types';

export const MODULES_DATA: ModuleItem[] = [
  {
    id: 'crm',
    slug: 'crm',
    name: 'CRM',
    shortTagline: 'Customer Relationship Management',
    description: 'Transform raw inquiries into loyal high-value clients with automated lead routing, deal pipeline tracking, and unified 360° customer history.',
    badge: 'Sales & Growth',
    iconName: 'Users',
    capabilities: [
      'Intelligent Lead Capture & Automated Scoring',
      'Multi-stage Visual Deal Pipeline Management',
      'Account History, Contact Notes & Activity Logs',
      'Automated Follow-ups & Task Reminders',
      'Real-Time Sales Forecasting & Revenue Analytics'
    ],
    keyOutcome: '35% Higher Sales Pipeline Velocity',
    mockupType: 'crm',
    problemSolved: 'Sales teams waste up to 40% of their day toggling between email threads, spreadsheets, and manual entry, leading to cold leads, delayed follow-ups, and inaccurate revenue projections.',
    targetAudience: 'B2B Sales Organizations, High-growth Startups, Consultancies, Commercial Real Estate, and Enterprise Sales Teams.',
    featureCategories: [
      {
        title: 'Lead & Contact Intelligence',
        iconName: 'UserCheck',
        items: [
          'Automatic lead capture from website forms, emails, and phone calls',
          'Behavioral lead scoring and automatic routing based on deal size & territory',
          'Unified contact timelines showing emails, calls, notes, and purchases',
          'Duplication detection and automated lead enrichment'
        ]
      },
      {
        title: 'Pipeline & Deal Management',
        iconName: 'Kanban',
        items: [
          'Drag-and-drop visual sales pipelines customized to your sales stages',
          'Automated deal rotting alerts when leads sit idle for too long',
          'Quotations and proposal generator with direct e-signature triggers',
          'Multi-currency support with dynamic exchange rate conversions'
        ]
      },
      {
        title: 'Sales Automation & Analytics',
        iconName: 'BarChart3',
        items: [
          'Automated email drip sequences and follow-up task creation',
          'AI-assisted win/loss deal forecasting and quota tracking',
          'Individual and team sales activity leaderboards and performance metrics',
          'Seamless handoff to Onboarding and Finance modules upon deal closing'
        ]
      }
    ],
    processSteps: [
      {
        step: 1,
        title: 'Lead Ingestion & Scoring',
        description: 'Inbound inquiries from web forms, ad campaigns, and cold outreach are immediately centralized and assigned a score based on company criteria.'
      },
      {
        step: 2,
        title: 'Smart Pipeline Engagement',
        description: 'Sales reps manage deals across customizable drag-and-drop pipelines with automated reminders for calls, demos, and follow-up quotes.'
      },
      {
        step: 3,
        title: 'Automated Proposal Generation',
        description: 'Generate branded, multi-line-item proposals and contracts directly from deal data with one click.'
      },
      {
        step: 4,
        title: 'Seamless Operational Handoff',
        description: 'When a deal turns "Won", Offcera automatically triggers workspace onboarding projects and creates invoice drafts in Finance.'
      }
    ],
    benefits: [
      {
        metric: '35%',
        label: 'Faster Pipeline Velocity',
        description: 'Reduce the time leads spend sitting idle between outreach stages.'
      },
      {
        metric: '4x',
        label: 'More Qualified Follow-ups',
        description: 'Automated task queues ensure zero high-intent prospects fall through the cracks.'
      },
      {
        metric: '98%',
        label: 'Forecast Accuracy',
        description: 'Real-time pipeline data gives executives reliable revenue visibility.'
      }
    ],
    relatedModuleIds: ['hrms', 'finance-ops', 'workspace']
  },
  {
    id: 'hrms',
    slug: 'hrms',
    name: 'HRMS',
    shortTagline: 'Human Resource Management System',
    description: 'Empower your workforce with automated onboarding, biometric attendance, seamless leave processing, and automated payroll computations.',
    badge: 'People & Operations',
    iconName: 'UserCheck',
    capabilities: [
      'Centralized Digital Employee Master Records',
      'Attendance Tracking & Geofenced Check-ins',
      'Automated Leave Request & Approval Workflows',
      'Integrated Tax & Compliance Payroll Generator',
      'Performance Appraisals & Goal Tracking'
    ],
    keyOutcome: '70% Reduced HR Administrative Overhead',
    mockupType: 'hrms',
    problemSolved: 'HR departments struggle with paper-heavy onboarding, manual attendance calculations, error-prone payroll processing, and disconnected employee record storage across disparate files.',
    targetAudience: 'Growing mid-market companies, enterprise employers with remote or distributed workforces, and multi-branch operations.',
    featureCategories: [
      {
        title: 'Employee Lifecycle & Onboarding',
        iconName: 'UserPlus',
        items: [
          'Digital onboarding workflows with e-signatures and document uploads',
          'Centralized digital employee repository with customizable profile fields',
          'Organizational chart visualization with dynamic reporting hierarchies',
          'Asset tracking for company laptops, security badges, and equipment'
        ]
      },
      {
        title: 'Attendance & Leave Management',
        iconName: 'Clock',
        items: [
          'Biometric machine integration and geofenced mobile check-in',
          'Customizable leave policies (Paid, Casual, Sick, Maternity/Paternity)',
          'Multi-level approval workflows with automated manager notifications',
          'Shift scheduling and overtime rule calculations'
        ]
      },
      {
        title: 'Payroll & Compliance',
        iconName: 'Calculator',
        items: [
          'One-click statutory payroll calculation with tax deductions & benefits',
          'Automated digital payslip generation and distribution via employee portal',
          'Reimbursement claim processing with receipt scan attachments',
          'Audit-ready tax reports and bank salary transfer file exports'
        ]
      }
    ],
    processSteps: [
      {
        step: 1,
        title: 'Digital Onboarding',
        description: 'New hires complete personal profiles, upload verification documents, and sign contracts digitally before their start date.'
      },
      {
        step: 2,
        title: 'Automated Attendance Capture',
        description: 'Employee time logs are captured via biometric integration, web portal, or geofenced mobile apps automatically.'
      },
      {
        step: 3,
        title: 'Leave & Reimbursement Approvals',
        description: 'Requests route dynamically to line managers with real-time balance calculations and policy validation.'
      },
      {
        step: 4,
        title: 'One-Click Payroll Run',
        description: 'Calculate net salaries, taxes, allowances, and deductions instantly, generating bank transfer files and individual payslips.'
      }
    ],
    benefits: [
      {
        metric: '70%',
        label: 'Reduced HR Admin Overhead',
        description: 'Eliminate manual data entry and paper-based approval routing.'
      },
      {
        metric: '100%',
        label: 'Statutory Compliance',
        description: 'Automated calculations adhere strictly to regional labor and tax laws.'
      },
      {
        metric: '2 Days',
        label: 'Saved Per Month',
        description: 'Payroll processing time cut from days down to minutes.'
      }
    ],
    relatedModuleIds: ['crm', 'finance-ops', 'workspace']
  },
  {
    id: 'erp',
    slug: 'erp',
    name: 'ERP',
    shortTagline: 'Enterprise Resource Planning',
    description: 'Gain real-time oversight over inventory, procurement, supplier relations, and cross-department resource distribution without spreadsheet friction.',
    badge: 'Supply & Operations',
    iconName: 'Boxes',
    capabilities: [
      'Real-Time Stock Level & Low-Stock Alerts',
      'Purchase Requisition & Vendor Management',
      'Automated Work Order & Resource Allocation',
      'Multi-Warehouse Logistics Tracking',
      'Cross-departmental Inventory Synchronization'
    ],
    keyOutcome: '99.2% Inventory Accuracy Across Branches',
    mockupType: 'erp',
    problemSolved: 'Fragmented supply chains cause stockouts, overpurchasing, untracked inventory spoilage, and misaligned production schedules between procurement and sales teams.',
    targetAudience: 'Manufacturers, Wholesale Distributors, Multi-location Retailers, Logistics Providers, and E-commerce Brands.',
    featureCategories: [
      {
        title: 'Inventory & Stock Control',
        iconName: 'Boxes',
        items: [
          'Multi-warehouse SKU tracking with serial number & batch tracking',
          'Automated reorder point triggers and low-stock alerts',
          'Stock transfer management between warehouses with audit trails',
          'Barcode scanning integration for fast stock receiving and dispatch'
        ]
      },
      {
        title: 'Procurement & Vendor Portal',
        iconName: 'ShoppingBag',
        items: [
          'Purchase requisitions, purchase orders (PO), and goods received notes (GRN)',
          'Vendor performance analytics, lead times, and rating scorecards',
          'Automated 3-way matching between PO, GRN, and vendor invoice',
          'Contract pricing terms and volume discount management'
        ]
      },
      {
        title: 'Production & Work Orders',
        iconName: 'Cpu',
        items: [
          'Bill of Materials (BOM) management for multi-stage assembly',
          'Work order scheduling and machine capacity planning',
          'Real-time material consumption and wastage tracking',
          'Quality assurance (QA) inspection checklists and defect logs'
        ]
      }
    ],
    processSteps: [
      {
        step: 1,
        title: 'Stock Demand Forecasting',
        description: 'Offcera analyzes historical sales data from CRM to project upcoming inventory requirements and auto-suggest purchase orders.'
      },
      {
        step: 2,
        title: 'Procurement & Vendor Dispatch',
        description: 'Purchase orders are sent automatically to preferred suppliers with tracked confirmation milestones.'
      },
      {
        step: 3,
        title: 'Warehouse Receiving & QA',
        description: 'Warehouse teams scan incoming shipments, log batches, perform QA checks, and update stock balances in real time.'
      },
      {
        step: 4,
        title: 'Multi-Channel Fulfillment',
        description: 'Sales orders automatically reserve stock, generate pick-pack-ship manifests, and notify customers.'
      }
    ],
    benefits: [
      {
        metric: '99.2%',
        label: 'Stock Level Accuracy',
        description: 'Real-time barcode tracking prevents ghost inventory and discrepancies.'
      },
      {
        metric: '25%',
        label: 'Lower Holding Costs',
        description: 'Automated reorder triggers optimize working capital tied in stock.'
      },
      {
        metric: '0',
        label: 'Unplanned Stockouts',
        description: 'Predictive demand alerts ensure fast-moving items never run out.'
      }
    ],
    relatedModuleIds: ['finance-ops', 'support-marketing', 'crm']
  },
  {
    id: 'finance-ops',
    slug: 'finance-ops',
    name: 'Finance & Ops',
    shortTagline: 'Financial Management & Accounting',
    description: 'Streamline multi-currency invoicing, operational expense tracking, departmental budgeting, and executive financial health dashboards.',
    badge: 'Financial Control',
    iconName: 'CreditCard',
    capabilities: [
      'Instant GST/VAT Compliant Invoicing & Billing',
      'Corporate Expense Approvals & Receipt Vault',
      'Departmental Budget Allocation & Variance Tracking',
      'Automated Bank Reconciliation & P&L Reports',
      'Audit-Ready Financial Statements & Export'
    ],
    keyOutcome: '100% Tax & Compliance Readiness',
    mockupType: 'finance',
    problemSolved: 'Delayed client invoicing, manual expense receipts, untracked departmental overspending, and painful month-end accounting reconciliation bottlenecks.',
    targetAudience: 'CFOs, Finance Controllers, Accounting Departments, Professional Service Firms, and Enterprise Leadership.',
    featureCategories: [
      {
        title: 'Invoicing & Revenue Management',
        iconName: 'Receipt',
        items: [
          'Automated GST/VAT compliant invoice creation directly from deals or work orders',
          'Recurring billing and subscription payment schedules with automated reminders',
          'Online payment gateway integrations (Stripe, Razorpay, Bank Transfer)',
          'Credit note management and customer ledger statements'
        ]
      },
      {
        title: 'Expense & Budget Control',
        iconName: 'Wallet',
        items: [
          'Employee expense claim submissions with mobile receipt OCR scanning',
          'Multi-tier expense approval hierarchies based on dollar thresholds',
          'Departmental budget allocation with real-time overspend alerts',
          'Vendor bill management and scheduled payment runs'
        ]
      },
      {
        title: 'Accounting & Reporting',
        iconName: 'PieChart',
        items: [
          'Automated double-entry general ledger posting for all transactions',
          'Real-time P&L, Balance Sheet, Cash Flow, and Trial Balance generation',
          'Bank feed integration with smart automated transaction reconciliation',
          'Multi-entity and multi-currency consolidation'
        ]
      }
    ],
    processSteps: [
      {
        step: 1,
        title: 'Automated Billing Trigger',
        description: 'Completed milestones in Workspace or signed deals in CRM generate accurate tax invoices automatically.'
      },
      {
        step: 2,
        title: 'Expense Ingestion & Approvals',
        description: 'Receipts are scanned, auto-categorized, and routed to department heads for approval.'
      },
      {
        step: 3,
        title: 'Smart Bank Reconciliation',
        description: 'Offcera matches incoming bank feeds with open invoices and recorded payments effortlessly.'
      },
      {
        step: 4,
        title: 'Executive Financial Dashboards',
        description: 'Leadership views real-time cash flow, profit margins, and departmental spend against budgets.'
      }
    ],
    benefits: [
      {
        metric: '100%',
        label: 'Tax & Audit Readiness',
        description: 'Every transaction is timestamped, backed by receipts, and fully compliant.'
      },
      {
        metric: '5x',
        label: 'Faster Invoice Collection',
        description: 'Automated payment links and reminders speed up accounts receivable.'
      },
      {
        metric: '100%',
        label: 'Real-Time Visibility',
        description: 'Know your exact financial health without waiting for month-end close.'
      }
    ],
    relatedModuleIds: ['crm', 'erp', 'hrms']
  },
  {
    id: 'support-marketing',
    slug: 'support-marketing',
    name: 'Support & Marketing',
    shortTagline: 'Helpdesk & Customer Engagement',
    description: 'Deliver exceptional omnichannel customer service while driving targeted marketing campaigns that convert prospects into advocates.',
    badge: 'Customer Delight',
    iconName: 'Headphones',
    capabilities: [
      'Omnichannel Helpdesk & Ticket Routing (SLA-driven)',
      'Automated Customer Campaign & Email Sequences',
      'Knowledge Base & Self-Service Portal Integration',
      'Customer Satisfaction (CSAT) Feedback Loops',
      'Real-time Support Agent Productivity Analytics'
    ],
    keyOutcome: '4x Faster Average Ticket Resolution',
    mockupType: 'support',
    problemSolved: 'Siloed customer support teams lack context from sales history, leading to frustating repitition for customers, missed SLAs, and disjointed marketing communications.',
    targetAudience: 'Customer Success Teams, Technical Support Helpdesks, Client Service Agencies, and Marketing Teams.',
    featureCategories: [
      {
        title: 'Omnichannel Ticket Helpdesk',
        iconName: 'LifeBuoy',
        items: [
          'Unified inbox consolidating tickets from email, web chat, phone, and social media',
          'SLA-driven ticket routing based on urgency, topic, and agent availability',
          'Shared canned responses, internal ticket notes, and collision detection',
          'Automated escalation rules for approaching SLA breaches'
        ]
      },
      {
        title: 'Marketing Automation & Journeys',
        iconName: 'Send',
        items: [
          'Targeted customer segmentation based on purchase history and usage data',
          'Automated email campaign builder with personalizations and link tracking',
          'Net Promoter Score (NPS) and CSAT survey distribution',
          'Campaign ROI tracking linked directly to revenue closed in CRM'
        ]
      },
      {
        title: 'Knowledge Base & Self-Service',
        iconName: 'BookOpen',
        items: [
          'Searchable customer self-service portal for FAQs and user guides',
          'Internal agent knowledge base for standardized troubleshooting',
          'Automated ticket suggestions as customers type inquiries',
          'Feedback analytics on article helpfulness ratings'
        ]
      }
    ],
    processSteps: [
      {
        step: 1,
        title: 'Omnichannel Ingestion',
        description: 'Customer requests from email, web forms, or chat convert into tickets instantly with priority SLA tags.'
      },
      {
        step: 2,
        title: 'Contextual Ticket Resolution',
        description: 'Agents view the customer’s full CRM purchase history and prior interactions directly alongside the ticket.'
      },
      {
        step: 3,
        title: 'Automated CSAT Feedback',
        description: 'Upon ticket resolution, an automated rating survey is sent to measure customer satisfaction.'
      },
      {
        step: 4,
        title: 'Targeted Nurture Journeys',
        description: 'Delighted customers automatically enter upsell or educational marketing campaigns.'
      }
    ],
    benefits: [
      {
        metric: '4x',
        label: 'Faster Ticket Resolution',
        description: 'Complete customer CRM context equips support agents to resolve issues on first contact.'
      },
      {
        metric: '94%',
        label: 'Average CSAT Score',
        description: 'SLA enforcement and prompt resolutions delight your client base.'
      },
      {
        metric: '45%',
        label: 'Deflection via Self-Service',
        description: 'Empower users with a searchable knowledge portal.'
      }
    ],
    relatedModuleIds: ['crm', 'workspace', 'finance-ops']
  },
  {
    id: 'workspace',
    slug: 'workspace',
    name: 'Workspace',
    shortTagline: 'Unified Team Collaboration Hub',
    description: 'Bridge team communication with centralized project boards, secure document storage, task delegation, and company-wide news broadcasts.',
    badge: 'Team Productivity',
    iconName: 'LayoutGrid',
    capabilities: [
      'Agile Kanban & List View Task Management',
      'Secure Company Document Vault & Access Control',
      'Internal Announcement Hub & Team Noticeboard',
      'Cross-Functional Project Milestones & Gantt Views',
      'Seamless Threaded Context Discussions'
    ],
    keyOutcome: 'Zero Siloed Knowledge Across Teams',
    mockupType: 'workspace',
    problemSolved: 'Teams waste hours searching across chat apps, cloud drives, and email threads for project files, resulting in missed deadlines and uncoordinated work.',
    targetAudience: 'All internal departments, project managers, remote teams, cross-functional project squads, and company executives.',
    featureCategories: [
      {
        title: 'Project & Task Management',
        iconName: 'CheckSquare',
        items: [
          'Kanban boards, list views, timeline Gantt charts, and calendar views',
          'Subtask breakdowns, time tracking logs, and task dependencies',
          'Automated recurring tasks for regular weekly operational routines',
          'Custom task fields and tags for department-specific workflows'
        ]
      },
      {
        title: 'Document Vault & Knowledge Hub',
        iconName: 'FolderGit2',
        items: [
          'Centralized document repository with version history and permissions',
          'Collaborative document editing with inline comments and task mentions',
          'Granular access controls (Public, Department-only, Executive-only)',
          'Fast full-text document search across PDFs, docs, and attachments'
        ]
      },
      {
        title: 'Team Communication & Notices',
        iconName: 'MessageSquare',
        items: [
          'Company-wide news broadcast hub for official announcements',
          'Threaded discussion forums attached to specific projects and client accounts',
          '@mentions and notification preferences to keep teams aligned',
          'Daily digest emails summarizing task deadlines and updates'
        ]
      }
    ],
    processSteps: [
      {
        step: 1,
        title: 'Project Creation & Templates',
        description: 'Launch client projects instantly from pre-configured workflow templates with milestones pre-assigned.'
      },
      {
        step: 2,
        title: 'Task Delegation & Tracking',
        description: 'Assign tasks to team members with clear due dates, priority levels, and linked reference documents.'
      },
      {
        step: 3,
        title: 'Centralized File Collaboration',
        description: 'Store and review project assets directly within task threads without emailing attachments back and forth.'
      },
      {
        step: 4,
        title: 'Real-time Progress Visibility',
        description: 'Managers monitor project completion percentages, bottlenecks, and team workloads live.'
      }
    ],
    benefits: [
      {
        metric: '100%',
        label: 'Knowledge Centralization',
        description: 'Stop losing critical documentation in personal email inboxes.'
      },
      {
        metric: '30%',
        label: 'Higher On-Time Delivery',
        description: 'Clear milestone tracking and task dependencies eliminate project delays.'
      },
      {
        metric: '5 hrs',
        label: 'Saved Per Employee/Week',
        description: 'Cut down time spent hunting for files and status updates.'
      }
    ],
    relatedModuleIds: ['crm', 'hrms', 'support-marketing']
  }
];

export const STATS_DATA: StatItem[] = [
  {
    number: '2022',
    numericValue: 2022,
    label: 'Codecera Founded',
    sublabel: 'Established as a premier enterprise technology solutions pioneer.',
    highlight: 'Parent Company Legacy'
  },
  {
    number: '2026',
    numericValue: 2026,
    label: 'Offcera Flagship Launch',
    sublabel: 'Unveiling the next-generation unified business SaaS suite.',
    highlight: 'Product Milestone'
  },
  {
    number: '10+',
    numericValue: 10,
    suffix: '+',
    label: 'Companies Onboarded',
    sublabel: 'Powering mission-critical CRM, HRMS, and ERP operations.',
    highlight: 'Proven Adoption'
  },
  {
    number: '100%',
    numericValue: 100,
    suffix: '%',
    label: 'Tailored Flexibility',
    sublabel: 'Available as standard off-the-shelf or fully bespoke builds.',
    highlight: 'Custom Architecture'
  }
];

export const DIFFERENTIATORS = [
  {
    id: 'unified-ops',
    title: 'All-in-One Operating System',
    shortDesc: 'Replace 6+ disconnected software subscriptions with one unified database and interface.',
    fullDesc: 'Most growing companies suffer from "SaaS fragmentation"—paying separate bills for CRM, HR software, project tools, invoicing, and helpdesks. Offcera brings all 6 core pillars under one roof with a single source of truth.',
    icon: 'Layers',
    bullets: [
      'Single database eliminating duplicate customer & employee data entry',
      'Lower total cost of software ownership compared to multiple individual apps',
      'Unified admin control panel for employee access & security permissions'
    ]
  },
  {
    id: 'customization',
    title: '100% Bespoke Customization',
    shortDesc: 'Tailored by Codecera engineers to match your exact workflows and approval hierarchies.',
    fullDesc: 'Standard SaaS forces your business to adapt its real-world processes to fit rigid software limits. With Offcera, Codecera’s engineering team custom-builds database schemas, UI screens, custom fields, and specific workflow rules tailored to your exact operational model.',
    icon: 'Sliders',
    bullets: [
      'Custom database fields, tags, and approval routing matrices',
      'Bespoke UI layouts adapted to your industry terminology',
      'Direct API integrations with proprietary or legacy backends'
    ]
  },
  {
    id: 'codecera-engineering',
    title: 'Engineered by Codecera',
    shortDesc: 'Backed by Codecera’s proven technical engineering expertise and security standards.',
    fullDesc: 'Codecera (founded 2022) brings years of experience crafting high-concurrency enterprise applications. Offcera is built on modern, scalable architecture designed for zero downtime and bank-grade data security.',
    icon: 'Code2',
    bullets: [
      'Enterprise-grade TypeScript and microservice infrastructure',
      'End-to-end encryption for data in transit and at rest',
      'Dedicated engineering support and continuous security monitoring'
    ]
  },
  {
    id: 'infinite-scale',
    title: 'Infinite Enterprise Scale',
    shortDesc: 'From 15 employees to thousands of global team members without performance lag.',
    fullDesc: 'Whether you are a fast-growing 20-person agency or a multi-branch corporate conglomerate, Offcera scales seamlessly. Cloud-native architecture handles millions of records without slowing down your day-to-day work.',
    icon: 'TrendingUp',
    bullets: [
      'Multi-tenant cloud architecture with isolated customer databases',
      'Automated load balancing and high-throughput data processing',
      'Global multi-region hosting options for strict data residency requirements'
    ]
  },
  {
    id: 'zero-silos',
    title: 'Zero Data Silos',
    shortDesc: 'Sales deals instantly create workspace projects and invoice drafts automatically.',
    fullDesc: 'When a sales rep closes a deal in CRM, Offcera automatically initiates employee onboarding tasks in HRMS, sets up project boards in Workspace, and generates billing drafts in Finance—eliminating manual handoffs completely.',
    icon: 'Zap',
    bullets: [
      'Cross-module automation triggers without third-party middleware',
      '360-degree customer activity history accessible across support and sales',
      'Unified executive analytics spanning revenue, HR headcount, and inventory'
    ]
  },
  {
    id: 'white-glove-support',
    title: 'Dedicated Onboarding & Support',
    shortDesc: 'Enjoy white-glove data migration, employee training, and direct technical account management.',
    fullDesc: 'We don’t just give you a login link and leave you to figure it out. Codecera provides a dedicated implementation specialist who assists with data migration, system configuration, staff training, and post-launch support.',
    icon: 'ShieldCheck',
    bullets: [
      'Guided legacy data extraction and seamless migration services',
      'Interactive department-by-department staff training sessions',
      'Guaranteed SLA response times and dedicated account manager'
    ]
  }
];

export const COMPARISON_DATA = {
  standard: {
    title: 'Standard Offcera',
    badge: 'Ready to Deploy',
    subtitle: 'Ready-to-Use Operational Suite',
    target: 'Ideal for fast-growing businesses needing robust, standard workflows out of the box with zero waiting time.',
    timeline: 'Deployable in 48-72 hours',
    features: [
      'Immediate access to all 6 core modules (CRM, HRMS, ERP, Finance, Support, Workspace)',
      'Pre-configured industry best-practice workflows, stages, and pipelines',
      'Standard role-based security permissions (Admin, Manager, Staff)',
      'Automated daily cloud backups & standard SSL bank-grade encryption',
      'Priority ticket and email support with dedicated setup guides',
      'Exportable financial statements, CSV data dumps, and PDF reports'
    ]
  },
  customized: {
    title: 'Customized Offcera',
    badge: 'Bespoke Enterprise',
    subtitle: 'Tailored Enterprise Ecosystem',
    target: 'Ideal for established enterprises with custom business processes, specialized APIs, or legacy database integrations.',
    timeline: 'Custom delivery schedule based on agreed scope (2-6 weeks)',
    features: [
      'Everything in Standard, plus fully custom module architecture and database design',
      'Tailored UI screens, unique field types, and specialized approval workflows',
      'Direct API connectors with custom software, hardware devices, or legacy ERPs',
      'Custom role-based permissions, multi-branch approval matrices, and audit trail logs',
      'Dedicated Codecera technical project manager & custom SLA uptime guarantees',
      'Bespoke BI analytics dashboards, custom automated document builders, and branded portals'
    ]
  }
};

export const CUSTOMIZATION_WORKFLOW = [
  {
    step: '01',
    title: 'Discovery & Requirement Mapping',
    desc: 'Codecera’s engineering team meets with your department heads to audit existing tools, document custom workflow requirements, and map out desired data models.'
  },
  {
    step: '02',
    title: 'Architecture & Technical Scoping',
    desc: 'We draft a precise technical blueprint outlining custom database schemas, API connectors, permission matrices, and UI wireframes for your approval.'
  },
  {
    step: '03',
    title: 'Bespoke Engineering & Testing',
    desc: 'Our developers customize Offcera, build proprietary integrations, migrate legacy data securely, and conduct rigorous quality assurance and user acceptance testing.'
  },
  {
    step: '04',
    title: 'Onboarding & Deployment',
    desc: 'We deploy your customized Offcera environment, train your staff across departments, provide user documentation, and offer ongoing SLA maintenance.'
  }
];

export const INDUSTRY_USE_CASES: IndustryUseCase[] = [
  {
    id: 'services',
    industry: 'Professional Services & Consultancies',
    iconName: 'Briefcase',
    title: 'End-to-End Client & Project Operations',
    description: 'Track client inquiries in CRM, assign billable tasks in Workspace, log employee hours in HRMS, and issue automated multi-currency invoices in Finance.',
    keyWorkflows: ['Pipeline-to-Project Conversion', 'Timesheet-Based Invoicing', 'Client Portal Sharing']
  },
  {
    id: 'manufacturing',
    industry: 'Manufacturing & Distribution',
    iconName: 'Factory',
    title: 'Supply Chain & Multi-Warehouse Control',
    description: 'Manage raw material procurement in ERP, track production work orders, monitor warehouse stock via barcode scanning, and streamline factory staff attendance.',
    keyWorkflows: ['Bill of Materials (BOM)', 'Low-Stock Procurement', 'Biometric Attendance']
  },
  {
    id: 'retail',
    industry: 'Multi-Branch Retail & E-Commerce',
    iconName: 'Store',
    title: 'Centralized Inventory & Omni-Channel Support',
    description: 'Sync inventory across physical stores and online channels, manage vendor POs, handle customer return tickets in Support, and track profit margins live.',
    keyWorkflows: ['Multi-Branch Stock Sync', 'Omnichannel Helpdesk', 'Vendor 3-Way Matching']
  },
  {
    id: 'agencies',
    industry: 'Marketing & Creative Agencies',
    iconName: 'Palette',
    title: 'Agile Campaigns & Client Retainers',
    description: 'Nurture incoming agency leads, manage creative sprint boards in Workspace, track freelancer expenses in Finance, and deliver automated client performance updates.',
    keyWorkflows: ['Kanban Creative Sprint Boards', 'Retainer Subscription Billing', 'Campaign ROI Metrics']
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: '1',
    category: 'general',
    question: 'What is Offcera and how does it fit my organization?',
    answer: 'Offcera is an all-in-one business operations platform developed by Codecera (founded 2022). Unveiled in 2026, Offcera unifies 6 essential business pillars—CRM, HRMS, ERP, Finance & Ops, Support & Marketing, and Workspace Collaboration—into a single integrated software ecosystem. It replaces fragmented third-party software subscriptions with one unified database.'
  },
  {
    id: '2',
    category: 'customization',
    question: 'How does Standard Offcera differ from Customized Offcera?',
    answer: 'Standard Offcera is a pre-configured, ready-to-deploy platform with industry-standard best-practice workflows ready in 48-72 hours. Customized Offcera is tailored specifically by Codecera’s engineering team—modifying database structures, creating bespoke UI workflows, adding custom fields, and building direct API connectors to your legacy software or hardware systems.'
  },
  {
    id: '3',
    category: 'modules',
    question: 'Can we start with just one or two modules and add more later?',
    answer: 'Absolutely! Offcera is completely modular. You can start with CRM and HRMS today, and seamlessly activate ERP, Finance, or Support whenever your operational needs grow. Because all modules share the same core database, adding a new module requires zero data migration or reconfiguration.'
  },
  {
    id: '4',
    category: 'pricing',
    question: 'How is Offcera pricing structured?',
    answer: 'Offcera uses an enquiry-driven, transparent pricing model based on your module selection, user seat counts, and whether you choose Standard or Customized implementation. This ensures you only pay for what your business actually uses, without paying bloated SaaS package fees. Request a demo or submit an enquiry to receive a personalized proposal within 24 hours.'
  },
  {
    id: '5',
    category: 'customization',
    question: 'Can Offcera integrate with our existing software or biometric hardware?',
    answer: 'Yes! Offcera includes robust RESTful APIs and webhook triggers. With Customized Offcera, Codecera engineers build direct two-way integrations with payment gateways, legacy ERPs, bank accounts, accounting software, and physical biometric attendance devices.'
  },
  {
    id: '6',
    category: 'general',
    question: 'How long does implementation and staff onboarding take?',
    answer: 'Standard Offcera deployments are completed within 2 to 5 business days, including initial administrative setup and data upload. Customized Offcera projects generally take 2 to 6 weeks depending on custom code requirements, with dedicated milestone reviews and hands-on staff training.'
  },
  {
    id: '7',
    category: 'security',
    question: 'How is company data protected in Offcera?',
    answer: 'Data security is engineered directly into Offcera by Codecera. Offcera employs end-to-end TLS 1.3 encryption for data in transit, AES-256 encryption at rest, tenant database isolation, automated daily offsite backups, granular role-based access control (RBAC), and compliance with global data protection standards.'
  },
  {
    id: '8',
    category: 'general',
    question: 'Who is Codecera and what is their relationship to Offcera?',
    answer: 'Codecera is a technology engineering firm founded in 2022 specializing in high-concurrency enterprise software and digital transformation. Offcera is Codecera’s flagship SaaS product line launched in 2026, combining Codecera’s technical craftsmanship with a modular operational software suite.'
  },
  {
    id: '9',
    category: 'modules',
    question: 'Does Offcera support multi-currency and multi-branch setups?',
    answer: 'Yes, Offcera supports multi-branch organizational structures, allowing parent companies to manage subsidiary branches with isolated inventory, location-specific staff check-ins, and multi-currency invoicing with dynamic conversion logs.'
  },
  {
    id: '10',
    category: 'security',
    question: 'Where is our data hosted and can we request on-premises deployment?',
    answer: 'Offcera is hosted by default on secure, high-availability cloud infrastructure. For enterprise clients requiring strict data sovereignty or on-premises server environments, Customized Offcera offers private cloud or dedicated local server installation options.'
  },
  {
    id: '11',
    category: 'support',
    question: 'What kind of customer support and SLA do you offer?',
    answer: 'All Offcera plans include dedicated onboarding assistance and email/ticket support. Customized Offcera plans include a dedicated technical account manager from Codecera, direct phone escalation channels, and guaranteed 99.9% uptime SLAs.'
  },
  {
    id: '12',
    category: 'support',
    question: 'How do you handle legacy data migration from spreadsheets or old software?',
    answer: 'Our implementation team assists with automated CSV/Excel data cleaning and ingestion during onboarding. We ensure your historical contacts, employee records, product SKUs, and accounting ledger opening balances transfer smoothly without data loss.'
  },
  {
    id: '13',
    category: 'pricing',
    question: 'Are there hidden fees for software updates or maintenance?',
    answer: 'No hidden fees. Standard platform updates, security patches, and cloud infrastructure maintenance are included in your agreement. Any optional future bespoke feature development is scoped transparently upfront with Codecera.'
  },
  {
    id: '14',
    category: 'modules',
    question: 'Can employees access Offcera on mobile devices?',
    answer: 'Yes! Offcera features a fully responsive, mobile-first design accessible on smartphones and tablets for field sales reps, remote employees submitting attendance check-ins, or executives reviewing real-time dashboards on the go.'
  },
  {
    id: '15',
    category: 'general',
    question: 'How can we schedule a personalized product demonstration?',
    answer: 'Simply click "Request a Demo" or navigate to our Contact page. Select the modules you are interested in testing, and our solutions consultant will contact you within 24 hours to conduct a live, customized walkthrough.'
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: '1',
    quote: "Replacing three separate tools with Offcera's CRM and HRMS transformed our daily operations. Sales lead handoffs to operations are seamless, and our HR team saves over 20 hours a week on payroll processing.",
    author: "Strategic Operations Director",
    role: "Head of Corporate Operations",
    company: "Apex Global Logistics",
    industry: "Logistics & Supply Chain",
    modulesUsed: ["CRM", "HRMS", "Finance & Ops"],
    challenge: "Managing 150+ operational staff using manual spreadsheets, leading to delayed invoice issuing and payroll calculation errors.",
    solution: "Deployed Offcera Standard with integrated HRMS biometric attendance and automated Finance billing triggers.",
    outcome: "Cut payroll processing from 5 days to 2 hours while improving billing speed by 40%."
  },
  {
    id: '2',
    quote: "We needed a customized ERP and workflow engine tailored specifically to our multi-warehouse manufacturing process. Codecera delivered a bespoke Offcera deployment that matched our exact requirements without standard SaaS compromises.",
    author: "Chief Executive Officer",
    role: "Managing Director",
    company: "Vanguard Precision Engineering",
    industry: "Manufacturing & Industrial",
    modulesUsed: ["ERP", "Workspace", "Finance & Ops"],
    challenge: "Complex Bill of Materials (BOM) for specialized machinery required custom assembly steps that off-the-shelf software could not handle.",
    solution: "Codecera engineered custom ERP work order modules and multi-branch warehouse tracking on Offcera.",
    outcome: "Achieved 99.4% inventory accuracy across 3 manufacturing plants and eliminated raw material stockouts."
  },
  {
    id: '3',
    quote: "The unified workspace and ticket management keep our global support team synchronized. Having customer history from the CRM directly visible inside support tickets reduced our ticket resolution times by over 50%.",
    author: "Vice President of Customer Experience",
    role: "VP Support Services",
    company: "Nexus Tech Enterprises",
    industry: "Enterprise Software",
    modulesUsed: ["Support & Marketing", "CRM", "Workspace"],
    challenge: "Support agents had zero visibility into account subscription status, causing repeated client frustration.",
    solution: "Integrated Support & Marketing with CRM to give support reps instant 360-degree account context.",
    outcome: "Average ticket resolution time dropped from 14 hours to 3.2 hours, with CSAT rising to 96%."
  },
  {
    id: '4',
    quote: "As an agency managing dozens of client accounts simultaneously, Offcera Workspace and CRM gave us complete clarity on project billable hours and pipeline forecasts.",
    author: "Managing Partner",
    role: "Creative Operations Lead",
    company: "Aura Creative Agency",
    industry: "Professional Services",
    modulesUsed: ["Workspace", "CRM", "Finance & Ops"],
    challenge: "Losing track of project scope creep and billable retainer hours across freelance creative teams.",
    solution: "Adopted Offcera Workspace Kanban boards with built-in time logs and recurring retainers in Finance.",
    outcome: "Increased agency billable utilization by 22% and reduced unpaid client invoice overdues to zero."
  },
  {
    id: '5',
    quote: "Onboarding 80+ new retail employees across 12 store branches was chaotic until we implemented Offcera HRMS. Digital contract signatures and automated attendance check-ins saved our HR department.",
    author: "Head of People & Culture",
    role: "HR Director",
    company: "Urban Style Retail Group",
    industry: "Retail & E-Commerce",
    modulesUsed: ["HRMS", "Workspace"],
    challenge: "High seasonal staff turnover resulted in mounds of paper documents and manual leave tracking.",
    solution: "Rolled out Offcera HRMS self-service mobile portal for geofenced check-ins and digital onboarding.",
    outcome: "Reduced HR paperwork by 90% and accelerated new hire onboarding time from 4 days to 45 minutes."
  },
  {
    id: '6',
    quote: "Codecera’s engineering team tailored Offcera to sync directly with our custom bank gateway and legacy POS hardware. The transition was smooth, fast, and professionally supported.",
    author: "Chief Information Officer",
    role: "VP of Technology",
    company: "Horizon Commercial Group",
    industry: "Financial & Real Estate",
    modulesUsed: ["Finance & Ops", "CRM", "ERP"],
    challenge: "Legacy POS hardware and custom internal database required specialized API bridging.",
    solution: "Codecera customized Offcera Finance & ERP with proprietary webhook middleware.",
    outcome: "Eliminated end-of-day cash reconciliation errors completely across all commercial branches."
  }
];

export const TIMELINE_EVENTS = [
  {
    year: '2022',
    title: 'Codecera Founded',
    description: 'Codecera was launched as a premier software engineering and custom technical solutions firm, delivering enterprise web systems, high-concurrency databases, and bespoke software to global clients.'
  },
  {
    year: '2024 - 2025',
    title: 'The Offcera R&D Phase',
    description: 'Codecera identified major operational friction in client organizations suffering from fragmented SaaS subscriptions. Extensive R&D led to the core architecture of a unified, modular business operating system.'
  },
  {
    year: '2026',
    title: 'Offcera Flagship Launch',
    description: 'Offcera officially launched as Codecera’s flagship 6-module operational suite. Onboarded over 10+ client enterprises across logistics, manufacturing, retail, and tech services.'
  },
  {
    year: 'Future',
    title: 'Continuous Innovation',
    description: 'Expanding advanced AI automation modules, cross-border compliance tooling, automated workflow intelligence, and deep API ecosystem connectors for modern enterprises.'
  }
];

export const COMPANY_VALUES: CompanyValue[] = [
  {
    id: '1',
    iconName: 'Cpu',
    title: 'Engineering Craftsmanship',
    description: 'We build systems with mathematical precision, prioritizing clean architecture, high concurrency, bank-grade security, and zero bloat.'
  },
  {
    id: '2',
    iconName: 'Layers',
    title: 'Unified Efficiency',
    description: 'We believe operations thrive when barriers are eliminated. One unified platform is always superior to six fragmented apps.'
  },
  {
    id: '3',
    iconName: 'Sliders',
    title: 'Tailored Adaptability',
    description: 'Every business is unique. We refuse to force rigid SaaS constraints onto real-world operational workflows.'
  },
  {
    id: '4',
    iconName: 'ShieldCheck',
    title: 'Uncompromised Integrity',
    description: 'Your business data is sacred. We enforce bank-grade security, complete transparency, and dedicated SLA commitments.'
  }
];
