import {
  AppState,
  CategoryKey,
  Language,
  OfficeFilter,
  Procedure,
  ResourceGroup,
} from '../types/gabaygo';

export const STORAGE_KEY = 'gabaygo_state_v1';
export const REPORTS_STORAGE_KEY = 'gabaygo_reports_v1';

export const PROCEDURE_CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: 'All', label: 'All (12)' },
  { key: 'Identity & Civil', label: 'Identity & Civil' },
  { key: 'Clearances', label: 'Clearances' },
  { key: 'Taxes & Benefits', label: 'Taxes & Benefits' },
  { key: 'Driving', label: 'Driving' },
];

export const OFFICE_FILTERS: OfficeFilter[] = [
  'All Branches',
  'Open Now',
  '< 3 km',
  'Mall Desks',
];

export const PHILIPPINE_CITIES: string[] = [
  'Quezon City',
  'Manila',
  'Makati',
  'Pasig',
  'Cebu City',
  'Davao City',
];

export const PROCEDURES: Procedure[] = [
  {
    id: 'philsys',
    title: 'Philippine National ID (PhilSys / PSA)',
    agency: 'PSA / PhilSys',
    category: 'Identity & Civil',
    icon: 'badge',
    readTime: '4 min read',
    verifiedDate: 'Verified Dec 2026',
    summary:
      'Prepare for your PhilSys Step 1 demographic registration and Step 2 biometric capture for the Philippine National ID.',
    portalUrl: 'https://philsys.gov.ph',
    portalLabel: 'Official PhilSys Portal (philsys.gov.ph)',
    steps: [
      {
        phase: 'Preparation',
        title: 'Gather Supporting Documents',
        text: 'Prepare at least one primary valid ID or PSA-issued birth certificate along with a secondary ID showing your full name and address.',
        tip: 'Original documents are inspected during registration; bring clear photocopies just in case.',
      },
      {
        phase: 'Registration',
        title: 'Visit a PhilSys Registration Center',
        text: 'Go to an authorized PSA PhilSys registration center or mall-based registration booth in your city.',
        tip: 'Check philsys.gov.ph for active walk-in or scheduled registration centers near you.',
        links: [
          {
            label: 'Find PhilSys Registration Centers',
            url: 'https://philsys.gov.ph/registration-center',
          },
        ],
      },
      {
        phase: 'Biometrics',
        title: 'Complete Demographic & Biometric Capture',
        text: 'Verify your encoded personal details carefully on the screen before your fingerprints, iris scan, and photograph are captured.',
        tip: 'Double-check spelling of your name, birthdate, and address before signing the confirmation.',
      },
      {
        phase: 'Claiming',
        title: 'Keep Your Transaction Slip (TRN)',
        text: 'Store your Transaction Reference Number (TRN) slip safely to track your National ID or access your Digital National ID.',
        tip: 'Never share your TRN publicly on social media.',
        links: [
          {
            label: 'Digital National ID Portal',
            url: 'https://national-id.gov.ph',
          },
        ],
      },
    ],
    checklist: [
      'Original PSA Birth Certificate (if no primary photo ID)',
      'At least one valid government-issued ID (if available)',
      'Proof of current residential address',
      'Black ballpen for any paper forms',
      'Verify personal details spelling before submission',
    ],
  },
  {
    id: 'lto-new',
    title: "Apply for a Driver's License (LTO)",
    agency: 'LTO',
    category: 'Driving',
    icon: 'directions_car',
    readTime: '6 min read',
    verifiedDate: 'Verified Dec 2026',
    summary:
      'Step-by-step preparation from Student-Driver Permit and Theoretical Driving Course (TDC) to Non-Professional License.',
    portalUrl: 'https://portal.lto.gov.ph',
    portalLabel: 'Official LTO LTMS Portal (portal.lto.gov.ph)',
    steps: [
      {
        phase: 'Account Setup',
        title: 'Create an LTO LTMS Portal Account',
        text: 'Register your personal account on the official Land Transportation Management System (LTMS) before visiting an LTO branch.',
        tip: 'Use an active email address you can access on your phone.',
        links: [
          {
            label: 'Open LTO LTMS Portal',
            url: 'https://portal.lto.gov.ph',
          },
        ],
      },
      {
        phase: 'Training',
        title: 'Complete Accredited Driving Courses',
        text: 'Finish the Theoretical Driving Course (TDC) for a Student Permit, then the Practical Driving Course (PDC) before applying for a license.',
        tip: 'Only enroll in LTO-accredited driving schools.',
        links: [
          {
            label: 'LTO Accredited Driving Schools',
            url: 'https://lto.gov.ph/driving-schools/',
          },
        ],
      },
      {
        phase: 'Medical',
        title: 'Get an LTO-Accredited Medical Certificate',
        text: 'Visit an LTO-accredited medical clinic so your medical certificate is transmitted electronically to the LTMS system.',
        tip: 'Bring corrective eyeglasses if you wear them for driving.',
        links: [
          {
            label: 'LTO Accredited Medical Clinics',
            url: 'https://lto.gov.ph/medical-clinics/',
          },
        ],
      },
      {
        phase: 'Examination',
        title: 'Take Written & Practical Exams at LTO',
        text: 'Appear at your chosen LTO licensing center with your certificates, pass the automated exam, and complete the practical driving test.',
        tip: 'Arrive early and dress appropriately (closed shoes required).',
      },
    ],
    checklist: [
      'Registered LTO LTMS Portal account',
      'Student-Driver Permit (held for required period)',
      'Theoretical & Practical Driving Course certificates',
      'Electronic Medical Certificate from LTO-accredited clinic',
      'Valid government ID and PSA Birth Certificate copy',
    ],
  },
  {
    id: 'lto-renewal',
    title: "Driver's License Renewal (LTO LTMS & CDE)",
    agency: 'LTO',
    category: 'Driving',
    icon: 'autorenew',
    readTime: '4 min read',
    verifiedDate: 'Verified Dec 2026',
    summary:
      'Complete the mandatory Comprehensive Driver’s Education (CDE) online validation exam and prepare for LTO renewal.',
    portalUrl: 'https://portal.lto.gov.ph',
    portalLabel: 'LTO LTMS & CDE Portal (portal.lto.gov.ph)',
    steps: [
      {
        phase: 'Online Prep',
        title: 'Log In to LTO LTMS Portal',
        text: 'Sign in to your LTMS account and check that your existing driver’s license record is linked.',
        tip: 'Keep your LTMS password saved securely.',
        links: [
          {
            label: 'Open LTO LTMS Portal',
            url: 'https://portal.lto.gov.ph',
          },
        ],
      },
      {
        phase: 'CDE Exam',
        title: 'Pass the CDE Online Validation Exam',
        text: 'Review the Comprehensive Driver’s Education materials in LTMS and pass the online validation exam to generate your CDE certificate.',
        tip: 'Print or save a PDF copy of your CDE certificate.',
        links: [
          {
            label: 'Take CDE Validation Exam (LTMS)',
            url: 'https://portal.lto.gov.ph',
          },
        ],
      },
      {
        phase: 'Medical',
        title: 'Obtain Electronic Medical Certificate',
        text: 'Visit an LTO-accredited medical clinic near the renewal center for your vision and health check.',
        tip: 'Ensure the clinic uploads your result directly to LTMS.',
        links: [
          {
            label: 'LTO Accredited Medical Clinics',
            url: 'https://lto.gov.ph/medical-clinics/',
          },
        ],
      },
      {
        phase: 'Branch Visit',
        title: 'Submit Documents & Capture Biometrics',
        text: 'Present your expiring license, CDE certificate, and medical clearance at the LTO Licensing Center or Driver’s License Renewal Office.',
        tip: 'Review your printed card details before leaving the counter.',
      },
    ],
    checklist: [
      'Current / expiring Philippine Driver’s License',
      'CDE Online Validation Certificate (from LTMS)',
      'Electronic Medical Certificate from accredited clinic',
      'Active LTO LTMS Portal login credentials',
    ],
  },
  {
    id: 'nbi',
    title: 'NBI Clearance',
    agency: 'NBI',
    category: 'Clearances',
    icon: 'verified_user',
    readTime: '4 min read',
    verifiedDate: 'Verified Dec 2026',
    summary:
      'Book an online appointment, select your preferred NBI branch, and prepare valid IDs for biometric capture.',
    portalUrl: 'https://clearance.nbi.gov.ph',
    portalLabel: 'Official NBI Clearance Portal (clearance.nbi.gov.ph)',
    steps: [
      {
        phase: 'Online Booking',
        title: 'Register on clearance.nbi.gov.ph',
        text: 'Create or sign in to your NBI Clearance online account and verify your personal profile details carefully.',
        tip: 'Ensure your middle name and birthplace match your PSA birth certificate.',
        links: [
          {
            label: 'Open NBI Clearance Online',
            url: 'https://clearance.nbi.gov.ph',
          },
        ],
      },
      {
        phase: 'Appointment',
        title: 'Choose Branch & Schedule',
        text: 'Select your preferred NBI Clearance Center, pick an available date and time slot, and note your Reference Number.',
        tip: 'Only pay through official payment channels listed inside the NBI portal.',
        links: [
          {
            label: 'Book NBI Appointment',
            url: 'https://clearance.nbi.gov.ph',
          },
        ],
      },
      {
        phase: 'Appearance',
        title: 'Bring 2 Valid IDs to Your Branch',
        text: 'Show up on your scheduled date with your Reference Number and two valid government-issued IDs for photo and fingerprint capture.',
        tip: 'Avoid wearing sleeveless tops or slippers.',
      },
      {
        phase: 'Release',
        title: 'Claim or Verify Status',
        text: 'Wait for your clearance printing or follow instructions if your record requires quality control verification.',
        tip: 'Check all printed details on your clearance before leaving.',
      },
    ],
    checklist: [
      'NBI Online Appointment Reference Number',
      '2 Valid Government-Issued IDs (originals)',
      'Printed or screenshot copy of appointment confirmation',
      'Black ballpen',
    ],
  },
  {
    id: 'passport',
    title: 'Passport Application (DFA)',
    agency: 'DFA',
    category: 'Identity & Civil',
    icon: 'flight_takeoff',
    readTime: '5 min read',
    verifiedDate: 'Verified Dec 2026',
    summary:
      'Book a DFA online appointment, prepare PSA civil registry documents, and bring valid IDs for your passport appearance.',
    portalUrl: 'https://www.passport.gov.ph',
    portalLabel: 'Official DFA Passport Portal (passport.gov.ph)',
    steps: [
      {
        phase: 'Appointment',
        title: 'Book Slot at passport.gov.ph',
        text: 'Select your preferred DFA Consular Office or Temporary Off-Site Passport Services (TOPS) location and confirm your appointment.',
        tip: 'DFA slots are free to book on passport.gov.ph—never buy slots from fixers.',
        links: [
          {
            label: 'Book DFA Passport Appointment',
            url: 'https://www.passport.gov.ph',
          },
        ],
      },
      {
        phase: 'Documents',
        title: 'Prepare PSA Birth Certificate & Valid ID',
        text: 'Gather your original PSA-authenticated Birth Certificate and at least one primary acceptable government ID.',
        tip: 'Bring clear photocopies of your IDs (front and back) on clean A4 paper.',
      },
      {
        phase: 'Print Forms',
        title: 'Print Confirmed Application Packet',
        text: 'Print your confirmed appointment form and e-receipt sent to your email address.',
        tip: 'Do not fold the barcode area on your application form.',
      },
      {
        phase: 'Consular Visit',
        title: 'Attend Personal Appearance',
        text: 'Arrive at the DFA office at least 30 minutes before your slot for document screening, encoding, and photo/biometrics capture.',
        tip: 'Remove contact lenses and earrings before photo capture.',
      },
    ],
    checklist: [
      'Printed DFA Confirmed Application Form',
      'Original PSA-authenticated Birth Certificate + photocopy',
      'Valid Government-Issued ID (original + photocopy)',
      'PSA Marriage Certificate (if applicable)',
    ],
  },
  {
    id: 'pnp',
    title: 'Police Clearance (PNP NPCS)',
    agency: 'PNP',
    category: 'Clearances',
    icon: 'local_police',
    readTime: '4 min read',
    verifiedDate: 'Verified Dec 2026',
    summary:
      'Register on the PNP National Police Clearance System (NPCS) and prepare IDs for your local police station visit.',
    portalUrl: 'https://pnpclearance.ph',
    portalLabel: 'PNP National Police Clearance System (pnpclearance.ph)',
    steps: [
      {
        phase: 'Online Profile',
        title: 'Register on PNP NPCS Portal',
        text: 'Create an account on the official PNP National Police Clearance System and complete your applicant profile.',
        tip: 'Double-check your current address and contact number.',
        links: [
          {
            label: 'Open PNP NPCS Portal',
            url: 'https://pnpclearance.ph',
          },
          {
            label: 'Official PNP Website',
            url: 'https://pnp.gov.ph',
          },
        ],
      },
      {
        phase: 'Schedule',
        title: 'Select Police Station & Date',
        text: 'Pick the participating police station nearest you and select an open appointment schedule.',
        tip: 'Note your transaction reference number.',
        links: [
          {
            label: 'Schedule Appointment (NPCS)',
            url: 'https://pnpclearance.ph',
          },
        ],
      },
      {
        phase: 'Verification',
        title: 'Bring 2 Valid IDs to the Station',
        text: 'Present your appointment reference and two original valid IDs at the police clearance desk for biometrics and photo capture.',
        tip: 'Arrive in neat attire.',
      },
      {
        phase: 'Claiming',
        title: 'Receive Your National Police Clearance',
        text: 'Wait for verification and claim your printed National Police Clearance.',
        tip: 'Keep your receipt and verify the QR code on the clearance.',
      },
    ],
    checklist: [
      'PNP NPCS Appointment Reference Number',
      '2 Original Valid Government IDs',
      'Official payment confirmation receipt (via authorized channel)',
    ],
  },
  {
    id: 'psa-birth',
    title: 'Birth Certificate Request (PSA)',
    agency: 'PSA',
    category: 'Identity & Civil',
    icon: 'description',
    readTime: '3 min read',
    verifiedDate: 'Verified Dec 2026',
    summary:
      'Learn how to request an official PSA Birth Certificate via CRS outlets or authorized online delivery portals.',
    portalUrl: 'https://psa.gov.ph',
    portalLabel: 'Philippine Statistics Authority (psa.gov.ph)',
    steps: [
      {
        phase: 'Details',
        title: 'Confirm Exact Civil Registry Details',
        text: 'Gather the full name at birth, date and place of birth, and parents’ full names as registered.',
        tip: 'If requesting for someone else, check authorization letter rules.',
      },
      {
        phase: 'Channel',
        title: 'Choose Walk-In Appointment or Online Portal',
        text: 'Book a PSA Civil Registry System (CRS) outlet appointment or use PSA’s official online ordering links listed on psa.gov.ph.',
        tip: 'Only use delivery portals linked directly from psa.gov.ph.',
        links: [
          {
            label: 'Book PSA CRS Outlet Appointment',
            url: 'https://crs-appointment.psahelpline.ph/',
          },
          {
            label: 'Order Online (PSAHelpline)',
            url: 'https://psahelpline.ph',
          },
          {
            label: 'Order Online (PSASerbilis)',
            url: 'https://www.psaserbilis.com.ph',
          },
        ],
      },
      {
        phase: 'Verification',
        title: 'Prepare Valid ID & Authorization (if representative)',
        text: 'Bring your valid government ID if claiming in person, or prepare a signed authorization letter if claiming for an immediate family member.',
        tip: 'Check the outlet’s operating hours before heading out.',
      },
    ],
    checklist: [
      'Exact birth details (Full name, date, city/province, parents’ names)',
      'Valid Government-Issued ID of requester',
      'Confirmed PSA CRS appointment slip (for walk-in outlets)',
      'Authorization letter + owner ID copy (if claiming for someone else)',
    ],
  },
  {
    id: 'comelec',
    title: 'Voter Registration (COMELEC)',
    agency: 'COMELEC',
    category: 'Identity & Civil',
    icon: 'how_to_vote',
    readTime: '4 min read',
    verifiedDate: 'Verified Dec 2026',
    summary:
      'Prepare eligibility requirements and valid IDs to register or transfer your voter record at your local COMELEC office.',
    portalUrl: 'https://www.comelec.gov.ph',
    portalLabel: 'Official COMELEC Portal (comelec.gov.ph)',
    steps: [
      {
        phase: 'Eligibility',
        title: 'Confirm Registration Period & Eligibility',
        text: 'Check comelec.gov.ph to confirm active registration schedules and verify residency requirements in your city or municipality.',
        tip: 'Registration is open only during announced COMELEC registration windows.',
        links: [
          {
            label: 'Check COMELEC Schedules',
            url: 'https://www.comelec.gov.ph',
          },
        ],
      },
      {
        phase: 'Forms',
        title: 'Download or Fill Out CEF-1 Form',
        text: 'Download the Application for Registration (CEF-1) from comelec.gov.ph or fill it out at the Office of the Election Officer.',
        tip: 'Print forms on long bond paper (8.5" x 13") if filling out in advance. Do not sign until in front of the Election Officer.',
        links: [
          {
            label: 'COMELEC Official Website (Voter Forms)',
            url: 'https://www.comelec.gov.ph',
          },
        ],
      },
      {
        phase: 'Biometrics',
        title: 'Appear in Person for Biometrics',
        text: 'Submit your form and valid ID showing your current address at your local COMELEC office for photo, fingerprint, and signature capture.',
        tip: 'Keep your acknowledgment stub for precinct verification.',
      },
    ],
    checklist: [
      'Valid ID with photo, signature, and current address',
      'Accomplished CEF-1 Application Form (or pen to fill out onsite)',
      'Proof of residency (if address is not on your ID)',
    ],
  },
  {
    id: 'philhealth',
    title: 'PhilHealth Registration',
    agency: 'PhilHealth',
    category: 'Taxes & Benefits',
    icon: 'health_and_safety',
    readTime: '4 min read',
    verifiedDate: 'Verified Dec 2026',
    summary:
      'Register for your PhilHealth Identification Number (PIN) and Member Data Record (MDR) as a first-time member.',
    portalUrl: 'https://www.philhealth.gov.ph',
    portalLabel: 'Official PhilHealth Portal (philhealth.gov.ph)',
    steps: [
      {
        phase: 'Form Prep',
        title: 'Download PhilHealth Member Registration Form (PMRF)',
        text: 'Get the latest PMRF from philhealth.gov.ph and fill out your personal details and declared dependents.',
        tip: 'Write clearly in block letters if submitting a printed form.',
        links: [
          {
            label: 'Download Official PMRF (PDF)',
            url: 'https://www.philhealth.gov.ph/downloads/membership/pmrf_012020.pdf',
          },
        ],
      },
      {
        phase: 'Documents',
        title: 'Prepare Valid ID & Supporting Records',
        text: 'Bring at least one valid government ID or PSA Birth Certificate to verify your identity.',
        tip: 'If adding dependents, bring copies of their birth or marriage certificates.',
      },
      {
        phase: 'Submission',
        title: 'Submit at PhilHealth Local Health Insurance Office',
        text: 'Submit your PMRF at a PhilHealth branch or express kiosk to receive your PIN and printed Member Data Record (MDR).',
        tip: 'Register an online PhilHealth Member Portal account afterward.',
        links: [
          {
            label: 'PhilHealth Member Portal',
            url: 'https://memberinquiry.philhealth.gov.ph',
          },
        ],
      },
    ],
    checklist: [
      'Accomplished PhilHealth Member Registration Form (PMRF)',
      'Valid Government-Issued ID (original + photocopy)',
      'PSA Birth Certificate copy',
      'Dependent documents (if applicable)',
    ],
  },
  {
    id: 'sss',
    title: 'SSS Registration',
    agency: 'SSS',
    category: 'Taxes & Benefits',
    icon: 'account_balance',
    readTime: '4 min read',
    verifiedDate: 'Verified Dec 2026',
    summary:
      'Apply for your permanent Social Security (SS) Number online via My.SSS and prepare documents for status verification.',
    portalUrl: 'https://www.sss.gov.ph',
    portalLabel: 'Official SSS Portal (sss.gov.ph)',
    steps: [
      {
        phase: 'Online Step',
        title: 'Apply for an SS Number Online',
        text: 'Visit sss.gov.ph and use the online SS Number application facility to enter your email and personal information.',
        tip: 'Use a permanent personal email address, not a school or temporary work email.',
        links: [
          {
            label: 'Apply on Official SSS Website',
            url: 'https://www.sss.gov.ph',
          },
        ],
      },
      {
        phase: 'Confirmation',
        title: 'Verify Email & Upload Supporting ID',
        text: 'Click the confirmation link sent to your email and upload a clear scan of your PSA Birth Certificate or valid primary ID.',
        tip: 'Save your generated SS Number slip and E-1 form as PDF.',
      },
      {
        phase: 'Permanent Status',
        title: 'Complete Branch Verification if Prompted',
        text: 'If your status is temporary, bring your original birth certificate or primary ID to any SSS branch to upgrade to permanent status.',
        tip: 'Check your My.SSS account to monitor your membership status.',
        links: [
          {
            label: 'Open My.SSS Member Portal',
            url: 'https://member.sss.gov.ph',
          },
        ],
      },
    ],
    checklist: [
      'Active personal email address',
      'Digital/clear copy of PSA Birth Certificate or valid primary ID',
      'Saved copy of SSS Number Slip / E-1 Form',
    ],
  },
  {
    id: 'bir-tin',
    title: 'TIN Application (BIR ORUS)',
    agency: 'BIR',
    category: 'Taxes & Benefits',
    icon: 'receipt_long',
    readTime: '5 min read',
    verifiedDate: 'Verified Dec 2026',
    summary:
      'Understand how first-time employees, freelancers, or EO 98 applicants obtain a Taxpayer Identification Number (TIN) via BIR ORUS.',
    portalUrl: 'https://orus.bir.gov.ph',
    portalLabel: 'Official BIR ORUS Portal (orus.bir.gov.ph)',
    steps: [
      {
        phase: 'Category',
        title: 'Identify Your Taxpayer Type',
        text: 'Determine whether you are applying for local employment (Form 1902), self-employed/professional (Form 1901), or EO 98 (Form 1904).',
        tip: 'Remember: a person can only have ONE TIN for life.',
        links: [
          {
            label: 'Official BIR Website & Forms',
            url: 'https://www.bir.gov.ph',
          },
        ],
      },
      {
        phase: 'ORUS Portal',
        title: 'Register on BIR ORUS (Online Registration)',
        text: 'Access the Online Registration and Update System (ORUS) via orus.bir.gov.ph to submit your TIN application digitally where eligible.',
        tip: 'If employed, coordinate with your employer’s HR first—they often initiate Form 1902.',
        links: [
          {
            label: 'Open BIR ORUS Portal',
            url: 'https://orus.bir.gov.ph',
          },
        ],
      },
      {
        phase: 'Verification',
        title: 'Prepare Valid ID & Supporting Papers',
        text: 'Have a valid government ID showing your address and any employment or EO 98 supporting document ready for upload or RDO verification.',
        tip: 'Confirm your assigned Revenue District Office (RDO) code.',
        links: [
          {
            label: 'BIR RDO & TIN Verification Portal',
            url: 'https://edstnew.bir.gov.ph/',
          },
        ],
      },
    ],
    checklist: [
      'Valid Government-Issued ID with current address',
      'PSA Birth Certificate copy',
      'Correct BIR Form type (1902, 1901, or 1904)',
      'Active email address for BIR ORUS verification',
    ],
  },
  {
    id: 'pagibig',
    title: 'Pag-IBIG Fund Registration',
    agency: 'Pag-IBIG',
    category: 'Taxes & Benefits',
    icon: 'home_work',
    readTime: '4 min read',
    verifiedDate: 'Verified Dec 2026',
    summary:
      'Generate your Pag-IBIG Membership ID (MID) Number online and set up your Virtual Pag-IBIG account.',
    portalUrl: 'https://www.pagibigfundservices.com/virtualpagibig',
    portalLabel: 'Virtual Pag-IBIG Portal (pagibigfundservices.com)',
    steps: [
      {
        phase: 'Online Reg',
        title: 'Register via Virtual Pag-IBIG',
        text: 'Go to the official Pag-IBIG Online Membership Registration portal and fill out your personal and employment details.',
        tip: 'Keep your Registration Tracking Number (RTN) safe.',
        links: [
          {
            label: 'Pag-IBIG Online Membership Registration',
            url: 'https://www.pagibigfundservices.com/OnlineMembershipRegistration/',
          },
        ],
      },
      {
        phase: 'MID Number',
        title: 'Retrieve Your Permanent MID Number',
        text: 'After processing, retrieve your 12-digit Pag-IBIG Membership ID (MID) Number using your RTN.',
        tip: 'Screenshot or print your Member’s Data Form (MDF) for employer records.',
      },
      {
        phase: 'Account',
        title: 'Activate Virtual Pag-IBIG',
        text: 'Create a Virtual Pag-IBIG account to track your contributions and savings later on.',
        tip: 'Ensure your mobile number is active for OTP verification.',
        links: [
          {
            label: 'Open Virtual Pag-IBIG Portal',
            url: 'https://www.pagibigfundservices.com/virtualpagibig',
          },
        ],
      },
    ],
    checklist: [
      'Active mobile number and email address',
      'Valid Government-Issued ID',
      'Registration Tracking Number (RTN) saved',
      'Printed or PDF Member’s Data Form (MDF)',
    ],
  },
];

export const CITY_CENTERS: Record<string, { lat: number; lng: number }> = {
  'Quezon City': { lat: 14.676, lng: 121.0437 },
  Manila: { lat: 14.5995, lng: 120.9842 },
  Makati: { lat: 14.5547, lng: 121.0244 },
  Pasig: { lat: 14.5764, lng: 121.0851 },
  'Cebu City': { lat: 10.3157, lng: 123.8854 },
  'Davao City': { lat: 7.1907, lng: 125.4553 },
};

export const OFFICIAL_RESOURCES: ResourceGroup[] = [
  {
    category: 'Identity & Civil Registry',
    items: [
      {
        name: 'PhilSys National ID',
        url: 'https://philsys.gov.ph',
        desc: 'Official Philippine Identification System portal and registration centers.',
        hotline: '1388 (PSA)',
      },
      {
        name: 'PSA Civil Registry',
        url: 'https://psa.gov.ph',
        desc: 'Official Philippine Statistics Authority site for birth & marriage certificates.',
        hotline: '(02) 8462-6600',
      },
      {
        name: 'DFA Passport Appointment',
        url: 'https://passport.gov.ph',
        desc: 'Official Department of Foreign Affairs online passport appointment system.',
        hotline: '(02) 8234-3488',
      },
      {
        name: 'COMELEC Voter Portal',
        url: 'https://comelec.gov.ph',
        desc: 'Official Commission on Elections schedules, forms, and precinct finder.',
        hotline: '(02) 8527-5585',
      },
    ],
  },
  {
    category: 'Clearances & Licensing',
    items: [
      {
        name: 'NBI Clearance Online',
        url: 'https://clearance.nbi.gov.ph',
        desc: 'Official National Bureau of Investigation appointment & renewal portal.',
        hotline: '(02) 8523-8231',
      },
      {
        name: 'LTO LTMS Portal',
        url: 'https://portal.lto.gov.ph',
        desc: 'Land Transportation Management System for licensing, CDE online exam, and motor vehicle info.',
        hotline: '1342',
      },
      {
        name: 'PNP National Police Clearance (NPCS)',
        url: 'https://pnpclearance.ph',
        desc: 'Official Philippine National Police online clearance registration and scheduling portal.',
        hotline: '911 / (02) 8723-0401',
      },
    ],
  },
  {
    category: 'Taxes, Health & Benefits',
    items: [
      {
        name: 'BIR ORUS System',
        url: 'https://orus.bir.gov.ph',
        desc: 'Bureau of Internal Revenue Online Registration and Update System for TIN applications.',
        hotline: '(02) 8538-3200',
      },
      {
        name: 'PhilHealth Member Portal',
        url: 'https://memberinquiry.philhealth.gov.ph',
        desc: 'Philippine Health Insurance Corp. portal for contributions, profile, and MDR printing.',
        hotline: '(02) 8662-2588',
      },
      {
        name: 'SSS Online (My.SSS)',
        url: 'https://member.sss.gov.ph',
        desc: 'Social Security System member portal for SS records, contributions, and applications.',
        hotline: '1455',
      },
      {
        name: 'Virtual Pag-IBIG',
        url: 'https://www.pagibigfundservices.com/virtualpagibig',
        desc: 'Official Pag-IBIG Fund online portal for MID registration, savings, and loans.',
        hotline: '(02) 8724-4244',
      },
    ],
  },
];

export const I18N: Record<
  Language,
  {
    disclaimerShort: string;
    homeEyebrow: string;
    homeGreeting: string;
    continueLabel: string;
    resumeStepBtn: string;
    searchPlaceholder: string;
    viewGuideBtn: string;
    findOfficesBtn: string;
    officesBtn: string;
    noMatchesTitle: string;
    noMatchesDesc: string;
    showAllBtn: string;
  }
> = {
  en: {
    disclaimerShort: 'Educational guide only — not an official PH government agency.',
    homeEyebrow: 'First-Time Applicant Guide',
    homeGreeting: 'What would you like to accomplish today?',
    continueLabel: 'Continue Your Guide',
    resumeStepBtn: 'Resume Step Guide',
    searchPlaceholder: 'Search procedure or agency (LTO, BIR, DFA, PSA)...',
    viewGuideBtn: 'View Guide',
    findOfficesBtn: 'Find Offices',
    officesBtn: 'Offices',
    noMatchesTitle: 'No matching procedures',
    noMatchesDesc: 'Try searching another keyword like PSA, LTO, NBI, or PhilHealth.',
    showAllBtn: 'Show All 12 Guides',
  },
  taglish: {
    disclaimerShort: 'Gabay pang-edukasyon lang — hindi ito opisyal na ahensya ng gobyerno.',
    homeEyebrow: 'Gabay para sa First-Time Applicants',
    homeGreeting: 'Ano ang gusto mong asikasuhin ngayon?',
    continueLabel: 'Ituloy ang Iyong Gabay',
    resumeStepBtn: 'Ituloy ang Step Guide',
    searchPlaceholder: 'Maghanap ng guide o ahensya (LTO, BIR, DFA, PSA)...',
    viewGuideBtn: 'Tingnan ang Guide',
    findOfficesBtn: 'Hanapin ang Branch',
    officesBtn: 'Branches',
    noMatchesTitle: 'Walang nahanap na procedure',
    noMatchesDesc: 'Subukan mag-search ng ibang keyword tulad ng PSA, LTO, NBI, o PhilHealth.',
    showAllBtn: 'Ipakita Lahat ng 12 Guides',
  },
};

export const DEFAULT_STATE: AppState = {
  started: false,
  activeTab: 'home',
  subView: null,
  activeProcedureId: 'philsys',
  stepIndexByProc: { philsys: 1 },
  checklistByProc: { philsys: [0] },
  completedProcs: [],
  selectedCategory: 'All',
  selectedCity: 'Quezon City',
  officeFilter: 'All Branches',
  selectedOfficeId: null,
  language: 'en',
  textScale: 'md',
};

export function getProcedureProgress(
  proc: Procedure,
  stepIndexByProc: Record<string, number>,
  checklistByProc: Record<string, number[]>
): number {
  const stepIdx = stepIndexByProc[proc.id] ?? -1;
  const checkedCount = (checklistByProc[proc.id] || []).length;
  const totalUnits = proc.steps.length + proc.checklist.length;
  if (totalUnits === 0) return 0;
  const doneSteps = stepIdx >= 0 ? Math.min(stepIdx + 1, proc.steps.length) : 0;
  return Math.round(((doneSteps + checkedCount) / totalUnits) * 100);
}
