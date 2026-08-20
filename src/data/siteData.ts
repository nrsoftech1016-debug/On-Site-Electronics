import { ServiceItem, ReviewItem, TimelineMilestone, FaqItem } from '../types';

export const COMPANY_INFO = {
  name: 'On-Site Electronics Inc.',
  shortName: 'OSE',
  foundedYear: 1985,
  phone: '(978) 887-6900',
  phoneRaw: '+19788876900',
  address: '37 Georgetown Rd',
  city: 'Boxford',
  state: 'MA',
  zip: '01921',
  fullAddress: '37 Georgetown Rd, Boxford, MA 01921',
  website: 'https://oseusa.com/',
  serviceAreas: [
    'Boxford',
    'Topsfield',
    'Georgetown',
    'North Andover',
    'Andover',
    'Middleton',
    'Groveland',
    'Rowley',
    'Haverhill',
    'Ipswich',
    'Hamilton',
    'Wenham',
    'Greater Boston & North Shore'
  ],
  tagline: 'Technology Problems? We Make Them Simple.',
  subTagline: 'Reliable computer repair, IT support, technology sales and troubleshooting for homes and businesses throughout Boxford and the surrounding Massachusetts communities.',
  trustStatement: 'Serving customers since 1985'
};

export const CORPORATE_EXPERIENCE = [
  { name: 'Nike', category: 'Retail & Enterprise' },
  { name: 'Converse', category: 'Global Footwear' },
  { name: "Lowe's", category: 'Home Improvement' },
  { name: 'Home Depot', category: 'Retail Logistics' },
  { name: 'Philips Healthcare', category: 'Medical Technology' },
  { name: 'Government Entities', category: 'Local, State & Federal' }
];

export const TIMELINE_DATA: TimelineMilestone[] = [
  {
    year: '1985',
    title: 'The Foundation of On-Site Electronics',
    description: 'On-Site Electronics begins helping customers navigate emerging personal-computer technology during the earliest days of desktop computing.',
    badge: 'Origin'
  },
  {
    year: '1990s',
    title: 'Expanding Repair & Technical Support',
    description: 'OSE expands its technical support, custom builds, and hardware repair capabilities as computers and networks become essential to modern homes and businesses.',
    badge: 'Growth'
  },
  {
    year: '2000s',
    title: 'Enterprise & Multi-Tier IT Systems',
    description: 'The company broadens support across residential, small-to-medium business, corporate organizations, and municipal government environments.',
    badge: 'Enterprise'
  },
  {
    year: 'Today',
    title: 'Four Decades of Dependable Service',
    description: 'With 40+ years of continuous service, OSE continues providing dependable technology installation, troubleshooting, security, sales, and repair for Boxford and beyond.',
    badge: 'Present'
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'computer-repair',
    slug: '/computer-repair',
    title: 'Computer Repair',
    shortDescription: 'From slow computers and hardware failures to software problems and system issues, OSE diagnoses the root cause and recommends the right solution.',
    fullDescription: 'When your laptop or desktop stops booting, suffers from blue screens, crashes intermittently, or slows to a crawl, bring it to OSE. We diagnose performance bottlenecks, physical hardware failures (drives, memory, power supplies, screens), and operating system corruption with practical recommendations.',
    category: 'core',
    icon: 'Wrench',
    features: [
      'Comprehensive hardware & component diagnostics',
      'Slow computer tune-up & operating system optimization',
      'Laptop & desktop hardware replacements (SSDs, RAM, power)',
      'Blue screen, boot failure, and crash troubleshooting',
      'Data transfer and safe migration to new systems'
    ],
    commonIssues: [
      'Computer will not power on or boots into error screen',
      'Extreme freezing, sluggishness, or constant spinning wheel',
      'Overheating fans or sudden shutdowns',
      'Cracked laptop screens or failing charging ports',
      'Software errors after recent operating system updates'
    ],
    whoItIsFor: 'Homeowners, remote professionals, students, and businesses who need their primary computer running reliably again.',
    ctaText: 'Explore Computer Repair',
    popular: true
  },
  {
    id: 'it-support',
    slug: '/services/it-support',
    title: 'IT Support',
    shortDescription: 'Reliable troubleshooting, installation, maintenance and technical assistance for residential and business technology environments.',
    fullDescription: 'Technology works best when it is proactively maintained. OSE provides straightforward IT support to resolve printer glitches, network dropouts, email synchronization issues, operating system bugs, and smart device configurations without technical jargon.',
    category: 'core',
    icon: 'Headphones',
    features: [
      'On-site and bench technical troubleshooting',
      'Printer, scanner, and peripheral network configuration',
      'Email setup, migration, and sync across all devices',
      'Local network & Wi-Fi coverage troubleshooting',
      'Software installation, updates, and configuration'
    ],
    whoItIsFor: 'Individuals and small offices needing an experienced technician on call when technology behaves unexpectedly.',
    ctaText: 'Explore IT Support'
  },
  {
    id: 'virus-malware-assistance',
    slug: '/security',
    title: 'Virus & Malware Assistance',
    shortDescription: 'Help identifying, safely removing, and recovering from viruses, spyware, malware, and urgent security threats.',
    fullDescription: 'If your computer is displaying fake warning pop-ups, redirecting browser searches, locking files, or showing signs of unauthorized access, OSE can inspect, isolate, and remove malicious software while checking system integrity.',
    category: 'security',
    icon: 'ShieldAlert',
    features: [
      'Deep scan and surgical removal of malware, adware, and trojans',
      'Browser hijack, popup, and rogue extension cleanup',
      'Post-infection system security audit and repair',
      'Operating system integrity verification and patching',
      'Guidance on safe browsing and credential protection'
    ],
    commonIssues: [
      'Fake tech support popups demanding phone calls',
      'Unsolicited toolbars or web redirects',
      'Sudden system lockups and suspicious background activity',
      'Rogue antivirus notifications claiming non-existent infections'
    ],
    whoItIsFor: 'Anyone concerned their device or sensitive information may have been targeted by malicious software.',
    ctaText: 'Get Security Help'
  },
  {
    id: 'computer-upgrades',
    slug: '/services/computer-upgrades',
    title: 'Computer Upgrades',
    shortDescription: 'Improve the speed, responsiveness, and useful life of existing computers through cost-effective hardware and software upgrades.',
    fullDescription: 'Often, you do not need to spend thousands on a brand-new computer. Replacing a slow mechanical hard drive with a solid-state drive (SSD) or doubling system memory can make an older desktop or laptop run faster than the day you bought it.',
    category: 'core',
    icon: 'Cpu',
    features: [
      'High-speed Solid State Drive (SSD) conversions and cloning',
      'RAM memory expansion for multitasking & heavy workloads',
      'Operating system upgrades and clean reinstallations',
      'Graphics and power supply upgrades for workstations',
      'Cost vs. replacement feasibility evaluations'
    ],
    whoItIsFor: 'Users with older but functional machines who want modern speed without buying a whole new system.',
    ctaText: 'Explore Upgrades'
  },
  {
    id: 'technology-sales',
    slug: '/technology-sales',
    title: 'Technology Sales',
    shortDescription: 'Guidance when purchasing new computers and technology, including Dell desktops, laptops, and Apple products.',
    fullDescription: 'Buying a new computer should not involve decoding confusing spec sheets. OSE consults with you on what you actually do with your computer, recommends the right Dell or Apple system, orders genuine hardware, and prepares it with your data ready to use out of the box.',
    category: 'sales',
    icon: 'ShoppingBag',
    features: [
      'Dell business and desktop/laptop hardware guidance',
      'Apple Mac, MacBook, and iPad selection & setup',
      'Custom hardware configuration matched to your budget',
      'Unboxing, clean setup (no trial bloatware), and data migration',
      'Peripherals, backup drives, and monitor recommendations'
    ],
    whoItIsFor: 'Home and business buyers who want trusted advice and seamless setup instead of guesswork at big-box stores.',
    ctaText: 'Explore Technology Sales',
    popular: true
  },
  {
    id: 'business-it-support',
    slug: '/business-it',
    title: 'Business IT Support',
    shortDescription: 'Dependable technology support for small and medium-sized businesses as well as larger organizational environments.',
    fullDescription: 'Your technology should help your business operate—not become another problem to manage. OSE provides practical technology support for small and medium-sized businesses and has experience working within corporate and institutional environments.',
    category: 'business',
    icon: 'Building2',
    features: [
      'Workstation maintenance and deployment',
      'Local network and connectivity troubleshooting',
      'Data backup strategy and local redundancy setup',
      'Office technology purchasing guidance & deployment',
      'Practical support without long mandatory lock-ins'
    ],
    whoItIsFor: 'Local businesses, professional practices, contractors, and organizations that need reliable technical backing.',
    ctaText: 'Business IT Services'
  },
  {
    id: 'data-recovery',
    slug: '/services/data-recovery',
    title: 'Data Recovery Assistance',
    shortDescription: 'Help recovering inaccessible files, photos, and critical documents from failing or unbootable drives where technically feasible.',
    fullDescription: 'When a computer fails to start or a drive becomes unreadable, panic often sets in. OSE provides careful data extraction assistance from damaged file systems, corrupt operating systems, and failing storage units. We handle drives with care and explain realistic recovery prospects without making false promises.',
    category: 'core',
    icon: 'HardDrive',
    features: [
      'Safe diagnostics on non-booting drives and storage devices',
      'File extraction from corrupted Windows and Mac partitions',
      'Transfer of recovered photos, documents, and emails to secure external media',
      'Implementation of automated backup routines to prevent future loss'
    ],
    whoItIsFor: 'Individuals and business owners whose computers crashed with irreplaceable files stored locally.',
    ctaText: 'Data Recovery Info'
  },
  {
    id: 'network-support',
    slug: '/services/network-support',
    title: 'Network Support & Connectivity',
    shortDescription: 'Troubleshooting Wi-Fi dead zones, router configurations, switch connections, and local file sharing.',
    fullDescription: 'Slow internet, dropped Zoom meetings, and unreachable network printers cause endless frustration. OSE analyzes your local router setup, Wi-Fi coverage, cabling, and network settings to ensure reliable connectivity throughout your home or office.',
    category: 'core',
    icon: 'Wifi',
    features: [
      'Wi-Fi router and mesh network configuration',
      'Network printer and shared drive accessibility fixes',
      'Diagnosing internet dropouts and speed bottlenecks',
      'Secure network password and encryption setup'
    ],
    whoItIsFor: 'Homes with thick walls/weak signals and offices needing seamless connectivity across multiple staff members.',
    ctaText: 'Network Assistance'
  }
];

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Robert M.',
    location: 'Boxford, MA',
    date: 'Recent Client',
    rating: 5,
    serviceType: 'Computer Repair & SSD Upgrade',
    content: 'Dave at On-Site Electronics is a lifesaver. My desktop was taking 10 minutes just to open an email. He diagnosed the failing hard drive, upgraded it to an SSD, and saved all my family photos and documents. The computer runs faster than when it was brand new.',
    clientType: 'Residential',
    verified: true
  },
  {
    id: 'rev-2',
    author: 'Sarah K.',
    location: 'Topsfield, MA',
    date: 'Recent Client',
    rating: 5,
    serviceType: 'Virus Removal & Security',
    content: 'I had terrifying popups locking my screen and was afraid to type any passwords. Dave handled the situation calmly, removed all malicious software, and explained exactly how it happened without any confusing jargon. Truly honest and professional local service.',
    clientType: 'Residential',
    verified: true
  },
  {
    id: 'rev-3',
    author: 'Thomas L.',
    location: 'Georgetown, MA',
    date: 'Recent Client',
    rating: 5,
    serviceType: 'Business IT Support & Workstations',
    content: 'We run a small accounting practice and rely on OSE for our office computers, backup solutions, and networking. Dave understands that downtime costs us real money and always responds with practical, cost-effective solutions. We have trusted OSE for years.',
    clientType: 'Business',
    verified: true
  },
  {
    id: 'rev-4',
    author: 'Patricia D.',
    location: 'North Andover, MA',
    date: 'Recent Client',
    rating: 5,
    serviceType: 'Technology Sales & Setup',
    content: 'Instead of trying to figure out which laptop to buy at a big box store, I called OSE. Dave recommended the perfect Dell model for my needs, ordered it, transferred all my old data, and handed it to me ready to work. Worth every penny for the peace of mind.',
    clientType: 'Residential',
    verified: true
  },
  {
    id: 'rev-5',
    author: 'Mark W.',
    location: 'Middleton, MA',
    date: 'Recent Client',
    rating: 5,
    serviceType: 'Laptop Hardware Repair',
    content: 'Quick, fair pricing, and clear explanations. Dave checked the laptop power jack and battery, fixed the issue within a couple of days, and gave great advice on maintaining the machine. You just do not find this level of personal service anymore.',
    clientType: 'Residential',
    verified: true
  },
  {
    id: 'rev-6',
    author: 'David H.',
    location: 'Andover, MA',
    date: 'Recent Client',
    rating: 5,
    serviceType: 'Network & System Maintenance',
    content: 'OSE has the technical background of a large corporate IT team, but with the responsiveness and care of a hometown business. Dave has helped our family and our business with multiple computers over the past decade. Highly recommended.',
    clientType: 'Business',
    verified: true
  }
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'repair',
    question: 'Do you repair both laptops and desktop computers?',
    answer: 'Yes. OSE provides computer troubleshooting, diagnostic, and repair services for laptops, desktops, all-in-one PCs, and Apple Mac computers. Whether it is a hardware failure, broken screen, bad power jack, failing drive, or operating system malfunction, we can help.'
  },
  {
    id: 'faq-2',
    category: 'business',
    question: 'Do you help businesses?',
    answer: 'Yes. OSE provides technology support for small and medium-sized businesses and has experience working within larger organizational and corporate environments. We assist with workstations, network troubleshooting, hardware maintenance, software configuration, and technology procurement.'
  },
  {
    id: 'faq-3',
    category: 'security',
    question: 'Can you help with viruses and malware?',
    answer: 'Yes. OSE can assist with diagnosing, safely isolating, and removing viruses, ransomware, spyware, adware, browser hijackers, and other computer security threats. We also inspect the system afterwards to make sure operating files and security settings are fully restored.'
  },
  {
    id: 'faq-4',
    category: 'repair',
    question: 'Should I repair my computer or buy a new one?',
    answer: 'It depends on the age, physical condition, current performance, and estimated cost of repair. Many times, an affordable upgrade (such as an SSD installation or memory upgrade) will make a 5-year-old computer perform like new. If repairing is not economically practical, OSE will give you an honest recommendation and help you select a suitable replacement.'
  },
  {
    id: 'faq-5',
    category: 'sales',
    question: 'Do you sell computers?',
    answer: 'Yes. OSE provides technology sales and purchasing guidance, including genuine Dell desktop and laptop systems as well as Apple products. We help select the right specifications for your actual needs, unbox and configure the machine, remove trial bloatware, and migrate your data seamlessly.'
  },
  {
    id: 'faq-6',
    category: 'general',
    question: 'How long has OSE been in business?',
    answer: 'On-Site Electronics began in 1985. We have been continuously serving residential, commercial, and organizational technology customers for over 40 years.'
  },
  {
    id: 'faq-7',
    category: 'repair',
    question: 'Can you recover lost or corrupted files?',
    answer: 'In many cases where a computer fails to start or an operating system crashes, data remains intact on the storage drive and can be extracted. OSE performs careful data recovery diagnostics. Please note that severely physically damaged drives may require specialized cleanroom facilities, which we will advise you on if encountered.'
  },
  {
    id: 'faq-8',
    category: 'general',
    question: 'Where is On-Site Electronics located and what areas do you serve?',
    answer: 'We are located at 37 Georgetown Rd, Boxford, MA 01921. We serve clients throughout Boxford, Topsfield, Georgetown, North Andover, Andover, Middleton, Groveland, Rowley, and the greater North Shore & Boston Massachusetts region.'
  }
];

export const WHY_CHOOSE_OSE = [
  {
    title: 'Decades of Experience',
    description: 'Serving customers since 1985, OSE brings four decades of hands-on technology experience across microcomputers to modern cloud architectures.',
    icon: 'History'
  },
  {
    title: 'Personal Service',
    description: 'You work directly with knowledgeable people who take the time to understand the actual problem instead of applying a generic checklist.',
    icon: 'UserCheck'
  },
  {
    title: 'Clear Explanations',
    description: 'Technical problems are explained in straightforward, jargon-free language so you understand what is happening and your available options.',
    icon: 'MessageSquare'
  },
  {
    title: 'Practical Solutions',
    description: 'We recommend the solution that makes sense for your budget and workflow, rather than automatically pushing expensive new equipment.',
    icon: 'CheckCircle'
  },
  {
    title: 'Residential & Business Expertise',
    description: 'We support technology environments ranging from home computers and family devices to business workstations and organizational networks.',
    icon: 'Layers'
  },
  {
    title: 'Long-Term Relationships',
    description: 'Many of our customers in Boxford and surrounding communities have relied on OSE for years and even multiple decades.',
    icon: 'HeartHandshake'
  }
];
