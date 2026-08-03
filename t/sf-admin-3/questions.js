// Salesforce Admin Assessment — question bank (auto-generated, do not edit by hand)
// Correct answers are stored as SHA-256 hashes and are not readable from this file.
const QUESTIONS = [
  {
    "q": "What must every new Salesforce user account have?",
    "options": [
      "A permission set",
      "A role in the role hierarchy",
      "A federation ID",
      "A unique username in email format"
    ]
  },
  {
    "q": "A Salesforce username must be unique across...",
    "options": [
      "ALL Salesforce organizations, not just yours",
      "All orgs owned by your company",
      "Production orgs, but not sandboxes",
      "Your own Salesforce org only"
    ]
  },
  {
    "q": "A user moves from Sales to Support. What do you update so their access matches the new job?",
    "options": [
      "Their username and alias",
      "Their profile and role",
      "Their login IP ranges",
      "Their language and locale settings"
    ]
  },
  {
    "q": "At 6 PM a user is suddenly logged out with a \"login hours\" message. Where is this restriction controlled?",
    "options": [
      "Login IP ranges on their profile",
      "Session timeout in Session Settings",
      "Login hours on their profile",
      "The org's password policies"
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
      "Ask an admin to unlock their account",
      "Ask an admin to reactivate their user",
      "Request a password reset"
    ]
  },
  {
    "q": "A profile should not see an object AT ALL — no tab, no records, nothing. What do you remove?",
    "options": [
      "The object's tab from the app only",
      "The object's page layout assignment",
      "The object's Read permission on the profile",
      "The sharing rules for the object"
    ]
  },
  {
    "q": "All accounts where Region = \"North\" must be visible to the whole North team. Which sharing tool?",
    "options": [
      "A criteria-based sharing rule",
      "An owner-based sharing rule",
      "Manual sharing on each record",
      "The role hierarchy alone"
    ]
  },
  {
    "q": "When can a record owner use the manual \"Share\" button on a record?",
    "options": [
      "Only when the Org-Wide Default is Public Read/Write",
      "Only when a sharing rule already exists",
      "Never — only admins can share records",
      "When the Org-Wide Default is Private or Public Read Only"
    ]
  },
  {
    "q": "Org-Wide Default \"Public Read Only\" on Accounts means...",
    "options": [
      "Only the owner can view their accounts",
      "Guest users on a public site can view accounts",
      "Everyone can view accounts, but only the owner (and those above) can edit",
      "Everyone can view and edit all accounts"
    ]
  },
  {
    "q": "What is a Permission Set GROUP used for?",
    "options": [
      "Sharing records with a group of users",
      "Bundling several permission sets together for one job role",
      "Assigning multiple profiles to one user",
      "Grouping users into a public group"
    ]
  },
  {
    "q": "Which is a common way users confirm their identity for MFA in Salesforce?",
    "options": [
      "An authenticator app on their phone",
      "A security question",
      "Typing their password twice",
      "A link sent to their email"
    ]
  },
  {
    "q": "What is an External ID field used for?",
    "options": [
      "Encrypting sensitive field values",
      "Setting field-level security",
      "Generating auto numbers for new records",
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
      "Merge the duplicates automatically",
      "Block the save, or allow it while showing an alert",
      "Lock both records for admin review",
      "Delete the older record automatically"
    ]
  },
  {
    "q": "What does a MATCHING rule define?",
    "options": [
      "Which fields are required at save",
      "What happens after a duplicate is found",
      "How Salesforce decides that two records are duplicates",
      "How records are assigned to owners"
    ]
  },
  {
    "q": "An employee left and their 800 accounts must move to a new owner in one action. Which tool?",
    "options": [
      "The Data Export Service",
      "A sharing rule",
      "The Data Import Wizard",
      "Mass Transfer Records"
    ]
  },
  {
    "q": "Another user deleted a record and it is still sitting in the Recycle Bin. Who can restore records deleted by OTHER users?",
    "options": [
      "An admin with Modify All Data",
      "Only Salesforce customer support",
      "Any user with Read access to the object",
      "Only the user who deleted it — no one else"
    ]
  },
  {
    "q": "How often can a Developer sandbox be refreshed?",
    "options": [
      "Once every 5 days",
      "Once per calendar month",
      "Once per day",
      "Every 29 days only"
    ]
  },
  {
    "q": "You built and tested a new app in a sandbox. Which standard admin tool moves it to production?",
    "options": [
      "A Change Set",
      "The Data Import Wizard",
      "A sandbox refresh",
      "The Lightning App Builder"
    ]
  },
  {
    "q": "Users need to write paragraph-long notes in a field. Which field type?",
    "options": [
      "Text (255 characters)",
      "Formula (Text)",
      "Picklist (Multi-Select)",
      "Text Area (Long)"
    ]
  },
  {
    "q": "Which field type hides its value behind a mask, useful for sensitive numbers?",
    "options": [
      "Text Area (Long)",
      "Number",
      "Text (Encrypted)",
      "Auto Number"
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
      "A validation rule on the parent",
      "A dependent picklist",
      "A restricted picklist"
    ]
  },
  {
    "q": "A record's LOOKUP parent gets deleted. What normally happens to the child record?",
    "options": [
      "It is deleted too",
      "It becomes read only",
      "Its owner changes to the system admin",
      "It stays — the lookup field is simply cleared"
    ]
  },
  {
    "q": "Which tool lets you create objects and fields by drag-and-drop while seeing relationships as a diagram?",
    "options": [
      "Schema Builder",
      "Object Manager",
      "Flow Builder",
      "Lightning App Builder"
    ]
  },
  {
    "q": "What appears as a small \"i\" icon next to a field to guide users while entering data?",
    "options": [
      "The field description",
      "Help text",
      "The field's API name",
      "A validation rule"
    ]
  },
  {
    "q": "Your company wants the word \"Accounts\" replaced with \"Clients\" everywhere in Salesforce. Which feature?",
    "options": [
      "The Translation Workbench",
      "Creating a new custom object",
      "Rename Tabs and Labels",
      "Editing every page layout"
    ]
  },
  {
    "q": "What does a COMPACT layout control?",
    "options": [
      "The columns shown in a list view",
      "The fields available to reports",
      "The fields on the record detail page",
      "The key fields shown in the highlights panel at the top of a record"
    ]
  },
  {
    "q": "Where do you arrange the components users see on a Lightning record page?",
    "options": [
      "Lightning App Builder",
      "Object Manager",
      "Schema Builder",
      "The page layout editor"
    ]
  },
  {
    "q": "A flow must run automatically the moment a record is saved. Which flow type?",
    "options": [
      "Screen Flow",
      "Autolaunched Flow with no trigger",
      "Record-Triggered Flow",
      "Schedule-Triggered Flow"
    ]
  },
  {
    "q": "If a new lead stays untouched for 3 days, a follow-up task must be created automatically. Which flow feature does the waiting?",
    "options": [
      "A scheduled path",
      "An assignment element",
      "A decision element",
      "A subflow"
    ]
  },
  {
    "q": "Managers want an automatic email whenever any deal above 10 lakh is WON. Which combination works?",
    "options": [
      "A validation rule with an email message",
      "A Chatter email digest",
      "A weekly report subscription",
      "A record-triggered flow that sends an email alert"
    ]
  },
  {
    "q": "What does an email ALERT need in order to work?",
    "options": [
      "A report subscription",
      "A validation rule",
      "An email template and recipients",
      "An approval process"
    ]
  },
  {
    "q": "What do merge fields inside an email template do?",
    "options": [
      "Attach the template to a letterhead",
      "Automatically insert record data, like the customer's name",
      "Combine two templates into one",
      "Merge duplicate records"
    ]
  },
  {
    "q": "While a record is inside an approval process, what usually happens to it?",
    "options": [
      "It is locked from editing",
      "It is hidden from all users",
      "Its owner changes to the approver",
      "It is moved to a queue"
    ]
  },
  {
    "q": "Who can recall a record that was submitted for approval?",
    "options": [
      "Only the assigned approver",
      "Only the record owner's manager",
      "Nobody — it cannot be recalled",
      "The person who submitted it, or an admin"
    ]
  },
  {
    "q": "A big deal closes and a message must automatically appear in a Chatter group. Which tool?",
    "options": [
      "A Flow with a \"Post to Chatter\" action",
      "A validation rule",
      "A report subscription",
      "An email alert to the group"
    ]
  },
  {
    "q": "To stop bad data at the exact moment of saving, the simplest tool is...",
    "options": [
      "An approval process",
      "A validation rule",
      "Field history tracking",
      "A scheduled flow"
    ]
  },
  {
    "q": "Sales wants different Opportunity STAGES for \"New Business\" vs \"Renewals\". What controls which stages each type shows?",
    "options": [
      "A validation rule on the Stage field",
      "Two separate Opportunity objects",
      "Sales Processes combined with record types",
      "Different page layouts only"
    ]
  },
  {
    "q": "Where is the master list of Opportunity stage values defined?",
    "options": [
      "The Opportunity record type",
      "The forecast settings",
      "The sales process",
      "The Stage picklist field values"
    ]
  },
  {
    "q": "Which standard Lead field typically moves through values like Open → Working → Qualified?",
    "options": [
      "Lead Status",
      "Lead Industry",
      "Lead Rating",
      "Lead Source"
    ]
  },
  {
    "q": "Your website's contact form should create Cases automatically. Which feature?",
    "options": [
      "Web-to-Lead",
      "Case assignment rules",
      "Web-to-Case",
      "Email-to-Case"
    ]
  },
  {
    "q": "What is the modern Lightning feature for support articles, replacing old Solutions?",
    "options": [
      "Salesforce Knowledge",
      "Salesforce Files",
      "Chatter Questions",
      "Case comments"
    ]
  },
  {
    "q": "To measure whether a marketing campaign made money, you compare its cost with...",
    "options": [
      "The number of emails sent only",
      "The number of leads created in the org",
      "The number of campaign members added",
      "The revenue of opportunities linked to the campaign"
    ]
  },
  {
    "q": "\"Sent\" and \"Responded\" on a campaign are examples of...",
    "options": [
      "Campaign types",
      "Opportunity stages",
      "Campaign member statuses",
      "Lead statuses"
    ]
  },
  {
    "q": "From which record do you usually generate a Quote?",
    "options": [
      "A Case",
      "An Opportunity",
      "An Account",
      "A Price Book"
    ]
  },
  {
    "q": "Which feature groups users for collaboration with posts, polls and file sharing?",
    "options": [
      "Chatter groups",
      "Queues",
      "Public groups",
      "Roles"
    ]
  },
  {
    "q": "Customers should log in to a website, see their own cases, and read help articles. Which Salesforce feature?",
    "options": [
      "The internal Salesforce login",
      "The Salesforce mobile app",
      "Web-to-Case",
      "An Experience Cloud site (customer portal)"
    ]
  },
  {
    "q": "The org is close to its data storage limit. What is a sensible FIRST step?",
    "options": [
      "Check Storage Usage to find the biggest objects, then archive or delete old data",
      "Empty the Recycle Bin only",
      "Delete unused reports and dashboards",
      "Deactivate old users"
    ]
  },
  {
    "q": "What does a REPORT TYPE decide?",
    "options": [
      "Who can run the report",
      "Which objects and fields are available to a report",
      "When the report refreshes",
      "How the report rows are grouped"
    ]
  },
  {
    "q": "When do you need a CUSTOM report type?",
    "options": [
      "Whenever a report needs a filter",
      "Every time you make any report",
      "When you need special object combinations, like \"Accounts with or without Contacts\"",
      "Only when a report feeds a dashboard"
    ]
  },
  {
    "q": "A report must compare blocks of Cases AND Opportunities side by side per account. Which report format?",
    "options": [
      "Summary report",
      "Tabular report",
      "Matrix report",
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
      "A row-level formula",
      "A bucket column",
      "A cross filter"
    ]
  },
  {
    "q": "Which list view display lets users drag Opportunities between stage columns like sticky notes?",
    "options": [
      "Table view",
      "Printable view",
      "Split view",
      "Kanban view"
    ]
  },
  {
    "q": "The \"+\" Global Actions button in the header lets users...",
    "options": [
      "Open the Setup menu",
      "Edit list view filters",
      "Create records like tasks and contacts from anywhere in Salesforce",
      "Switch between Lightning apps"
    ]
  },
  {
    "q": "Where does an admin customize the navigation menu of the Salesforce MOBILE app?",
    "options": [
      "The org's My Domain settings",
      "Salesforce Mobile App setup in Setup",
      "The App Launcher",
      "Each user's personal settings"
    ]
  },
  {
    "q": "Which free built-in tool gives your org a security score with improvement suggestions?",
    "options": [
      "Security Health Check",
      "Setup Audit Trail",
      "Login History",
      "Event Monitoring"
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
