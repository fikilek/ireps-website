const chapters = [
  ["Understanding iREPS", [
    ["What is iREPS?", "record", {
      infographic: {
        src: "/images/infographics/what-is-ireps.png",
        width: 1055,
        height: 1491,
        alt: "iREPS helps municipalities and utilities protect electricity and water revenue. It links premises, meters and municipal assets to fieldwork and retains forms, photographs and activity records to support accountability and revenue recovery.",
      },
    }],
    ["Why iREPS?", "chart", {
      infographic: {
        src: "/images/infographics/why-ireps.png",
        width: 1055,
        height: 1491,
        alt: "Before iREPS, scattered records, manual coordination and inconsistent evidence make municipal fieldwork harder to track. With iREPS, teams can map assets and premises, assign workorders, coordinate fieldwork and capture photographic evidence to support accountability and revenue recovery for water and electricity.",
      },
    }],
    ["The iREPS Ecosystem", "network", {
      infographic: {
        src: "/images/infographics/ireps-ecosystem.png",
        width: 1055,
        height: 1491,
        alt: "The iREPS Ecosystem connects academic institutions, qualifications and training providers with the iREPS Academy and digital platform. Field and office technologies and municipal operations provide feedback that informs knowledge development and supports water and electricity revenue protection, accountability and service delivery.",
      },
    }],
    ["iREPS Governance", "shield", {
      infographic: {
        src: "/images/infographics/ireps-governance.png",
        width: 1055,
        height: 1491,
        alt: "The iREPS governance structure identifies Smart Revenue Solutions (SMARS) as the iREPS owner, followed by the utility, local government or municipality, then service providers comprising main contractors and subcontractors.",
      },
    }],
    ["iREPS User Roles", "people", {
      infographic: {
        src: "/images/infographics/ireps-user-roles.png",
        width: 1055,
        height: 1491,
        alt: "Five roles in municipal revenue operations: Super User (SPU) for system control, Admin (ADM) for administration, Manager (MNG) for service-provider operations, Supervisor (SPV) for field oversight, and Fieldworker (FWR) for assigned work and evidence capture.",
      },
    }],
  ]],
  ["Geographical and Asset Intelligence", [
    ["Geographical Intelligence", "map", {
      infographic: {
        src: "/images/infographics/geographical-intelligence.png",
        width: 1086,
        height: 1448,
        alt: "The geographical sequence runs from country through province, district municipality, local municipality and ward to the ERF, premises and meter. An illustrative map shows a dashed geofence marking the work area and a close-up of the highlighted land parcel, the premises and the street-side meter.",
      },
    }],
    ["Understanding ERFs", "map", {
      infographic: {
        src: "/images/infographics/understanding-erfs.png",
        width: 1086,
        height: 1448,
        alt: "An illustrative map highlights the surveyed land parcel ERF 1234. Callouts distinguish the parcel boundary, the premises where service is delivered, and the roadside meter that serves those premises.",
      },
    }],
    ["Understanding Premises", "premises", {
      infographic: {
        src: "/images/infographics/understanding-premises.png",
        width: 1055,
        height: 1491,
        alt: "A premises is a municipal service location on an ERF. The diagram shows a ward, land parcel, premises and utility meter, with residential, business, institutional and industrial examples. iREPS links assets, meters, workorders and field evidence to the premises.",
      },
    }],
    ["Understanding Geofences", "map", {
      infographic: {
        src: "/images/infographics/understanding-geofences.png",
        width: 1055,
        height: 1491,
        alt: "A geofence is a virtual boundary within a ward that groups ERFs for fieldwork. An illustrative ward map shows areas for targeted audits, sweep audits, inspections and work allocation. The guide shows how teams create an area, group work, allocate it and monitor progress.",
      },
    }],
    ["Informal ERFs", "map"],
    ["Informal Settlements", "map"],
    ["Municipal Asset Mapping", "map"],
  ]],
  ["Meter Management", [
    ["Meter Audits", "target"],
    ["Meter Discovery", "target"],
    ["Meter Installations", "meter"],
    ["Meter Commissioning", "meter"],
    ["Meter Inspections", "meter"],
    ["Meter Removals", "record"],
    ["Meter Replacements", "meter"],
    ["Meter Disconnections", "power"],
    ["Meter Reconnections", "power"],
    ["Meter Readings", "meter"],
    ["Meter Anomalies", "meter"],
    ["Meter Normalisation", "meter"],
    ["Meter Lifecycle Management", "meter"],
  ]],
  ["Municipal Operations and Business Use Cases", [
    ["Sweep Audits", "target"],
    ["Targeted Audits", "target"],
    ["Adhoc TRNs — Individual", "record"],
    ["Adhoc TRNs — Bulk", "record"],
    ["Credit Control", "payment"],
    ["Revenue Protection", "shield"],
    ["Revenue Enhancement", "chart"],
    ["Data Cleansing", "record", {
      infographic: {
        src: "/images/infographics/data-cleansing.png",
        width: 1054,
        height: 1492,
        alt: "How iREPS cleanses municipal data through structured field collection, linked premises and accounts, separate owner and occupant records, meter reconciliation and supporting evidence. The workflow runs from identifying the premises through validation and Account Registry review to support data integrity and billing accuracy.",
      },
    }],
    ["Fieldwork Management", "people"],
    ["Workorder Allocation", "record"],
    ["Quality Assurance", "shield"],
  ]],
  ["Municipal Management and Intelligence", [
    ["Electricity Sales Analysis", "power"],
    ["Vending Data Analysis", "payment"],
    ["Revenue Analytics", "chart"],
    ["Municipal Reporting", "record"],
    ["Management Dashboards", "chart"],
    ["Fieldworker Accountability", "people"],
    ["Photographic Evidence", "target"],
    ["Operational Performance", "chart"],
  ]],
  ["iREPS Technology and Capabilities", [
    ["iREPS Web", "network"],
    ["iREPS Mobile", "meter"],
    ["Offline Capabilities", "network"],
    ["Cloud Technology", "network"],
    ["Systems Integration", "network"],
    ["Data Integrity", "shield"],
    ["Data Security", "shield"],
    ["Data Backup", "record"],
    ["Intelligent Data Flows", "network"],
    ["Scalability", "chart"],
  ]],
  ["Utility Solutions and Additional Platforms", [
    ["Electricity Revenue Protection", "power"],
    ["Water Revenue Protection", "water"],
    ["Electricity Distribution", "power"],
    ["Water Distribution", "water"],
    ["iREPS Pay", "payment", { status: "Planned" }],
    ["iREPS Academy", "record"],
  ]],
  ["iREPS Academy", [
    ["iREPS User Training", "record", {
      infographic: {
        src: "/images/infographics/ireps-user-training.png",
        width: 1055,
        height: 1491,
        alt: "iREPS Web training guides office teams through finding the right premises and meter, managing work orders and reviewing evidence. iREPS Mobile training guides fieldworkers through checking the site and meter, recording findings and attaching evidence. An inspection example shows how training keeps field records traceable to the correct ERF, premises, meter and work order.",
      },
    }],
    ["iREPS Change Management", "record", {
      infographic: {
        src: "/images/infographics/ireps-change-management.png",
        width: 1055,
        height: 1491,
        alt: "iREPS Academy shows four rollout steps: prepare with managers and staff, train office and field teams by role, coach users through go-live, and check records and evidence as operations stabilise. A meter inspection example shows how supervisors help office staff match findings and photos to the correct work order, premises and meter.",
      },
    }],
  ]],
];

export const heroTopics = chapters.flatMap(([chapter, topics]) =>
  topics.map(([title, artwork, { infographic, status } = {}]) => {
    const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
    return {
      id,
      title,
      chapter,
      artwork,
      infographic,
      status,
    };
  }),
);
