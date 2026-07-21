// Manually transcribed from the Bateman Collective "All Leads" tab
// screenshot (page 1 of 2026-07-21). This is a seed dataset, not a live
// feed — there is no connected export/API yet. The user has indicated the
// true total is ~55-56 leads; this page shows 35 (34 real + 1 test), so
// at least one more page is still missing. Append objects to LEADS,
// following the same shape, once the remaining page(s) are provided.
//
// `disposition` is remapped to the real REI BlackBook Call Disposition list
// (see dispositions.js) instead of the old Bateman Collective tags.
// `legacyDisposition` keeps the original tag for traceability. Mapping used,
// since REI BlackBook has no exact equivalents for the old tags:
//   "No Contact"                            -> "Unresponsive"
//   "Non-Seller | SPAM"                     -> "Spam Lead"
//   "Unqualified Seller | Already Listed"   -> "Listed with Realtor"
//   "Unqualified Seller | Poor Location"    -> "Out of Buy Box"
//   "Non-Seller | Other" (vacant lot/empty lot question) -> "Out of Buy Box"
//   "Non-Seller | Other" (went with a realtor / already listed for sale) -> "Listed with Realtor"
//   "Non-Seller | Other" (fake/test submission, per notes)  -> "Invalid Information"
//   "Unqualified Seller | Other" (notes say "we passed")    -> "We Passed"
//   "Qualified | Appointment"               -> "Appointment Completed"
//   "Qualified | Contract" (escrow mentioned)         -> "Opened Escrow"
//   "Qualified | Contract" (signed, no escrow mention) -> "Contract Sent"
//   "Test Lead"                             -> excluded from KPIs (isTest: true)
//   (blank)                                 -> "New" (not yet worked)
// Several of these are best-effort judgment calls based on truncated note
// text ("...") visible in the screenshot — flag anything that looks off.
const LEADS = [
  { id: "L035", date: "2026-07-20T14:50:34", name: "Stephanie Aguilar", address: "1645 Concord Ave", phone: "5503958031", email: "stephanie.cambreros@yahoo.com", disposition: "Not Ready Yet", legacyDisposition: "Unqualified Seller | Other", notes: "Not in a rush to sell, just wants to know h...", source: "Google", campaign: "23013739190", isTest: false },
  { id: "L034", date: "2026-07-20T12:04:52", name: "", address: "1200 DeKalb Ave NE, Atlanta, GA, USA", phone: "4085153788", email: "", disposition: "Out of Buy Box", legacyDisposition: "Unqualified Seller | Poor Location", notes: "Out of Twin Home Buyer's Buy Box", source: "Google", campaign: "23013739190", isTest: false },
  { id: "L033", date: "2026-07-20T01:34:09", name: "Alyssia Esquivel", address: "1270 South Rose", phone: "2097185390", email: "alyssiaesquivel98@gmail.com", disposition: null, legacyDisposition: null, notes: "", source: "Google", campaign: "23013739190", isTest: false },
  { id: "L011", date: "2026-07-20T01:06:14", name: "Jeffrey Bryant", address: "26385 Adrian Ave, Hayward, CA, USA", phone: "9254372355", email: "jeffyb@comcast.net", disposition: null, legacyDisposition: null, notes: "", source: "Facebook", campaign: "BOFU - Bateman", isTest: false },
  { id: "L010", date: "2026-07-17T23:23:39", name: "Wendy Zampardi", address: "3119 Hillside Drive, Fortuna, CA, USA", phone: "7077232369", email: "wzampardi@gmail.com", disposition: "Out of Buy Box", legacyDisposition: "Non-Seller | Other", notes: "The property is a vacant lot...", source: "Facebook", campaign: "BOFU - Bateman", isTest: false },
  { id: "L009", date: "2026-07-17T15:37:25", name: "", address: "1 Green Point Lane, Novato, CA, USA", phone: "9162135913", email: "", disposition: "Listed with Realtor", legacyDisposition: "Unqualified Seller | Already Listed", notes: "The listing agent is also the owner - alre...", source: "Facebook", campaign: "BOFU - Bateman", isTest: false },
  { id: "L032", date: "2026-07-16T10:52:19", name: "Chris J. Giro", address: "18 Hampton Rd, Occidental, CA 95465, USA", phone: "7072929001", email: "sebastopolglass@gmail.com", disposition: "We Passed", legacyDisposition: "Unqualified Seller | Other", notes: "We passed on this lead - as property is ...", source: "Google", campaign: "23013739190", isTest: false },
  { id: "L031", date: "2026-07-15T21:48:34", name: "Jesse Davis", address: "2440 Orchard Dr, Martinez, CA, USA", phone: "9258122778", email: "yoser.jessedavis@gmail.com", disposition: "Listed with Realtor", legacyDisposition: "Non-Seller | Other", notes: "The property is already for sale in redfin...", source: "Google", campaign: "23013739190", isTest: false },
  { id: "L030", date: "2026-07-15T04:16:54", name: "Roger William", address: "2318 Amboy Avenue, Stockton, CA, USA", phone: "9256858415", email: "rogerwjohnson1@gmail.com", disposition: "Unresponsive", legacyDisposition: "No Contact", notes: "The lead is unresponsive", source: "Google", campaign: "23013739190", isTest: false },
  { id: "L029", date: "2026-07-14T22:08:17", name: "Leticia Araujo-Perez", address: "4029 Folsom Street, San Francisco, CA, USA", phone: "5923947767", email: "leticiearaujoperez3@gmail.com", disposition: "Listed with Realtor", legacyDisposition: "Non-Seller | Other", notes: "The lead decided to go with realtor inste...", source: "Google", campaign: "23013739190", isTest: false },
  { id: "L008", date: "2026-07-14T11:33:18", name: "Test Lead", address: "555 W 1275 N, Lehi, UT, USA", phone: "3852528245", email: "test@gmail.com", disposition: null, legacyDisposition: "Test Lead", notes: "", source: "Facebook", campaign: "", isTest: true },
  { id: "L007", date: "2026-07-13T20:37:00", name: "SAN FRANCSCO CA", address: "San Francisco, CA", phone: "4157562546", email: "", disposition: "Unresponsive", legacyDisposition: "No Contact", notes: "Called the lead but he mentioned...", source: "Facebook", campaign: "BOFU - Bateman", isTest: false },
  { id: "L006", date: "2026-07-13T10:15:23", name: "", address: "Sacramento, CA, USA", phone: "9162876881", email: "", disposition: "Unresponsive", legacyDisposition: "No Contact", notes: "The lead answered and said that we had...", source: "Facebook", campaign: "BOFU - Bateman", isTest: false },
  { id: "L005", date: "2026-07-13T10:14:35", name: "", address: "3726ja", phone: "9162876881", email: "", disposition: "Unresponsive", legacyDisposition: "No Contact", notes: "", source: "Facebook", campaign: "BOFU - Bateman", isTest: false },
  { id: "L004", date: "2026-07-11T20:15:30", name: "", address: "424 mark ave", phone: "7736907284", email: "", disposition: "Unresponsive", legacyDisposition: "No Contact", notes: "", source: "Facebook", campaign: "BOFU - Bateman", isTest: false },
  { id: "L028", date: "2026-07-11T15:45:00", name: "J Wegleitner", address: "Vallejo, CA", phone: "7077129584", email: "", disposition: "Spam Lead", legacyDisposition: "Non-Seller | SPAM", notes: "Spoke to this lead/someone from the ho...", source: "Google", campaign: "BOFU - Bateman", isTest: false },
  { id: "L003", date: "2026-07-11T14:40:00", name: "MODESTO CA", address: "Modesto, CA", phone: "2096147838", email: "", disposition: "Spam Lead", legacyDisposition: "Non-Seller | SPAM", notes: "", source: "Facebook", campaign: "BOFU - Bateman", isTest: false },
  { id: "L002", date: "2026-07-11T13:52:47", name: "", address: "Mariarivera @icloud", phone: "2097719288", email: "", disposition: "Unresponsive", legacyDisposition: "No Contact", notes: "", source: "Facebook", campaign: "BOFU - Bateman", isTest: false },
  { id: "L027", date: "2026-07-11T08:37:40", name: "", address: "309 De Anza Drive, Vallejo, CA, USA", phone: "7078233208", email: "", disposition: "Unresponsive", legacyDisposition: "No Contact", notes: "", source: "Google", campaign: "23013739190", isTest: false },
  { id: "L026", date: "2026-07-10T21:59:00", name: "Keung Walter", address: "Oakland/Fruitvale Da, CA", phone: "5104852812", email: "", disposition: "Out of Buy Box", legacyDisposition: "Non-Seller | Other", notes: "The lead is asking if we buy empty lots", source: "Print", campaign: "", isTest: false },
  { id: "L001", date: "2026-07-10T20:39:36", name: "", address: "3770 Lincoln Boulevard, Oroville, CA, USA", phone: "5309220470", email: "", disposition: "Unresponsive", legacyDisposition: "No Contact", notes: "", source: "Facebook", campaign: "BOFU - Bateman", isTest: false },
  { id: "L025", date: "2026-07-08T18:58:29", name: "Baljit Singh", address: "887 Osprey Drive, Lathrop, CA", phone: "9255010086", email: "singhbaljit01@icloud.com", disposition: "We Passed", legacyDisposition: "Unqualified Seller | Other", notes: "We passed on this lead", source: "Google", campaign: "23013739190", isTest: false },
  { id: "L024", date: "2026-07-07T17:13:41", name: "MK Ding", address: "1549 5th Avenue, Oakland, CA, USA", phone: "6508420448", email: "mkding71@gmail.com", disposition: "Appointment Completed", legacyDisposition: "Qualified | Appointment", notes: "Appointment completed - will negotiate r...", source: "Google", campaign: "23013739190", isTest: false },
  { id: "L023", date: "2026-07-06T19:54:57", name: "", address: "1070 Bere Oak Ave", phone: "5503802132", email: "", disposition: "Unresponsive", legacyDisposition: "No Contact", notes: "", source: "Google", campaign: "23013739190", isTest: false },
  { id: "L022", date: "2026-07-06T02:05:23", name: "Tony Bal", address: "12 E St, Empire, CA, USA", phone: "2093805584", email: "devraz_78@yahoo.com", disposition: "We Passed", legacyDisposition: "Unqualified Seller | Other", notes: "We passed on this lead", source: "Google", campaign: "23013739190", isTest: false },
  { id: "L021", date: "2026-07-04T11:31:23", name: "Edward Ceja", address: "615 4th Court, Mendota, CA, USA", phone: "5593887135", email: "anthony4990m@gmail.com", disposition: "Unresponsive", legacyDisposition: "No Contact", notes: "The lead became unresponsive - still tryi...", source: "Google", campaign: "23013739190", isTest: false },
  { id: "L020", date: "2026-07-03T13:48:59", name: "Daniel Gamblin Jordan", address: "645 Russell St, Vallejo, CA, USA", phone: "7075340307", email: "danieljordan23222@gmail.com", disposition: "We Passed", legacyDisposition: "Unqualified Seller | Other", notes: "Daniel Gamblin Jordan - 645 Russell St, ...", source: "Google", campaign: "23013739190", isTest: false },
  { id: "L019", date: "2026-06-30T16:30:22", name: "", address: "2328 Lafayette Drive, Antioch, CA, USA", phone: "9255868512", email: "", disposition: "Unresponsive", legacyDisposition: "No Contact", notes: "", source: "Google", campaign: "23013739190", isTest: false },
  { id: "L018", date: "2026-06-28T19:47:29", name: "Robert Gunn", address: "3375 17th Street, Apt 311, San Francisco, CA, USA", phone: "4157941602", email: "gunncomm@comcast.net", disposition: "Opened Escrow", legacyDisposition: "Qualified | Contract", notes: "Contract already sent - waiting for escro...", source: "Google", campaign: "23013739190", isTest: false },
  { id: "L017", date: "2026-06-27T14:51:25", name: "Rosendo Mercado", address: "5602 Walerga Road, Sacramento, CA, USA", phone: "9168212848", email: "mercadorosa@yahoo.com", disposition: "Invalid Information", legacyDisposition: "Unqualified Seller | Other", notes: "Lead says that someone filled out a form...", source: "Google", campaign: "23013739190", isTest: false },
  { id: "L016", date: "2026-06-24T16:53:57", name: "Marie Lemons", address: "955 W Clubhouse Dr, Prescott, AZ, USA", phone: "9283087823", email: "alize9lemons@gmail.com", disposition: "Out of Buy Box", legacyDisposition: "Unqualified Seller | Poor Location", notes: "", source: "Google", campaign: "23013739190", isTest: false },
  { id: "L015", date: "2026-06-24T04:15:20", name: "", address: "1904 Everest Place, Tracy, CA, USA", phone: "4089871053", email: "", disposition: "Unresponsive", legacyDisposition: "No Contact", notes: "", source: "Google", campaign: "23013739190", isTest: false },
  { id: "L014", date: "2026-06-23T09:21:51", name: "", address: "5053 Veranda Terrace, Davis, CA, USA", phone: "7078850229", email: "", disposition: "Invalid Information", legacyDisposition: "Non-Seller | Other", notes: "Lead mentioned that he was 'just testing...", source: "Google", campaign: "23013739190", isTest: false },
  { id: "L013", date: "2026-06-22T23:23:42", name: "Martha Reece", address: "5475 East Illinois Avenue, Fresno, CA, USA", phone: "5599388160", email: "gregg1035@gmail.com", disposition: "Contract Sent", legacyDisposition: "Qualified | Contract", notes: "The lead already signed the contract but...", source: "Google", campaign: "23013739190", isTest: false },
  { id: "L012", date: "2026-06-22T13:09:55", name: "Keshov Sharma", address: "1000 W 26th St unit 213, Austin, TX, USA", phone: "8318692049", email: "prabbhi55@gmail.com", disposition: "Invalid Information", legacyDisposition: "Non-Seller | Other", notes: "Lead submitted a PPC form but would no...", source: "Google", campaign: "23013739190", isTest: false },
];

// Monthly ad spend (Facebook + Google combined), transcribed from the
// Bateman Collective summary tiles. This is a COST figure, not revenue —
// per the user, Google ads account for the larger share of the cost.
// Only two months were visible in the screenshots provided, and no
// Facebook/Google split was given, only that Google costs more.
const AD_SPEND_BY_MONTH = [
  { month: "2026-06", label: "Jun 2026", spend: 22527 },
  { month: "2026-07", label: "Jul 2026", spend: 16660 },
];
