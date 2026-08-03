// Salesforce Admin Assessment — question bank (auto-generated, do not edit by hand)
// Correct answers are stored as SHA-256 hashes and are not readable from this file.
const QUESTIONS = [
  {
    "q": "An ex-employee rejoins the company after a year. What is the best practice for their Salesforce access?",
    "options": [
      "Create a brand new user and delete the old history",
      "Unfreeze the old user without reactivating it",
      "Create a new user with the System Administrator profile",
      "Reactivate their old deactivated user so history stays connected"
    ]
  },
  {
    "q": "A consultant needs access for exactly 3 months. What should you plan from day one?",
    "options": [
      "Deactivate their user when the project ends",
      "Give them the System Administrator profile",
      "Set their password to never expire",
      "Delete their user record when the project ends"
    ]
  },
  {
    "q": "A user calls: \"Maximum login attempts exceeded\". What do you do?",
    "options": [
      "Reset their security token",
      "Unlock the user from Setup",
      "Change the org's password policies",
      "Deactivate and reactivate the user"
    ]
  },
  {
    "q": "What is the key difference between FREEZING and DEACTIVATING a user?",
    "options": [
      "Freezing permanently deletes the user record",
      "Freezing frees the license; deactivating only blocks login",
      "Freezing blocks login immediately but keeps the license; deactivating frees the license",
      "Deactivating removes the user's name from all records"
    ]
  },
  {
    "q": "What does the role hierarchy mainly control?",
    "options": [
      "Which apps and tabs users can open",
      "The user's login hours and IP ranges",
      "Which fields users can see on a record",
      "Record access — people higher up can see records of people below them"
    ]
  },
  {
    "q": "When designing security, which should you set FIRST?",
    "options": [
      "Org-Wide Defaults (most restrictive), then open up with sharing tools",
      "Manual sharing on each record first",
      "Set every object to Public Read/Write first",
      "Sharing rules first, OWD later"
    ]
  },
  {
    "q": "One user needs to build reports but colleagues with the same profile must not. What did you most likely assign?",
    "options": [
      "The System Administrator profile",
      "A dashboard subscription",
      "A permission set with report permissions",
      "Viewer access on a report folder"
    ]
  },
  {
    "q": "\"View All\" on the Cases object vs \"View All Data\" — what is the difference?",
    "options": [
      "View All covers one object; View All Data covers every object in the org",
      "View All applies only to reports and dashboards",
      "View All Data covers one object; View All covers the whole org",
      "View All Data is granted record by record"
    ]
  },
  {
    "q": "A guest (not logged in) visitor on your public site gets access based on...",
    "options": [
      "The Standard User profile",
      "The System Administrator profile",
      "The site owner's own profile",
      "A special limited guest user profile"
    ]
  },
  {
    "q": "Before an admin can log in as another user to troubleshoot, what is typically needed?",
    "options": [
      "A password reset performed on the user first",
      "The user must be deactivated first",
      "The \"log in as any user\" setting enabled, or the user grants login access",
      "The user's personal password"
    ]
  },
  {
    "q": "Login IP ranges set on a PROFILE do what?",
    "options": [
      "Apply only during the user's login hours",
      "Completely block logins from outside the allowed ranges for those users",
      "Ask only for a verification code outside the ranges",
      "Log the attempt but still allow the login"
    ]
  },
  {
    "q": "What does DELEGATED administration allow?",
    "options": [
      "Giving a trusted non-admin limited admin rights, like managing users in one team",
      "Assigning the System Administrator profile to more users",
      "Letting managers approve records in an approval process",
      "Giving all users Modify All Data"
    ]
  },
  {
    "q": "After a CSV import, all dates appear shifted by one day. What is the likely cause?",
    "options": [
      "A validation rule reformatted the dates",
      "A duplicate rule changed the values",
      "Field history tracking shifted the dates",
      "A time zone or date format mismatch in the file"
    ]
  },
  {
    "q": "After every Data Loader run, which two files tell you exactly what happened?",
    "options": [
      "The success file and the error file",
      "The Setup Audit Trail and Login History",
      "The field history and the Recycle Bin",
      "The debug log and the event log"
    ]
  },
  {
    "q": "You must delete 2 million old records. Which tool is built for this size?",
    "options": [
      "The Data Import Wizard",
      "Data Loader",
      "Deleting from a list view",
      "The Mass Delete Records tool in Setup"
    ]
  },
  {
    "q": "What does \"Hard Delete\" in Data Loader mean?",
    "options": [
      "Records are archived and can be restored later",
      "Records go to the Recycle Bin for 15 days",
      "Records are permanently deleted and skip the Recycle Bin",
      "Records are hidden from list views only"
    ]
  },
  {
    "q": "Your ERP's account number should find and update matching Salesforce accounts during import. The Salesforce field must be marked as...",
    "options": [
      "A required field",
      "An encrypted field",
      "A unique field",
      "An External ID"
    ]
  },
  {
    "q": "Why should big data operations be tested in a sandbox first?",
    "options": [
      "Mistakes in a sandbox cannot damage real production data",
      "Sandboxes have unlimited data storage",
      "Data Loader cannot connect to production",
      "Sandboxes bypass validation rules and triggers"
    ]
  },
  {
    "q": "What does a PARTIAL COPY sandbox contain?",
    "options": [
      "The full production data and setup",
      "Only records, without any setup",
      "All setup plus a sample of production data",
      "Only setup, with no records at all"
    ]
  },
  {
    "q": "Which sandbox type can be refreshed only every 29 days?",
    "options": [
      "Full sandbox",
      "Developer Pro sandbox",
      "Developer sandbox",
      "Partial Copy sandbox"
    ]
  },
  {
    "q": "A user deleted an important report by mistake. Where can it be restored from?",
    "options": [
      "The Setup Audit Trail",
      "Field history tracking",
      "The weekly data export",
      "The Recycle Bin"
    ]
  },
  {
    "q": "You need a quick list of all accounts missing a phone number for cleanup. What is the fastest way?",
    "options": [
      "A duplicate rule on Accounts",
      "Field history tracking on the Phone field",
      "A report or list view filtered on \"Phone equals blank\"",
      "A validation rule on the Phone field"
    ]
  },
  {
    "q": "You need to store a website address users can click. Which field type?",
    "options": [
      "Phone",
      "URL",
      "Text Area",
      "Email"
    ]
  },
  {
    "q": "A discount field must store values like 12.5%. Which field type?",
    "options": [
      "Percent",
      "Currency",
      "Auto Number",
      "Date"
    ]
  },
  {
    "q": "Users must be able to select SEVERAL values from one list. Which field type?",
    "options": [
      "Single picklist",
      "Checkbox",
      "Lookup field",
      "Multi-Select Picklist"
    ]
  },
  {
    "q": "Changing an existing custom field's type (for example text to picklist) carries what risk?",
    "options": [
      "Possible data loss — it must be done carefully",
      "The field's API name changes automatically",
      "All page layouts reset to default",
      "None — Salesforce converts all data automatically"
    ]
  },
  {
    "q": "What is a field's API name used for?",
    "options": [
      "The label users see on page layouts",
      "Referring to the field in formulas, flows and integrations",
      "Setting the field's help text",
      "Controlling which users can see the field"
    ]
  },
  {
    "q": "Which formula approach joins two text values, like first and last name?",
    "options": [
      "Using the TEXT function",
      "Using the SUM function",
      "Using the & (concatenate) operator",
      "Using the VLOOKUP function"
    ]
  },
  {
    "q": "In a validation rule, what does ISBLANK(field) check?",
    "options": [
      "Whether the field was just changed",
      "Whether the field is visible to the user",
      "Whether the field's value is zero",
      "Whether the field is empty"
    ]
  },
  {
    "q": "A formula field must show the date 30 days after the Close Date. What is the formula?",
    "options": [
      "CloseDate + 30",
      "CloseDate - 30",
      "ADDMONTHS(CloseDate, 30)",
      "TODAY() + 30"
    ]
  },
  {
    "q": "Opportunities above 10 lakh should automatically show \"Hot\", others \"Normal\", in a read-only field. What do you build?",
    "options": [
      "A validation rule on the amount",
      "A manual picklist reps update",
      "A formula field using IF",
      "A roll-up summary field"
    ]
  },
  {
    "q": "What happens right after you delete a custom field?",
    "options": [
      "It sits in deleted fields for 15 days before being erased permanently",
      "It moves to the Recycle Bin for 30 days",
      "It is permanently erased immediately",
      "It stays hidden but keeps working in formulas"
    ]
  },
  {
    "q": "A flow must update the PARENT Account when a Case closes. Which flow element finds that account record?",
    "options": [
      "Screen",
      "Decision",
      "Pause",
      "Get Records"
    ]
  },
  {
    "q": "In a record-triggered flow, a BEFORE-SAVE (fast field update) flow is best for...",
    "options": [
      "Creating related child records",
      "Updating other related records",
      "Updating fields on the same record that triggered it — quickly",
      "Sending email alerts to the record owner"
    ]
  },
  {
    "q": "A flow should run ONLY when the Stage changes to Closed Won, not on every edit. What do you configure?",
    "options": [
      "An assignment rule on the opportunity",
      "Entry conditions set to run only when the record is updated to meet them",
      "A validation rule on the Stage field",
      "A scheduled path that checks the stage daily"
    ]
  },
  {
    "q": "What should you ALWAYS do with a new flow before activating it in production?",
    "options": [
      "Test and debug it, ideally in a sandbox",
      "Activate it right away and watch live records",
      "Delete all older flow versions first",
      "Set it to run only for admin users"
    ]
  },
  {
    "q": "Having many separate automations firing on the same object can cause...",
    "options": [
      "Faster saves, because the work is shared",
      "No effect — the run order never matters",
      "Extra data storage being used",
      "Conflicts and slow saves — automation should be planned and organized"
    ]
  },
  {
    "q": "An email alert from a flow never arrives. Which admin-side setting is a common cause?",
    "options": [
      "Email Deliverability set to restricted in the org",
      "Field history tracking is turned off",
      "The recipient's profile has no API access",
      "The org-wide sharing default is set to Private"
    ]
  },
  {
    "q": "A lead created MANUALLY did not get auto-assigned, but web leads do. What is the likely reason?",
    "options": [
      "Assignment rules only ever work for web-to-lead",
      "The \"Assign using active assignment rule\" checkbox was not ticked when saving",
      "Assignment rules run only after lead conversion",
      "The Lead Source field was left blank"
    ]
  },
  {
    "q": "Which of these can a QUEUE be an owner of?",
    "options": [
      "Reports and Dashboards",
      "Accounts and Contacts",
      "Leads and Cases",
      "Users and Roles"
    ]
  },
  {
    "q": "A time-dependent action is waiting to fire, but the record stops matching the rule before the time comes. What happens?",
    "options": [
      "It fires immediately instead",
      "It stays queued until the record matches again",
      "It still fires at the scheduled time",
      "The pending action is cancelled automatically"
    ]
  },
  {
    "q": "A rep says a converted lead has \"disappeared\". Where did its information actually go?",
    "options": [
      "Into the newly created Account, Contact and Opportunity",
      "Back into the lead queue as unread",
      "Into a new case and solution",
      "Into the Recycle Bin"
    ]
  },
  {
    "q": "One person works with SEVERAL companies you sell to. Which feature relates one contact to multiple accounts?",
    "options": [
      "Account hierarchies",
      "Duplicate rules",
      "Account Contact Relationships",
      "Contact roles on opportunities"
    ]
  },
  {
    "q": "What are Person Accounts used for?",
    "options": [
      "Selling to individual people rather than companies",
      "Storing each account's employees",
      "Linking one contact to many accounts",
      "Managing internal Salesforce users"
    ]
  },
  {
    "q": "A customer replies to an email about a CLOSED case and a new case opens automatically. Which settings control this behavior?",
    "options": [
      "Web-to-Case settings",
      "Case assignment rules",
      "Case escalation rules",
      "Email-to-Case settings"
    ]
  },
  {
    "q": "What are CASE TEAMS for?",
    "options": [
      "Sharing a dashboard with the support team",
      "Merging duplicate cases into one",
      "Letting several users work one case together with defined roles",
      "Automatically assigning cases to queues"
    ]
  },
  {
    "q": "Agents want one workspace showing the customer's cases, history and details side by side with tabs. Which feature?",
    "options": [
      "The Salesforce mobile app",
      "The Service Console",
      "A dashboard of open cases",
      "A case list view with filters"
    ]
  },
  {
    "q": "Before reps can add Opportunity Products to deals, what must the admin set up first?",
    "options": [
      "Products and a Price Book",
      "Quotes and orders",
      "A sales process with record types",
      "Opportunity teams"
    ]
  },
  {
    "q": "In forecasting, what does the \"Commit\" category roughly mean?",
    "options": [
      "Deals already closed and won",
      "Long-shot deals that might still close",
      "Every open deal in the pipeline",
      "Deals the rep is confident will close this period"
    ]
  },
  {
    "q": "Support agents keep typing the same reply sentences again and again. Which feature gives them ready-made snippets?",
    "options": [
      "Quick Text",
      "Case comments",
      "Field history",
      "Email letterheads"
    ]
  },
  {
    "q": "A report should show each rep's WIN RATE (won vs total). What do you add to the report?",
    "options": [
      "A bucket column",
      "A summary formula",
      "A chart component",
      "A row-level formula"
    ]
  },
  {
    "q": "One dashboard should let viewers switch between regions themselves. Which feature?",
    "options": [
      "A separate dashboard for each region",
      "A dynamic dashboard",
      "A dashboard filter",
      "A scheduled dashboard refresh"
    ]
  },
  {
    "q": "A manager wants a report's results emailed automatically every Monday morning. Which feature?",
    "options": [
      "Exporting the report manually every Monday",
      "A public report folder",
      "A dashboard subscription",
      "A report subscription"
    ]
  },
  {
    "q": "Which report folder access level lets users VIEW reports but never change them?",
    "options": [
      "Viewer",
      "Owner",
      "Editor",
      "Manager"
    ]
  },
  {
    "q": "Users want to edit several records quickly, directly inside a list view. Which feature?",
    "options": [
      "Exporting to Excel and importing back",
      "A quick action on each record page",
      "Inline editing in the list view",
      "The Data Import Wizard"
    ]
  },
  {
    "q": "What does the activity timeline on a record show?",
    "options": [
      "Past and upcoming tasks, events, calls and emails for that record",
      "The record's approval history",
      "Field changes tracked on the record",
      "The login history of the record owner"
    ]
  },
  {
    "q": "How can a rep get automatically reminded about an overdue task?",
    "options": [
      "A weekly data export",
      "A lookup filter on Tasks",
      "A dashboard gauge component",
      "Task reminders and notifications"
    ]
  },
  {
    "q": "Reps live in their email all day. How can they log emails and create records straight from Outlook or Gmail?",
    "options": [
      "Web-to-Lead forms",
      "Copying each email into Chatter manually",
      "The Salesforce integration for Outlook/Gmail",
      "Email-to-Case"
    ]
  },
  {
    "q": "Where does an admin check the org's licenses, limits and edition details?",
    "options": [
      "Login History",
      "The Company Information page in Setup",
      "The Setup Audit Trail",
      "The Object Manager"
    ]
  },
  {
    "q": "A user wants to find a customer's name across records, files and posts at once. What do they use?",
    "options": [
      "The Global Search bar",
      "A list view search box",
      "The Recently Viewed list",
      "A report on each object"
    ]
  }
];
const ANSWER_HASHES = [
  "2c7e8a9c2abb5027ce7f4add669a53fdbb13f86fc3b5a0c196baee92869412a2",
  "8cd00dc4f0fc0d371a3c962e7d6c129942c3cd2e06c81bc466e05e81775b65ff",
  "c1d4346921cbee28c4ccd82cb516a6afa2ae4ef63ec44acc5f8349ee53bfd68d",
  "beb23db3bb34c89cd4c6a510f75aee4298da42389470d4c3fb787694c89a45c3",
  "e4f10ea283345efa857e1584ec00e155e11e66529920e999900f0cb574cfca88",
  "b578c82b631a6c2c37d5479d68b896ff69f0d06e413b4ea402963ac72005d8c4",
  "160924e045fa4aafa733d8fd8ab007fdebe689143593e6199222a5efa4495612",
  "1d97421860c64e8e38de166b2645fce146501b49088589897b07910770682a63",
  "683d25fa28d397f8625bc9b20ea3d1cc52ce3f8df619b5a90c626f31d2d263df",
  "4289172b131c88191f4534245ee6077b8b22997e6b61b6dceb1f581091a18d5d",
  "d196d44de78e472c9ae387494b0b82b80a98861708e279757b4c67d8aa3c783d",
  "ccbc9a8529abbc55e1914f5c978eb4b974d53cddedd4db5bcaf644ced2bf6cbb",
  "3d74be5a2f1bf1e1e826042fe1eba6241167ab78b37de4ecd9d9c53ce14fb6e0",
  "4305642c528883195ee45501138539715a63f9502083140f531b14be1dc17c0d",
  "5ac135bd72d3164c791bcdb6abac28a68b480edd5ec4c3e21dbcc097e36ad01a",
  "575244046b0571463974ee27334bc02abdfd4c6e7ed3e1a6c6e64696ba742f36",
  "83af03b692ae90203053c44ac8d1da307b7de71e5b5421b869ecd2911c35d1c3",
  "71a0cc5c7a3e941869494fade86488ecd87a4031e1888fe456b33eb76d270e55",
  "dc7f09c8cf688693f2eb447210fb7b773601da6f793098c52f7d42768f7081bc",
  "87901b69870e67edfe2a2b83a281cb66b5b38b6ada7ce7f2da6dffbaed21dc39",
  "749eae6182b0f1dea693d57e0e6358ac08832242cc1c2c5fcb1d9ffd7c96cc66",
  "7ec3c28bf4d3511ecf17ddf0e6a6c778aaa77923416693c63ac45c89ca53d7d4",
  "922541cc29a05bd017db062f8b1a92d63263a66752909b3e6adc6f3ba64a0a22",
  "bd431f0b17be9a4f288a1618ff17203fb1d7a0697a35133eea475770de38fba0",
  "40a85bbf667ee412f5ab8ce7a9c5a6c5dde0447068e400bc99476d39c1bd0e51",
  "b01507a2f3bfa3a0db4120c944b8b05f24ab692a9920cd90d8f74c582de0b32f",
  "089d7deb4b401447056e43d39c7603002e490a39fbc76f5588cca2a5edc5161f",
  "5d23b8e0ef021f950cb7d91fd6408ff41b3daba4aee6754935db6efe7d3c3c2e",
  "99378066412ae4c40e8474b94d8ad4a901fd1da27e9d56934769fc2d4dfc4eed",
  "25a31628490442d6908d0b36da77b16bdf9702fd76ac09a9718d92366a9500d3",
  "42f5c00ce24faa5cde43a233ca9131bf62dae4731f59045d8c0aab2e690bd402",
  "3b16d6539c465df880dc3bfdbc4a4ccd9d325e78bc4f6a565e8704cef8149827",
  "0aaef9059761c4a35e04e802aad8131947cc14d271d74b623d30d22565f77679",
  "e3c60a3d4f411488c25743cfbd09868b16a82049767cfd7a59b9fd7888954fd7",
  "092638dc9a329356f59cadb448a4dcae4d006577593310aa562e25f570ac585b",
  "e29dfebb7300892990e478b9e0207eea3d7daa9ed0a230f0a1bfe8e96aa1d70e",
  "bdfc91733509ed592c4901184b49f51faa36aee0a2689f1a26f6f046412178fc",
  "a1d0717311568139c8a420d295702e959ea7818f0711511d9efa59a2f8ae855c",
  "5298a3da381e42fe84cd8885b539ecea34ae663277e02f488db8ab2e8e3981b7",
  "94795399d7095c6b5064a4cc0b40a492e6d76884624b30d5b09cb64a836d9663",
  "c20373e458c19cd5608e7fef8059ab69cfec77ffad88435bd962fdef3c3a1557",
  "b9754a886dc565c2d2cb1fde32eadb442ba0971dd190f93a847fe248a4c4836b",
  "b618dd4513972209e8b9b44f56ef24fc8db575a3e2a5d0adcbae5a0b55964e80",
  "4488d7b1018d12eab0ff28814f5d7362e1289bb50297a7a215fcda7cb82d5987",
  "27c11b7dbc7edb47a6b26add7139dabf8da577a1a55e92a06711841ca294b7dd",
  "4cb6b581a123e02d103d19c523d31b728a3ed273e0d2620543342dfcf2fd0226",
  "97849c273fad8b028a14e5291c66073500b9f36cad49ba875bcb07c4cf07aa9d",
  "1a278a6c5127ea689d9a1bd9e8ba2144ae4f13a2176040708252e4ff0e913a57",
  "1e4e119a97bb6b74098bab1bdc1d987dc11f0922ff25200a06ba2b86e586ec6d",
  "d9ee66533770eb82529ea36abfc0dc06adc9ab0f5abea32e15fa3c570b622f99",
  "664f7d14b92fe39fdf8d77fe0ad0ff119e302a8e15f9c9152ec337f666d7f3bd",
  "5672d7cf337c946a8b35c41f06e602f0383320dac11e39020388360a4167024e",
  "e31fa1a565604f81c34b712316a644bda198474ba95b96712d5ec6a0758ea0b5",
  "b6631f9e4f15e342ac6ae087db42ca24125c8342c93af643c7a423d16e51bc2a",
  "bf92dca8ac11b13243214d2446e759e5da48a164a792f483a62f2e0ec7badb14",
  "51aabea80ca73defda188e92fcc81cb758cf0640898c319800e4916530adc21c",
  "d61a08c0c397a8b6162e42668dd2904eff7cca4e7805588f176c9bfaff113a98",
  "baf240a29ff7af164f036bfe6bc91cdcfe89dc9300fc62907bbb7e52f1d64406",
  "c2952becb6d6ade3b91afd235fa5853b3ffbb29eba21a5d84c4d410226a4329a",
  "20cec60821676571d1fac40a9216ac9b1020da052ce25c20ebd1f89194547973"
];
const HASH_SALT = "cloudsheer-sfa4-2026";
