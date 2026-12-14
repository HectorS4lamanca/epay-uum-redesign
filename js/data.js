/* =====================================================================
   ePay UUM — Redesigned prototype: content and reference data
   ---------------------------------------------------------------------
   Everything the pages show that comes from the ORIGINAL system lives
   here, so the team can check it against the live site in one place.

   Tags used in comments:
     [SEEN]    copied from the original screenshots
     [STATED]  told to us by the project team
     [ASSUMED] not visible in the screenshots — VERIFY on the live site
     [DRAFT]   new helper text written for the redesign (meaning only;
               no new business rules)
   ===================================================================== */
window.EPAY_DATA = {

  /* ---------- Payment categories (all 13 kept) [SEEN] ----------
     code      = original menu label, shown on every card so users of the
                 old system still recognise it
     name      = easier-to-read label (same meaning)
     group     = new grouping for the category page (Hick's law)
     desc      = [DRAFT] one-line description — confirm with Bursary
     taxRelief = shows the "Tax Relief Claim Checking" pop-up at Step 3
                 WAKAF [SEEN in screenshot]; DONATION/SPONSORSHIP [ASSUMED]
     types     = Payment Type options. WAKAF -> WAKAF [SEEN];
                 all others [ASSUMED]: same as the category code
     paymentFor= Payment For options. WAKAF -> TABUNG WAKAF UUM [SEEN];
                 all others [ASSUMED]: not known yet, so the optional field
                 offers "Not applicable" only
  */
  groups: [
    { id: 'giving',   title: 'Wakaf, donations and sponsorship', icon: 'heart',    tone: 'rose' },
    { id: 'services', title: 'University services and events',   icon: 'building', tone: 'violet' },
    { id: 'fines',    title: 'Fines, deposits and rental',        icon: 'receipt',  tone: 'orange' },
    { id: 'advance',  title: 'Advances and refunds',              icon: 'repeat',   tone: 'teal' }
  ],

  categories: [
    { code: 'WAKAF', name: 'Wakaf (Endowment)', group: 'giving', taxRelief: true,
      desc: 'Endowment contribution to the UUM Wakaf fund.',
      keywords: 'endowment tabung wakaf', types: ['WAKAF'], paymentFor: ['TABUNG WAKAF UUM'] },
    { code: 'DONATION/SPONSORSHIP', name: 'Donation / Sponsorship', group: 'giving', taxRelief: true,
      desc: 'Donation or sponsorship to UUM with a tax-exempt receipt.',
      keywords: 'sumbangan tajaan tax exemption', types: ['DONATION/SPONSORSHIP'], paymentFor: [] },
    { code: 'DONATION/SPONSORSHIP (WITHOUT TAX EXEMPTION)', name: 'Donation / Sponsorship (without tax exemption)', group: 'giving', taxRelief: false,
      desc: 'Donation or sponsorship to UUM without a tax-exempt receipt.',
      keywords: 'sumbangan tajaan no tax', types: ['DONATION/SPONSORSHIP (WITHOUT TAX EXEMPTION)'], paymentFor: [] },

    { code: 'SERVICE FOR STUDENT', name: 'Service for Student', group: 'services', taxRelief: false,
      desc: 'Student services that are not billed in your student statement.',
      keywords: 'student', types: ['SERVICE FOR STUDENT'], paymentFor: [] },
    { code: 'MEDICAL SERVICES', name: 'Medical Services', group: 'services', taxRelief: false,
      desc: 'Charges for medical services provided by UUM.',
      keywords: 'clinic health', types: ['MEDICAL SERVICES'], paymentFor: [] },
    { code: 'CONFERENCE/TRAINING', name: 'Conference / Training', group: 'services', taxRelief: false,
      desc: 'Registration fees for UUM conferences, seminars and training.',
      keywords: 'seminar workshop course registration', types: ['CONFERENCE/TRAINING'], paymentFor: [] },
    { code: 'SALES/SERVICES', name: 'Sales / Services', group: 'services', taxRelief: false,
      desc: 'Purchase of UUM products or services.',
      keywords: 'buy purchase', types: ['SALES/SERVICES'], paymentFor: [] },
    { code: 'OTHER SERVICES', name: 'Other Services', group: 'services', taxRelief: false,
      desc: 'Services that do not fit any other category.',
      keywords: 'others misc', types: ['OTHER SERVICES'], paymentFor: [] },

    { code: 'FINE', name: 'Fine', group: 'fines', taxRelief: false,
      desc: 'Fines and penalties issued by UUM, such as summonses.',
      keywords: 'summons saman penalty compound', types: ['FINE'], paymentFor: [] },
    { code: 'DEPOSIT', name: 'Deposit', group: 'fines', taxRelief: false,
      desc: 'Deposits paid to UUM.',
      keywords: 'cagaran', types: ['DEPOSIT'], paymentFor: [] },
    { code: 'RENTAL', name: 'Rental', group: 'fines', taxRelief: false,
      desc: 'Rental of UUM premises, facilities or equipment.',
      keywords: 'sewa hall venue', types: ['RENTAL'], paymentFor: [] },

    { code: 'ADVANCE PAYMENT', name: 'Advance Payment', group: 'advance', taxRelief: false,
      desc: 'Payments made to UUM in advance.',
      keywords: 'pendahuluan', types: ['ADVANCE PAYMENT'], paymentFor: [] },
    { code: 'REFUND FOR ADVANCE', name: 'Refund for Advance', group: 'advance', taxRelief: false,
      desc: 'Returning an unused advance to UUM.',
      keywords: 'pendahuluan return balance', types: ['REFUND FOR ADVANCE'], paymentFor: [] }
  ],

  /* ---------- Payer types ----------
     UUM STUDENT and PUBLIC [SEEN]; staff and alumni [STATED by team],
     exact labels [ASSUMED]. needsId = shows "Staff/Matric No." [STATED] */
  payerTypes: [
    { value: 'UUM STUDENT', label: 'UUM STUDENT', idLabel: 'Matric No.', needsId: true,  role: 'UUM Student', icon: 'grad',   tone: 'blue' },
    { value: 'UUM STAFF',   label: 'UUM STAFF',   idLabel: 'Staff No.',  needsId: true,  role: 'UUM Staff',   icon: 'idcard', tone: 'teal' },
    { value: 'ALUMNI',      label: 'ALUMNI',      idLabel: 'Matric No. (as a former student)', needsId: true, role: 'Alumni', icon: 'users', tone: 'violet' },
    { value: 'PUBLIC',      label: 'PUBLIC',      idLabel: '', needsId: false, role: 'Public', icon: 'user', tone: 'gray' }
  ],

  /* ---------- Payment modes [SEEN] ----------
     FPX charge RM0.50 [SEEN]. Card charge [ASSUMED] RM0.00 — VERIFY. */
  paymentModes: [
    { value: 'FPX',  title: 'FPX online banking', desc: 'Pay directly from your Malaysian bank account.', charge: 0.50, badges: ['FPX'] },
    { value: 'CARD', title: 'Debit / credit card', desc: 'Pay with a Visa or Mastercard card.',           charge: 0.00, badges: ['VISA', 'Mastercard'] }
  ],

  /* ---------- Tax relief [SEEN wording in pop-up] ---------- */
  taxReliefNeeds: [
    'Payee name or company name',
    'Identification card no., passport no. or company registration no.',
    'Address'
  ],

  /* ---------- MyKad place-of-birth codes that do not exist ----------
     Used by the IC check (digits 7–8). Based on the JPN code table. */
  invalidPlaceCodes: ['00', '17', '18', '19', '20', '69', '70', '73', '80', '81', '94', '95', '96', '97'],

  /* ---------- Address lists ---------- */
  states: ['Johor', 'Kedah', 'Kelantan', 'Melaka', 'Negeri Sembilan', 'Pahang', 'Perak', 'Perlis',
    'Pulau Pinang', 'Sabah', 'Sarawak', 'Selangor', 'Terengganu', 'W.P. Kuala Lumpur',
    'W.P. Labuan', 'W.P. Putrajaya', 'Others (outside Malaysia)'],

  countries: ('Malaysia|Afghanistan|Albania|Algeria|Andorra|Angola|Argentina|Armenia|Australia|Austria|Azerbaijan|' +
    'Bahrain|Bangladesh|Belarus|Belgium|Benin|Bhutan|Bolivia|Bosnia and Herzegovina|Botswana|Brazil|Brunei|Bulgaria|' +
    'Burkina Faso|Burundi|Cambodia|Cameroon|Canada|Chad|Chile|China|Colombia|Comoros|Congo|Costa Rica|Croatia|Cuba|' +
    'Cyprus|Czechia|Denmark|Djibouti|Dominican Republic|Ecuador|Egypt|Eritrea|Estonia|Eswatini|Ethiopia|Fiji|Finland|' +
    'France|Gabon|Gambia|Georgia|Germany|Ghana|Greece|Guatemala|Guinea|Honduras|Hong Kong|Hungary|Iceland|India|' +
    'Indonesia|Iran|Iraq|Ireland|Italy|Jamaica|Japan|Jordan|Kazakhstan|Kenya|Kuwait|Kyrgyzstan|Laos|Latvia|Lebanon|' +
    'Lesotho|Liberia|Libya|Lithuania|Luxembourg|Macao|Madagascar|Malawi|Maldives|Mali|Malta|Mauritania|Mauritius|' +
    'Mexico|Mongolia|Montenegro|Morocco|Mozambique|Myanmar|Namibia|Nepal|Netherlands|New Zealand|Niger|Nigeria|' +
    'North Macedonia|Norway|Oman|Pakistan|Palestine|Panama|Papua New Guinea|Paraguay|Peru|Philippines|Poland|Portugal|' +
    'Qatar|Romania|Russia|Rwanda|Saudi Arabia|Senegal|Serbia|Sierra Leone|Singapore|Slovakia|Slovenia|Somalia|' +
    'South Africa|South Korea|South Sudan|Spain|Sri Lanka|Sudan|Sweden|Switzerland|Syria|Taiwan|Tajikistan|Tanzania|' +
    'Thailand|Timor-Leste|Togo|Tunisia|Turkey|Turkmenistan|Uganda|Ukraine|United Arab Emirates|United Kingdom|' +
    'United States|Uruguay|Uzbekistan|Venezuela|Vietnam|Yemen|Zambia|Zimbabwe|Others').split('|'),

  /* Short forms people type for a state; the state box accepts them */
  stateAliases: {
    'kl': 'W.P. Kuala Lumpur', 'kuala lumpur': 'W.P. Kuala Lumpur', 'putrajaya': 'W.P. Putrajaya', 'labuan': 'W.P. Labuan',
    'penang': 'Pulau Pinang', 'pinang': 'Pulau Pinang', 'malacca': 'Melaka', 'n9': 'Negeri Sembilan', 'ns': 'Negeri Sembilan',
    'others': 'Others (outside Malaysia)', 'other': 'Others (outside Malaysia)'
  },

  /* Short forms people type for a country; the country box accepts them */
  countryAliases: {
    'usa': 'United States', 'us': 'United States', 'america': 'United States', 'uk': 'United Kingdom',
    'britain': 'United Kingdom', 'england': 'United Kingdom', 'uae': 'United Arab Emirates', 'korea': 'South Korea',
    'msia': 'Malaysia', 'brunei darussalam': 'Brunei', 'holland': 'Netherlands', 'viet nam': 'Vietnam', 'burma': 'Myanmar'
  },

  /* ---------- Home page: banks for FPX [SEEN as logos] ----------
     The original shows bank logos. The prototype shows a small coloured
     badge with a short code instead (generic graphic, not the real logo).
     note = [SEEN] "Not available for retail"; preview = shown on the card */
  fpxBanks: [
    { name: 'Affin Bank',                 code: 'AFFIN', color: '#0B4DA2' },
    { name: 'Affin Islamic',              code: 'AFF-i', color: '#0B4DA2' },
    { name: 'AGRONet (Agrobank)',         code: 'AGRO',  color: '#D9541E' },
    { name: 'Alliance Bank',              code: 'ABMB',  color: '#1B2F6E' },
    { name: 'Alliance Islamic Bank',      code: 'ABMB-i',color: '#1B2F6E' },
    { name: 'AmBank',                     code: 'AMB',   color: '#C8102E', preview: true },
    { name: 'AmBank Islamic',             code: 'AMB-i', color: '#C8102E' },
    { name: 'Bank Islam',                 code: 'BIMB',  color: '#B0185E', preview: true },
    { name: 'Bank Muamalat',              code: 'BMMB',  color: '#5B2C83' },
    { name: 'Bank of China',              code: 'BOC',   color: '#A5161D' },
    { name: 'Bank Rakyat',                code: 'BKRM',  color: '#0060A9', preview: true },
    { name: 'BNP Paribas',                code: 'BNP',   color: '#00875A', note: 'Not available for retail' },
    { name: 'BSN',                        code: 'BSN',   color: '#1E7FC2', preview: true },
    { name: 'CIMB Bank',                  code: 'CIMB',  color: '#B5121B', preview: true },
    { name: 'CIMB Islamic',               code: 'CIMB-i',color: '#B5121B' },
    { name: 'Citibank',                   code: 'CITI',  color: '#056DAE' },
    { name: 'Deutsche Bank',              code: 'DB',    color: '#0018A8', note: 'Not available for retail' },
    { name: 'Hong Leong Bank',            code: 'HLB',   color: '#00387A', preview: true },
    { name: 'Hong Leong Islamic Bank',    code: 'HLB-i', color: '#00387A' },
    { name: 'HSBC Bank',                  code: 'HSBC',  color: '#C4000F' },
    { name: 'HSBC Amanah',                code: 'HSBC-A',color: '#C4000F' },
    { name: 'Kuwait Finance House',       code: 'KFH',   color: '#00704A' },
    { name: 'Maybank',                    code: 'MBB',   color: '#F2C100', text: '#1A1A1A', preview: true },
    { name: 'Maybank Islamic',            code: 'MBB-i', color: '#F2C100', text: '#1A1A1A' },
    { name: 'OCBC Bank',                  code: 'OCBC',  color: '#C9221B' },
    { name: 'OCBC Al-Amin',               code: 'OCBC-A',color: '#C9221B' },
    { name: 'Public Bank',                code: 'PBB',   color: '#C2001A', preview: true },
    { name: 'Public Islamic Bank',        code: 'PIB',   color: '#C2001A' },
    { name: 'RHB Bank',                   code: 'RHB',   color: '#0067B1', preview: true },
    { name: 'RHB Islamic Bank',           code: 'RHB-i', color: '#0067B1' },
    { name: 'Standard Chartered',         code: 'SCB',   color: '#0A6EBD' },
    { name: 'Standard Chartered Saadiq',  code: 'SCB-S', color: '#1B7F3B' },
    { name: 'UOB',                        code: 'UOB',   color: '#00205B' }
  ],

  /* ---------- Check Payment Status: sample records (FICTIONAL) ----------
     The status pages need no database: these records are shown for any
     valid email + IC/passport, together with payments submitted in this
     browser tab. daysAgo keeps the dates recent. status: success | pending | failed */
  demoIdentity: { email: 'demo.user@example.com', idType: 'PASSPORT', id: 'DEMO12345' },
  demoPayments: [
    { daysAgo: 0,   time: '09:14', category: 'FINE', desc: 'Parking summons', amount: 50.00, mode: 'FPX', status: 'pending' },
    { daysAgo: 3,   time: '21:37', category: 'RENTAL', desc: 'Seminar room rental for club event', amount: 150.00, mode: 'FPX', status: 'failed' },
    { daysAgo: 12,  time: '11:02', category: 'CONFERENCE/TRAINING', desc: 'Workshop registration fee', amount: 80.00, mode: 'CARD', status: 'success' },
    { daysAgo: 47,  time: '16:45', category: 'WAKAF', paymentFor: 'TABUNG WAKAF UUM', desc: 'Wakaf contribution', amount: 30.00, mode: 'FPX', status: 'success' },
    { daysAgo: 96,  time: '10:20', category: 'DEPOSIT', desc: 'Equipment loan deposit', amount: 100.00, mode: 'FPX', status: 'success', onBehalfOf: 'Ahmad Firdaus bin Rahim' },
    { daysAgo: 181, time: '14:08', category: 'SALES/SERVICES', desc: 'University souvenir purchase', amount: 45.00, mode: 'CARD', status: 'success' }
  ],
  statuses: {
    success: { label: 'Successful',   cls: 'st-success', icon: 'check' },
    pending: { label: 'Pending',      cls: 'st-pending', icon: 'clock' },
    failed:  { label: 'Unsuccessful', cls: 'st-failed',  icon: 'x' }
  },

  /* ---------- Placeholder pages for services outside the study ----------
     The live system opens these; the prototype explains where they go. */
  services: {
    fims:          { title: 'Student FIMS portal', who: 'Current students',
                     text: 'Current students log in to the Student FIMS portal to pay through debit/credit card, FPX, bill payment or bill presentment. Payments update in real time.' },
    'new-card':    { title: 'New student — pay by debit / credit card', who: 'New students (local / international)',
                     text: 'Opens the card payment page for new students. Payment is updated to the student portal (Financial Information) on the next working day (T+1).' },
    'new-fpx':     { title: 'New student — pay by FPX', who: 'New students (local / international)',
                     text: 'Opens the FPX payment page for new students. Payment is updated to the student portal (Financial Information) on the next working day (T+1).' },
    'bank-islam':  { title: 'Bank Islam — Bill Presentment', who: 'New students (local / international)',
                     text: 'Instructions for paying through Bill Presentment at Bank Islam.' },
    'bank-cimb':   { title: 'CIMB Clicks — Bill Payment', who: 'New students (local / international)',
                     text: 'Instructions for paying through Bill Payment on CIMB Clicks.' },
    'bank-maybank':{ title: 'Maybank2u — Bill Payment', who: 'New students (local / international)',
                     text: 'Instructions for paying through Bill Payment on Maybank2u.' },
    alumni:        { title: 'Alumni — Debt Settlement', who: 'Alumni (ex-students)',
                     text: 'Former students settle any outstanding balance here.' },
    requery:       { title: 'Check Payment Status (Requery Transaction)', who: 'Anyone who has made a payment',
                     text: 'Check the status of a payment you have already made.' },
    contacts:      { title: 'Contact list', who: 'Everyone',
                     text: 'Full list of UUM contacts for payment enquiries.' }
  },

  /* ---------- Guides & policy links ----------
     url '' = [ASSUMED] address not known — VERIFY and paste the live link */
  guides: [
    { label: 'Payment via Bill Presentment at Bank Islam', url: '' },
    { label: 'Payment via Bill Payment at Maybank2u / CIMB Clicks', url: '' },
    { label: 'Payment via ePay UUM', url: 'https://epay.uum.edu.my/doc/ePay_payment_via_ePay_v1.1.pdf' }
  ],
  policies: [
    { label: 'Terms & Conditions', url: 'https://epay.uum.edu.my/doc/epay_term.pdf' },
    { label: 'Privacy Policy', url: '' }
  ]
};
