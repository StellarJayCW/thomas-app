const bills = [
  {
    id: "bill-1",
    number: "H.R.1",
    title: "One Big Beautiful Bill Act",
    status: "Signed into Law",
    sponsor: "House Budget Committee",
    introduced: "January 2025",
    summary: [
      "The One Big Beautiful Bill Act is the largest piece of domestic legislation passed under President Trump's second term. It permanently extends the 2017 tax cuts that were set to expire, locking in lower rates for individuals and corporations for the foreseeable future. The bill also raises the SALT deduction cap — the limit on how much state and local tax people can deduct from their federal taxes — from $10,000 to $40,000, a major change for residents of high-tax states.",
      "To offset the costs of the tax cuts, the bill makes significant reductions to two major federal safety net programs: Medicaid and SNAP (commonly known as food stamps). New work requirements and eligibility restrictions are introduced for both programs, and overall funding is cut substantially. Independent analyses estimate that between 10 and 12 million people could lose Medicaid coverage as a result.",
      "The bill also directs over $100 billion toward border security, including funding for ICE, Customs and Border Protection, and continued border wall construction. Additionally, it eliminates ACA marketplace premium tax credits for low-income legal immigrants, cutting off a key pathway to affordable health insurance for that group."
    ],
    oneLiner: "Extends 2017 tax cuts, raises SALT cap, and cuts Medicaid and SNAP to fund border security.",
    sourceUrl: "https://www.congress.gov/bill/119th-congress/house-bill/1",
    sourceLabel: "congress.gov — H.R.1 (119th Congress)",
    impacts: [
      {
        group: "Taxpayers (Middle Income)",
        sentiment: "mixed",
        description: "Most middle-income households will see modest tax savings from the extended 2017 rates, but the largest benefits flow to higher-income earners who benefit more from rate reductions and deduction changes."
      },
      {
        group: "High Earners in High-Tax States",
        sentiment: "positive",
        description: "The raised SALT cap (from $10,000 to $40,000) is a significant financial benefit for wealthy residents of states like California, New York, and New Jersey who pay high state income and property taxes."
      },
      {
        group: "Medicaid Recipients",
        sentiment: "negative",
        description: "An estimated 10–12 million people could lose Medicaid coverage due to new work requirements and funding cuts. Low-income adults, people with disabilities, and families in rural areas face the greatest risk of losing coverage."
      },
      {
        group: "SNAP / Food Stamp Recipients",
        sentiment: "negative",
        description: "Benefit cuts and new eligibility restrictions will reduce food assistance for low-income families. States will also bear more of the program's cost, potentially leading to further state-level cuts."
      },
      {
        group: "Border Communities / Immigration Enforcement",
        sentiment: "positive",
        description: "Over $100 billion in new funding for ICE, CBP, and border wall construction significantly expands enforcement capacity and infrastructure along the U.S.-Mexico border."
      },
      {
        group: "Low-Income Legal Immigrants",
        sentiment: "negative",
        description: "Legal immigrants below the poverty line lose access to ACA marketplace subsidies, leaving many without an affordable path to health insurance coverage."
      }
    ]
  },
  {
    id: "bill-2",
    number: "H.R.7148",
    title: "Consolidated Appropriations Act, 2026",
    status: "Passed Chamber",
    sponsor: "House Appropriations Committee",
    introduced: "April 2026",
    summary: [
      "The Consolidated Appropriations Act, 2026 is the federal government's main funding bill for fiscal year 2026. It covers several major agencies including the Department of Defense, Department of Labor, Department of Health and Human Services, and the Department of Education. The bill passed the House by a razor-thin margin of 217 to 214, reflecting deep divisions in Congress over spending priorities.",
      "One notable feature is a two-week continuing resolution for the Department of Homeland Security, meaning DHS funding is extended on a short-term basis rather than being settled for the full year. This creates ongoing uncertainty for DHS operations, personnel, and programs during the extension period.",
      "The bill now heads to the Senate, where its path is uncertain. Without Senate passage and presidential signature, large portions of the federal government could face a shutdown — disrupting services that millions of Americans depend on, from tax refund processing to national park operations."
    ],
    oneLiner: "FY2026 government funding bill covering Defense, HHS, and Education — narrowly passed the House, awaiting Senate vote.",
    sourceUrl: "https://www.congress.gov/bill/119th-congress/house-bill/7148",
    sourceLabel: "congress.gov — H.R.7148 (119th Congress)",
    impacts: [
      {
        group: "Military Personnel & Defense Contractors",
        sentiment: "positive",
        description: "Continued full Department of Defense funding maintains military salaries, benefits, and active procurement programs without interruption."
      },
      {
        group: "Federal Workers",
        sentiment: "mixed",
        description: "Most agency operations continue with full funding, but DHS employees face uncertainty under the short-term continuing resolution, which could affect operations and hiring."
      },
      {
        group: "Americans Relying on Federal Services",
        sentiment: "negative",
        description: "A potential Senate deadlock could trigger a government shutdown, delaying tax refunds, passport and visa processing, national park access, and a wide range of other federal services."
      },
      {
        group: "Education & Healthcare Programs",
        sentiment: "mixed",
        description: "HHS and Education Department funding is maintained at current levels, preserving existing programs but not providing new investment or expansion of services."
      }
    ]
  },
  {
    id: "bill-3",
    number: "H.R.2385",
    title: "CREATE AI Act of 2025",
    status: "In Committee",
    sponsor: "Rep. Anna Eshoo (D-CA)",
    introduced: "March 2025",
    summary: [
      "The CREATE AI Act — short for the Compute and Research Enabling Artificial Intelligence Training and Education Act — would establish the National Artificial Intelligence Research Resource, or NAIRR. This is a proposed shared national infrastructure that would give U.S. researchers, universities, and students access to the kind of powerful AI computing resources, datasets, and tools that are currently only available to large technology companies.",
      "The core idea is to democratize AI research. Right now, training and running advanced AI models requires massive amounts of computing power and access to large datasets — resources that only a handful of well-funded companies can afford. The NAIRR would allow academic researchers, nonprofits, and smaller companies to compete on a more level playing field.",
      "The bill is currently in the House Science Committee. Supporters argue it's essential for maintaining U.S. competitiveness in AI globally. Critics raise questions about the cost and scope of the federal investment required to build and maintain such infrastructure."
    ],
    oneLiner: "Would create shared federal AI computing infrastructure to give researchers and small companies access to resources now only available to big tech.",
    sourceUrl: "https://www.congress.gov/bill/119th-congress/house-bill/2385",
    sourceLabel: "congress.gov — H.R.2385 (119th Congress)",
    impacts: [
      {
        group: "University Researchers & Students",
        sentiment: "positive",
        description: "Would gain access to powerful AI computing resources and large datasets currently only available to well-funded tech companies, dramatically expanding what academic researchers can accomplish."
      },
      {
        group: "Smaller Tech Companies & Startups",
        sentiment: "positive",
        description: "Levels the playing field by providing shared AI infrastructure without requiring massive capital investment, enabling smaller players to develop competitive AI products and research."
      },
      {
        group: "Taxpayers",
        sentiment: "mixed",
        description: "Would require significant federal investment to build and maintain the NAIRR infrastructure. Cost estimates vary, and the long-term return on that investment depends on the program's success."
      },
      {
        group: "Big Tech Companies",
        sentiment: "mixed",
        description: "May face increased competition as barriers to AI research are lowered for smaller players. However, large companies may also benefit from a stronger national AI research ecosystem."
      }
    ]
  },
  {
    id: "bill-4",
    number: "WH Framework / Pending Legislation",
    title: "National AI Legislative Framework",
    status: "Proposed",
    sponsor: "Trump Administration",
    introduced: "March 2026",
    summary: [
      "In March 2026, the White House released a sweeping National AI Policy Framework with recommendations for Congress to pass a unified federal AI law. This is not yet a formal bill, but it is expected to form the basis of major legislation later in 2026. The framework addresses a wide range of AI-related issues that have been debated at the state and federal level for several years.",
      "Key recommendations include creating a single national standard for AI regulation that would preempt conflicting state laws — meaning states like California, Colorado, and others that have passed their own AI legislation would see those laws superseded by the federal framework. The proposal also includes specific protections for children on AI platforms, requiring age verification and parental controls.",
      "The framework also calls for legal protections against non-consensual AI-generated deepfakes — synthetic media that depicts a real person's voice or likeness without their permission. Additionally, it recommends incorporating AI training and literacy into federal education and workforce development programs to prepare Americans for an AI-driven economy."
    ],
    oneLiner: "White House framework proposing federal AI regulation with child safety rules, deepfake protections, and preemption of state AI laws.",
    sourceUrl: "https://www.whitehouse.gov/presidential-actions/",
    sourceLabel: "whitehouse.gov — Presidential Actions",
    impacts: [
      {
        group: "Children & Parents",
        sentiment: "positive",
        description: "Would require age verification and parental controls for AI services accessible to minors, providing a federal floor of protection for children using AI-powered platforms."
      },
      {
        group: "State Governments",
        sentiment: "mixed",
        description: "Federal preemption would override existing or planned state AI laws, limiting states' ability to set stronger protections or experiment with different regulatory approaches."
      },
      {
        group: "Creators & Public Figures",
        sentiment: "positive",
        description: "Would provide legal protection against non-consensual AI-generated deepfakes of their voice or likeness, giving individuals recourse against unauthorized synthetic media."
      },
      {
        group: "AI Companies",
        sentiment: "mixed",
        description: "A single national standard could simplify compliance compared to navigating 50 different state laws, but federal rules still add regulatory burden and compliance costs."
      },
      {
        group: "Civil Liberties Advocates",
        sentiment: "negative",
        description: "Concerned that federal preemption blocks stronger state-level privacy and accountability protections, potentially lowering the bar for AI regulation in states that had adopted more protective rules."
      }
    ]
  },
  {
    id: "bill-5",
    number: "P.L. 119-5",
    title: "Social Security Fairness Act",
    status: "Signed into Law",
    sponsor: "Rep. Garret Graves & Rep. Abigail Spanberger (Bipartisan)",
    introduced: "2025",
    summary: [
      "The Social Security Fairness Act eliminated two longstanding provisions that had reduced Social Security benefits for millions of public sector workers: the Windfall Elimination Provision (WEP) and the Government Pension Offset (GPO). These rules had been in place for decades and disproportionately affected people who worked in jobs not covered by Social Security — such as many teachers, firefighters, and police officers — but who also earned Social Security credits through other employment.",
      "Under the old rules, retirees who received a government pension saw their Social Security benefits significantly reduced, even if they had paid into the system for years through other jobs. Critics called this a double penalty — workers paid into Social Security but received less than they were entitled to simply because they also had a public pension. The act's passage with bipartisan support reflects how broadly unpopular these provisions had become.",
      "The Social Security Administration is currently processing retroactive payments and monthly benefit increases for the millions of affected retirees. The implementation is ongoing, and some retirees may need to contact the SSA to confirm their updated benefit amounts."
    ],
    oneLiner: "Eliminated rules that reduced Social Security benefits for millions of teachers, firefighters, and police officers with public pensions.",
    sourceUrl: "https://www.congress.gov/bill/118th-congress/house-bill/82",
    sourceLabel: "congress.gov — H.R.82 (118th Congress)",
    impacts: [
      {
        group: "Retired Teachers",
        sentiment: "positive",
        description: "Millions of educators who were penalized by WEP/GPO are now receiving their full Social Security benefits along with retroactive payments for past underpayments."
      },
      {
        group: "Firefighters & Police Officers",
        sentiment: "positive",
        description: "Public safety workers with government pensions see restored Social Security benefits, with average monthly increases of approximately $360 per month."
      },
      {
        group: "Social Security Trust Fund",
        sentiment: "mixed",
        description: "The SSA estimates the act will cost approximately $196 billion over 10 years, which accelerates the projected insolvency date of the Social Security trust fund."
      },
      {
        group: "Current Workers Paying Into SS",
        sentiment: "mixed",
        description: "The long-term cost of the act may require future policy changes — such as benefit adjustments or payroll tax increases — to ensure the program's long-term solvency."
      }
    ]
  }
];

module.exports = bills;
