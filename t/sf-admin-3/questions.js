// Salesforce Admin Assessment — question bank (auto-generated, do not edit by hand)
// Correct answers are stored as SHA-256 hashes and are not readable from this file.
const QUESTIONS = [
  {
    "q": "What must every new Salesforce user account have?",
    "options": [
      "A company car",
      "An AppExchange app",
      "A dashboard",
      "A unique username in email format"
    ]
  },
  {
    "q": "A Salesforce username must be unique across...",
    "options": [
      "ALL Salesforce organizations, not just yours",
      "Your team only",
      "One browser",
      "Your city"
    ]
  },
  {
    "q": "A user moves from Sales to Support. What do you update so their access matches the new job?",
    "options": [
      "Their email signature",
      "Their profile and role",
      "Their profile photo",
      "Their desk location"
    ]
  },
  {
    "q": "At 6 PM a user is suddenly logged out with a \"login hours\" message. Where is this restriction controlled?",
    "options": [
      "The dashboard schedule",
      "Their laptop battery",
      "Login hours on their profile",
      "The Recycle Bin"
    ]
  },
  {
    "q": "Which permission does a user need before they can use tools like Data Loader?",
    "options": [
      "View Setup",
      "Edit Tasks",
      "Manage Dashboards",
      "API Enabled"
    ]
  },
  {
    "q": "A user stepped away for lunch and their session expired. What must they do?",
    "options": [
      "Simply log in again",
      "Reinstall the browser",
      "Create a new account",
      "Call Salesforce support"
    ]
  },
  {
    "q": "A profile should not see an object AT ALL — no tab, no records, nothing. What do you remove?",
    "options": [
      "The object's records only",
      "The org logo",
      "The object's Read permission on the profile",
      "The user's license"
    ]
  },
  {
    "q": "All accounts where Region = \"North\" must be visible to the whole North team. Which sharing tool?",
    "options": [
      "A criteria-based sharing rule",
      "A new org",
      "Manual sharing on each record",
      "A report"
    ]
  },
  {
    "q": "When can a record owner use the manual \"Share\" button on a record?",
    "options": [
      "Never",
      "Only for dashboards",
      "Only on Sundays",
      "When the Org-Wide Default is Private or Public Read Only"
    ]
  },
  {
    "q": "Org-Wide Default \"Public Read Only\" on Accounts means...",
    "options": [
      "Everyone can edit everything",
      "Accounts are visible on the public internet",
      "Everyone can view accounts, but only the owner (and those above) can edit",
      "Nobody can see anything"
    ]
  },
  {
    "q": "What is a Permission Set GROUP used for?",
    "options": [
      "Storing files",
      "Bundling several permission sets together for one job role",
      "Grouping dashboards",
      "Combining two orgs"
    ]
  },
  {
    "q": "Which is a common way users confirm their identity for MFA in Salesforce?",
    "options": [
      "An authenticator app on their phone",
      "A handwritten letter",
      "A phone call to the CEO",
      "A fax"
    ]
  },
  {
    "q": "What is an External ID field used for?",
    "options": [
      "Making fields invisible",
      "Faster internet",
      "Coloring reports",
      "Matching records with an outside system during imports and upserts"
    ]
  },
  {
    "q": "Which of these objects can the Data Import Wizard NOT import?",
    "options": [
      "Opportunities",
      "Contacts",
      "Leads",
      "Accounts"
    ]
  },
  {
    "q": "A duplicate rule can be set to either...",
    "options": [
      "Delete both records",
      "Block the save, or allow it while showing an alert",
      "Email the CEO",
      "Merge automatically without asking"
    ]
  },
  {
    "q": "What does a MATCHING rule define?",
    "options": [
      "Report colors",
      "Which users match which profiles",
      "How Salesforce decides that two records are duplicates",
      "Login hours"
    ]
  },
  {
    "q": "An employee left and their 800 accounts must move to a new owner in one action. Which tool?",
    "options": [
      "The Recycle Bin",
      "A dashboard",
      "Editing each account by hand",
      "Mass Transfer Records"
    ]
  },
  {
    "q": "Another user deleted a record and it is still sitting in the Recycle Bin. Who can restore records deleted by OTHER users?",
    "options": [
      "An admin with Modify All Data",
      "Any brand-new user",
      "Only the customer",
      "Only the user who deleted it — no one else"
    ]
  },
  {
    "q": "How often can a Developer sandbox be refreshed?",
    "options": [
      "Once per year",
      "Never",
      "Once per day",
      "Every 29 days only"
    ]
  },
  {
    "q": "You built and tested a new app in a sandbox. Which standard admin tool moves it to production?",
    "options": [
      "A Change Set",
      "Email attachment",
      "Copy-paste",
      "USB drive"
    ]
  },
  {
    "q": "Users need to write paragraph-long notes in a field. Which field type?",
    "options": [
      "Checkbox",
      "Phone",
      "Currency",
      "Text Area (Long)"
    ]
  },
  {
    "q": "Which field type hides its value behind a mask, useful for sensitive numbers?",
    "options": [
      "Percent",
      "Auto Number",
      "Text (Encrypted)",
      "URL"
    ]
  },
  {
    "q": "In dependent picklists, the controlling field can be a picklist or a...",
    "options": [
      "Formula field",
      "Checkbox",
      "Currency field",
      "Date field"
    ]
  },
  {
    "q": "You want a lookup field to only allow ACTIVE records to be selected. Which feature?",
    "options": [
      "A lookup filter",
      "A bigger lookup window",
      "A validation rule on the parent",
      "A report"
    ]
  },
  {
    "q": "A record's LOOKUP parent gets deleted. What normally happens to the child record?",
    "options": [
      "It is deleted too",
      "It becomes an Account",
      "It moves to another org",
      "It stays — the lookup field is simply cleared"
    ]
  },
  {
    "q": "Which tool lets you create objects and fields by drag-and-drop while seeing relationships as a diagram?",
    "options": [
      "Schema Builder",
      "Login History",
      "The Recycle Bin",
      "Data Loader"
    ]
  },
  {
    "q": "What appears as a small \"i\" icon next to a field to guide users while entering data?",
    "options": [
      "A validation rule",
      "Help text",
      "A permission set",
      "The API name"
    ]
  },
  {
    "q": "Your company wants the word \"Accounts\" replaced with \"Clients\" everywhere in Salesforce. Which feature?",
    "options": [
      "Field history",
      "A new object",
      "Rename Tabs and Labels",
      "A sandbox"
    ]
  },
  {
    "q": "What does a COMPACT layout control?",
    "options": [
      "The org's storage",
      "Login hours",
      "The full page layout",
      "The key fields shown in the highlights panel at the top of a record"
    ]
  },
  {
    "q": "Where do you arrange the components users see on a Lightning record page?",
    "options": [
      "Lightning App Builder",
      "Password policies",
      "Data Import Wizard",
      "The Recycle Bin"
    ]
  },
  {
    "q": "A flow must run automatically the moment a record is saved. Which flow type?",
    "options": [
      "Screen Flow",
      "A report",
      "Record-Triggered Flow",
      "A paused flow"
    ]
  },
  {
    "q": "If a new lead stays untouched for 3 days, a follow-up task must be created automatically. Which flow feature does the waiting?",
    "options": [
      "A scheduled path",
      "A queue",
      "A dashboard",
      "Help text"
    ]
  },
  {
    "q": "Managers want an automatic email whenever any deal above 10 lakh is WON. Which combination works?",
    "options": [
      "A weekly manual check",
      "The import wizard",
      "A new profile",
      "A record-triggered flow that sends an email alert"
    ]
  },
  {
    "q": "What does an email ALERT need in order to work?",
    "options": [
      "A dashboard",
      "The Recycle Bin",
      "An email template and recipients",
      "A printer"
    ]
  },
  {
    "q": "What do merge fields inside an email template do?",
    "options": [
      "Change the org language",
      "Automatically insert record data, like the customer's name",
      "Merge two templates",
      "Delete the email"
    ]
  },
  {
    "q": "While a record is inside an approval process, what usually happens to it?",
    "options": [
      "It is locked from editing",
      "It is deleted",
      "It becomes public",
      "It moves to another org"
    ]
  },
  {
    "q": "Who can recall a record that was submitted for approval?",
    "options": [
      "Only the customer",
      "Nobody",
      "Any read-only user",
      "The person who submitted it, or an admin"
    ]
  },
  {
    "q": "A big deal closes and a message must automatically appear in a Chatter group. Which tool?",
    "options": [
      "A Flow with a \"Post to Chatter\" action",
      "A validation rule",
      "The Recycle Bin",
      "Copy-paste by the rep"
    ]
  },
  {
    "q": "To stop bad data at the exact moment of saving, the simplest tool is...",
    "options": [
      "A dashboard",
      "A validation rule",
      "An email",
      "A weekly report"
    ]
  },
  {
    "q": "Sales wants different Opportunity STAGES for \"New Business\" vs \"Renewals\". What controls which stages each type shows?",
    "options": [
      "Report filters",
      "Two separate orgs",
      "Sales Processes combined with record types",
      "The Recycle Bin"
    ]
  },
  {
    "q": "Where is the master list of Opportunity stage values defined?",
    "options": [
      "The user profile",
      "Login History",
      "The dashboard",
      "The Stage picklist field values"
    ]
  },
  {
    "q": "Which standard Lead field typically moves through values like Open → Working → Qualified?",
    "options": [
      "Lead Status",
      "Lead Logo",
      "Lead City",
      "Lead Phone"
    ]
  },
  {
    "q": "Your website's contact form should create Cases automatically. Which feature?",
    "options": [
      "Web-to-Lead",
      "List views",
      "Web-to-Case",
      "Email templates"
    ]
  },
  {
    "q": "What is the modern Lightning feature for support articles, replacing old Solutions?",
    "options": [
      "Salesforce Knowledge",
      "Tasks",
      "Chatter",
      "Price Books"
    ]
  },
  {
    "q": "To measure whether a marketing campaign made money, you compare its cost with...",
    "options": [
      "The number of emails sent only",
      "The number of users",
      "The logo quality",
      "The revenue of opportunities linked to the campaign"
    ]
  },
  {
    "q": "\"Sent\" and \"Responded\" on a campaign are examples of...",
    "options": [
      "Report formats",
      "Login stages",
      "Campaign member statuses",
      "User licenses"
    ]
  },
  {
    "q": "From which record do you usually generate a Quote?",
    "options": [
      "A Report",
      "An Opportunity",
      "A Case",
      "A Dashboard"
    ]
  },
  {
    "q": "Which feature groups users for collaboration with posts, polls and file sharing?",
    "options": [
      "Chatter groups",
      "Queues",
      "Roles",
      "Record types"
    ]
  },
  {
    "q": "Customers should log in to a website, see their own cases, and read help articles. Which Salesforce feature?",
    "options": [
      "The internal Salesforce login",
      "Data Loader",
      "The Setup menu",
      "An Experience Cloud site (customer portal)"
    ]
  },
  {
    "q": "The org is close to its data storage limit. What is a sensible FIRST step?",
    "options": [
      "Check Storage Usage to find the biggest objects, then archive or delete old data",
      "Delete all users",
      "Turn off Salesforce",
      "Buy a new laptop"
    ]
  },
  {
    "q": "What does a REPORT TYPE decide?",
    "options": [
      "The report's colors",
      "Which objects and fields are available to a report",
      "The org's time zone",
      "Who deleted the report"
    ]
  },
  {
    "q": "When do you need a CUSTOM report type?",
    "options": [
      "Only for dashboards",
      "Every time you make any report",
      "When you need special object combinations, like \"Accounts with or without Contacts\"",
      "Never"
    ]
  },
  {
    "q": "A report must compare blocks of Cases AND Opportunities side by side per account. Which report format?",
    "options": [
      "A list view",
      "A screen flow",
      "Tabular report",
      "Joined report"
    ]
  },
  {
    "q": "Which dashboard component shows one big single number, like total revenue?",
    "options": [
      "Metric",
      "Funnel",
      "Table",
      "Donut chart"
    ]
  },
  {
    "q": "Which dashboard component looks like a speedometer showing progress toward a target?",
    "options": [
      "Pie chart",
      "Table",
      "Gauge",
      "Line chart"
    ]
  },
  {
    "q": "Numbers in a report should show red when below target and green when above. Which feature?",
    "options": [
      "Conditional formatting",
      "Field history",
      "A new font",
      "Login flows"
    ]
  },
  {
    "q": "Which list view display lets users drag Opportunities between stage columns like sticky notes?",
    "options": [
      "Printable view",
      "Setup tree",
      "Recycle Bin",
      "Kanban view"
    ]
  },
  {
    "q": "The \"+\" Global Actions button in the header lets users...",
    "options": [
      "Change other users' passwords",
      "Close Salesforce",
      "Create records like tasks and contacts from anywhere in Salesforce",
      "Delete the org"
    ]
  },
  {
    "q": "Where does an admin customize the navigation menu of the Salesforce MOBILE app?",
    "options": [
      "A validation rule",
      "Salesforce Mobile App setup in Setup",
      "The user's phone settings",
      "The Recycle Bin"
    ]
  },
  {
    "q": "Which free built-in tool gives your org a security score with improvement suggestions?",
    "options": [
      "Security Health Check",
      "A pie chart",
      "The AppExchange home page",
      "Login hours"
    ]
  }
];
const ANSWER_HASHES = [
  "de2f23651f62177f6167eb230d9a27b5bff5e65e2a5d2fb58023b8d285b85d9f",
  "2dc5323e2a51398f5a144ef92a3d0db0845616bc24c4f8853cd157cbf267d514",
  "ae5d54ab27336cfe4ea9a8056c9792d47c72b12bb23946e303e4f71cc42d4c61",
  "32db39c6d29ec50090378f3a2737983e7609b526e64b2fa018eaea6091a46413",
  "aead51200a3bba60d8b6c49d2b5314f396cf49bfabf01743736ac4af984388ac",
  "9a66c1a79f0e6480e1394248add9ca8757cd1b27fd1cf32e0131fd3dc8debacb",
  "fb4988086cf8d98fb0e0ed0471d7a75ffaf4e17ea8fdb3455048791b0656bdbc",
  "aef6af9c285023fa2818dd12cb14ea00bb4a20d0bfb43a351572fd390699e7ad",
  "c5be2dad66c21617aaa26a9d0e288d777e409225787fb728a6f907910a424f18",
  "04f5e2637b28024436ae1dbaa23181e2e185939af3561433a9238f68d876a859",
  "f129a3ff5482e9de9b729215139d6cad12888d81ea0ba2ec44b648c3502d5eab",
  "f2ecf398138956dd29d7b35cc50a8b4cf51676195d534021a5f5e7eebfc67049",
  "cd86beb97ad7743f0ea740751d9797bfa2eac8a13e5447515a3d129b7c156dea",
  "0445be4da13d717ff990e14a8cb0a2e8ee9688b99b1ffc671c62cda90fcb7266",
  "6a3b9b8f59fe0680830ca64bc17eeadeed1ea5f7dbc0894316b88c8db6ed5925",
  "5d20f23284bbd37e1f3cff36b8031d5eaad902b0c972fd5ee4a0edc170ff072c",
  "3c23648a3e857bea14f7d2c25d8e5b4be38328c20e7b3bc2c999c0f763ff2d49",
  "6cd913607a5708456900dd36fd4cca3316d732b1e9055f48aeebe68460a77717",
  "73fdd532db9cdd6b0bf153b38acb9af04cf7201bca7595cbc1ec2ed9d36add01",
  "3427428a54d58d5664664ed9f0f11e270f8e4e479abc439094cbb730e1509440",
  "cab39e7de1b4f2d4fba54f54617397293532f21238728cd866846e03d992ad16",
  "97adcee7a635f8c64af1509216ec16be5edfd52f713830d47feee41fc2895e12",
  "66ae21a1ffe819b5ef49fc1f98101a1ce3ca972985a76da68d1b202d95c0ce1c",
  "5ab9ad635ad51d16a5620330c287b8485f2bb02ef5ab4ab09975b466f45f50cf",
  "6be1cf7617ad484f46eebc41434dbc40d7d2848ccabfed302a3dc6755047dc0e",
  "d2b7eb3ed370d8724d8c429e4bf0a25c30f9c912feadf0321be78faf565e655f",
  "e39104344145a74a551ca160643691a45501c27b624319a903d3670a55cfe803",
  "41c90f0d777e805d7c9497bd4713af91b9cb70e52cfb8a12509b6be71f1e83b4",
  "11f1ac33e6ec01bcc99ce345f2adf05dee462e4c790844b933b84148f73f42c1",
  "e42dba9b57340efa178e7f1eff271d1f6a1d848511a7737b1008b219a46a6a8b",
  "5d8b4d7cc5ab53e646d73c493aa0af235356b8e5c21015ebb842b36952912d26",
  "8ed910aab564848a3572085a2e34060f088dc830f1eb4f82dd4fdd9ecac1f954",
  "fa3f45142dbf821daa1c9a7704b1d65e8b5c7c6084ef1ad94725f9f299fc3871",
  "a26c77af659e5f3ae336cf5f1f99538feb31d8c236fffa64f0dfe2bba721b7d4",
  "e40cc3f43a1f60f39c07b1ec73c45b3e321fb31b332ff9ffa6a560b2c42aa42d",
  "8bc76649bdcfc7d19043d193b8adc55ee775bb582b866200a9abc0b3225b6de3",
  "403bb88207bef9ad7eabbe2774ff4f3e939b27d57c03129887d6205d24964bca",
  "c6e4726620327ad560c8a9531a74f3825f6d19e4d68668e4815ac30d4aaf3b34",
  "d8b005ab929303f79c6ca145685267569dd51e1334034790bb5337383fc38edf",
  "f405f51644a5c1fbc743351f8e00ebad73282b18c891a16a2a0ea537c8ee3c96",
  "6a2f75933e1cbcc2a01cb9b8c1f07ae87599ac4b5b886a93c8d640e34075ea38",
  "772b84139cf50eec13c19cb62ecc4658bc9c9a42603330d182ac9bf8d982ecd1",
  "c36692349c6361cf786dd04ae83b1e035bbef8c0420103065e051bc89248949d",
  "691e10730de84de071ba0bb9acfcf8617d6d99d23d85b052078cc0927e89d45d",
  "bf2fa689d2630274daa9cc86ec8dc7daf5ea571190c9af333b161d0efa1bb12c",
  "91809c6edf6d4b31f71f8723a38a2608b28befd0e49f1532fad111ce23ab1fe8",
  "36bcbe1dc3dcb11319a00a5e5c71e18d4c7ec6db0468add9f76570997ad452cd",
  "2fd5bead4548d2104b131dd7122ddfc01da5a075652dae88176974ed9e66debd",
  "36df1d9b15b21e34c6621670eb1f132cab605dba33878894c1b8349fedc66c4e",
  "2ad8d5e0bbaaca337f94037126dff23762788a4b6fcef840e01b78654af66f55",
  "abe3cb634849eacd604fc0b8c61c3dc42dc7ab3ed58c3dcefdf8646e6ee2d3a3",
  "52fe390c7653eb90f4d7002d6ef5cf7f56616f728006635121e194377c637b49",
  "ce512a678d309892d46ccca4da71d12274438d2caa1254b3be4a5f0110bbecfa",
  "316891cc69623c24e1ec0b01e057a1017ae2957cb2d24c8351ae65f6ba8f3ff1",
  "3d139c49005498c090144cfa5f95de8f3464c468920bd29e997297f5d4227249",
  "fe283c7b2873da13500cd5819fbe21a6b9ddbb751344344093bcac90f3f19ff6",
  "ace2b57f10c593cfbee41ada27608a5b8990047c21615b366a0ae2643578a608",
  "13502bca1f5f892ce7046bbc2e658efcca86b20e8ab8588be03e29d548d01dda",
  "4dbc5c9d14f7bb2a4ddc2738fce20985ec525d0fd60d111596c95acd61da9204",
  "2deb3cd689d55234f8dfb5935955880cf6bd09909adabde81d862283c8e06d20"
];
const HASH_SALT = "cloudsheer-sfa3-2026";
