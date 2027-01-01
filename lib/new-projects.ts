import type { Project } from './projects';

export const newProjects: Project[] = [
  {
    "id": 44,
    "slug": "supplydesk",
    "title": "Namariq SupplyDesk",
    "category": "Applications",
    "label": "FROM REQUEST TO RECEIPT.",
    "description": "An internal materials-request portal connecting branch requests, HR approvals, partial dispatches and delivery confirmations in one record.",
    "stack": [
      "Laravel 12",
      "React",
      "TypeScript",
      "Inertia",
      "MySQL"
    ],
    "url": "https://github.com/NinsonD/namariq-supplydesk",
    "repository": "namariq-supplydesk",
    "featured": false,
    "linkLabel": "View public case study",
    "note": "Public case study with synthetic demo records. No production deployment or operational access is represented.",
    "overview": "Branch staff request materials; Head Office HR reviews quantities, dispatches them in stages and follows up on delivery discrepancies. Role- and branch-based access, an audit timeline and PDF/Excel records keep the workflow accountable.",
    "highlights": [
      "Draft and submitted branch requests with catalogue search.",
      "Quantity approvals, partial dispatches, acknowledgements and discrepancy tracking.",
      "Role/branch access controls, audit history and PDF/Excel reporting."
    ],
    "media": {
      "kind": "image",
      "src": "/projects/supplydesk/request-approval.webp",
      "alt": "SupplyDesk HR review with synthetic demo records",
      "width": 1440,
      "height": 1000
    },
    "gallery": [
      {
        "kind": "image",
        "src": "/projects/supplydesk/request-approval.webp",
        "alt": "SupplyDesk HR review with synthetic demo records",
        "width": 1440,
        "height": 1000
      },
      {
        "kind": "image",
        "src": "/projects/supplydesk/request-form.webp",
        "alt": "SupplyDesk request form — synthetic demo",
        "width": 1440,
        "height": 1000
      },
      {
        "kind": "image",
        "src": "/projects/supplydesk/branch-dashboard.webp",
        "alt": "SupplyDesk branch dashboard — synthetic demo",
        "width": 1440,
        "height": 1000
      },
      {
        "kind": "image",
        "src": "/projects/supplydesk/hr-dashboard.webp",
        "alt": "SupplyDesk HR dashboard — synthetic demo",
        "width": 1440,
        "height": 1000
      }
    ],
    "mobileGallery": [
      {
        "src": "/projects/supplydesk/mobile-dashboard.webp",
        "alt": "SupplyDesk mobile request tracking — synthetic demo",
        "width": 390,
        "height": 844
      }
    ]
  },
  {
    "id": 45,
    "slug": "erp-partner-portal",
    "title": "ERP Partner Portal",
    "category": "Applications",
    "label": "PARTNER DATA. REVIEWED. CONNECTED.",
    "description": "A bilingual customer and supplier e-invoicing intake portal, with Accounts review and approved customer master-data updates through ERPNext REST APIs.",
    "stack": [
      "PHP",
      "MySQL",
      "Bootstrap",
      "ERPNext / Frappe",
      "REST API"
    ],
    "url": "https://github.com/NinsonD/erp-partner-portal-showcase",
    "repository": "erp-partner-portal-showcase",
    "featured": false,
    "linkLabel": "View public case study",
    "note": "Illustrative demo with fictional records. Supplier submissions are reviewed/exported only; the integration does not write supplier master data or transmit live e-invoices.",
    "overview": "Customers and suppliers submit structured registration and tax details in English or Arabic. Accounts reviews submissions before eligible customer records are matched by exact TRN and updated through REST. Conflicting TINs, unmatched submissions and sync outcomes remain visible for follow-up.",
    "highlights": [
      "Bilingual intake, document uploads, Accounts review and Excel export.",
      "Accounts-approved customer sync using exact TRN matching.",
      "Supplier review/export is separate from customer ERP writes."
    ],
    "media": {
      "kind": "image",
      "src": "/projects/erp-partner-portal/sync-dashboard.webp",
      "alt": "Illustrative customer sync and supplier review-only workflow",
      "width": 1000,
      "height": 580
    },
    "gallery": [
      {
        "kind": "image",
        "src": "/projects/erp-partner-portal/sync-dashboard.webp",
        "alt": "Illustrative customer sync and supplier review-only workflow",
        "width": 1000,
        "height": 580
      }
    ]
  },
  {
    "id": 46,
    "slug": "namariq-quotation",
    "title": "Al Namariq Quotation System",
    "category": "Applications",
    "label": "ONE PLACE. MULTIPLE QUOTATION WORKFLOWS.",
    "description": "An authenticated quotation workspace for Knauf, Skyline and insulation workflows, with material quantities, editable terms, reports and PDF/Excel exports.",
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "Prisma",
      "PDF / Excel"
    ],
    "url": "https://al-namariq-quotation-system.vercel.app/",
    "repository": "al-namariq-quotation-system",
    "featured": false,
    "linkLabel": "Open sign-in",
    "note": "Sign-in is required. Gypsemna resources are pending; that division is not represented as a completed workflow. The cover is an illustrative workflow, not a product screenshot.",
    "overview": "Different divisions share one quotation entry point while retaining their own system and material workflows. Catalogue management, quotation registers and reports sit alongside document exports. Five editable terms headings carry through the application, PDF and Excel while preserving existing documents.",
    "highlights": [
      "Knauf, Skyline and insulation quotation workspaces.",
      "Catalogue, material quantities, editable terms and a quotation register.",
      "PDF/Excel outputs and quotation reporting."
    ],
    "media": {
      "kind": "image",
      "src": "/projects/namariq-quotation/workflow.svg",
      "alt": "Illustrative quotation workflow, not an application screenshot",
      "width": 1440,
      "height": 810
    }
  },
  {
    "id": 47,
    "slug": "gypsum-acoustic",
    "title": "Gypsum & Acoustic Calculator",
    "category": "Applications",
    "label": "SYSTEM INPUTS. MATERIAL ESTIMATES.",
    "description": "A PHP/MySQL engineering website and BOQ-estimation project for gypsum ceilings, drywall partitions and acoustic systems.",
    "stack": [
      "PHP",
      "MySQL",
      "JavaScript",
      "BOQ estimation",
      "cPanel"
    ],
    "url": "https://github.com/NinsonD/gypsum-acoustic-calculator",
    "repository": "gypsum-acoustic-calculator",
    "featured": false,
    "linkLabel": "View development repository",
    "note": "Development project with a documented cPanel/local setup. No live production deployment is claimed. The cover illustrates the intended workflow.",
    "overview": "A material-estimation workflow sits alongside product information, installation references and acoustic knowledge pages. Contractor inquiry capture and authenticated content administration complete the website. Its PHP/MySQL structure is designed for cPanel without a persistent Node.js process.",
    "highlights": [
      "Material calculator and BOQ preview workflows.",
      "Product, installation and acoustic knowledge content.",
      "Inquiry capture and authenticated content administration."
    ],
    "media": {
      "kind": "image",
      "src": "/projects/gypsum-acoustic/workflow.svg",
      "alt": "Illustrative BOQ workflow, not an application screenshot",
      "width": 1440,
      "height": 810
    }
  }
];
