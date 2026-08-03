// Salesforce Admin Assessment — question bank (auto-generated, do not edit by hand)
// Correct answers are stored as SHA-256 hashes and are not readable from this file.
const QUESTIONS = [
  {
    "q": "A new sales user says she cannot see the Delete button on Accounts. What should you check first?",
    "options": [
      "The sharing rules for Accounts",
      "The role hierarchy",
      "A validation rule on Accounts",
      "Her profile's object permissions for Accounts"
    ]
  },
  {
    "q": "A user can open a record but one field on it is read-only for him, while others can edit it. What is the most likely reason?",
    "options": [
      "Field-Level Security makes that field read-only for his profile",
      "The role hierarchy blocks the field",
      "A validation rule set the field to read-only",
      "A sharing rule limits that field"
    ]
  },
  {
    "q": "An employee has left the company. What is the best practice for their Salesforce user account?",
    "options": [
      "Delete the user permanently",
      "Deactivate the user",
      "Give the login to a new employee",
      "Delete all records the user owns"
    ]
  },
  {
    "q": "A user gets the error \"Insufficient Privileges\" when clicking a record link. What is the most likely cause?",
    "options": [
      "The object's tab is hidden on his profile",
      "His password has expired",
      "He does not have access to that record because of sharing settings",
      "The record is locked by an approval process"
    ]
  },
  {
    "q": "A manager complains he cannot see the records owned by his team members. Which feature normally gives managers access to their team's records?",
    "options": [
      "Queues",
      "Duplicate Rules",
      "Permission Sets",
      "Role Hierarchy"
    ]
  },
  {
    "q": "Organization-Wide Default for Opportunity is set to Private, but the sales team wants all sales reps to see each other's opportunities. What should you create?",
    "options": [
      "A Sharing Rule",
      "A Field-Level Security change",
      "A new Profile",
      "A Permission Set"
    ]
  },
  {
    "q": "Only ONE user in a profile needs an extra permission (export reports). The others should not get it. What is the best solution?",
    "options": [
      "Edit the profile so everyone gets it",
      "Move the user up in the role hierarchy",
      "Create a Permission Set and assign it to that one user",
      "Create a sharing rule for that user"
    ]
  },
  {
    "q": "Two users have the same profile, but one can see more records than the other. What is the most likely reason?",
    "options": [
      "They are at different levels in the Role Hierarchy",
      "Field-Level Security hides the records",
      "Their page layouts are different",
      "They have different Login IP Ranges"
    ]
  },
  {
    "q": "A user working from home cannot log in, but the same login works fine from the office. What should you check?",
    "options": [
      "Login Hours on the user's profile",
      "The user's role assignment",
      "The user's Multi-Factor Authentication app",
      "Login IP Ranges on the user's profile"
    ]
  },
  {
    "q": "A user is locked out after entering a wrong password too many times. What can the admin do?",
    "options": [
      "Delete and re-create the user",
      "Assign a new profile to the user",
      "Unlock the user and/or reset the password from Setup",
      "Freeze the user record"
    ]
  },
  {
    "q": "The company wants every user to enter a code from a mobile app at login for extra safety. Which feature is this?",
    "options": [
      "Password Policies",
      "Multi-Factor Authentication (MFA)",
      "Single Sign-On (SSO)",
      "Login IP Ranges"
    ]
  },
  {
    "q": "A user reports a strange problem you cannot reproduce. What is the best way to see exactly what the user sees?",
    "options": [
      "Log in as that user (with Login Access enabled)",
      "Check the Setup Audit Trail",
      "Review the user's Login History",
      "Reset the user's password"
    ]
  },
  {
    "q": "What does the 'Modify All Data' permission allow, and why should you give it carefully?",
    "options": [
      "It only lets the user edit records they own",
      "It lets the user manage other users' passwords",
      "It only gives read access to all reports",
      "It lets the user view, edit, and delete ALL records in the org"
    ]
  },
  {
    "q": "Where do you set Login Hours so users can only log in during office time?",
    "options": [
      "On the Profile",
      "On the Role",
      "On a Permission Set",
      "On the User record"
    ]
  },
  {
    "q": "Users keep creating the same Account twice with slightly different names. Which feature helps stop this?",
    "options": [
      "Validation Rules",
      "Duplicate Rules",
      "Assignment Rules",
      "Workflow Rules"
    ]
  },
  {
    "q": "Sales reps are saving Opportunities without filling the Close Date properly (dates in the past). How can you stop this?",
    "options": [
      "Remove Close Date from the page layout",
      "Create a Workflow email alert",
      "Create a Validation Rule",
      "Create an Approval Process"
    ]
  },
  {
    "q": "You need to import 30,000 leads from an Excel file using a simple tool inside Setup. Which tool do you use?",
    "options": [
      "Schema Builder",
      "Mass Transfer Records",
      "Data Loader",
      "Data Import Wizard"
    ]
  },
  {
    "q": "You must load 2 million records into Salesforce. Which tool should you use?",
    "options": [
      "Data Loader",
      "Mass Transfer Records",
      "The Data Export service",
      "Data Import Wizard"
    ]
  },
  {
    "q": "A user deleted an important Account by mistake yesterday. What should you do?",
    "options": [
      "Re-import it from the weekly Data Export",
      "Restore it from the Setup Audit Trail",
      "Restore it from the Recycle Bin",
      "Create the Account again manually"
    ]
  },
  {
    "q": "How long do deleted records stay in the Recycle Bin before they are gone?",
    "options": [
      "15 days",
      "7 days",
      "30 days",
      "90 days"
    ]
  },
  {
    "q": "Management asks for a weekly backup file of all Salesforce data. Which built-in feature do you use?",
    "options": [
      "Data Loader",
      "The Recycle Bin",
      "A Report Subscription",
      "The weekly Data Export service"
    ]
  },
  {
    "q": "You find two duplicate Account records for the same company, both with useful data. What is the best way to make them one record?",
    "options": [
      "Delete the older record",
      "Link them with a Lookup field",
      "Use the Merge Accounts feature",
      "Use a Duplicate Rule to combine them"
    ]
  },
  {
    "q": "Your manager asks: \"Who changed this Setup setting last week?\" Where can you check?",
    "options": [
      "A Debug Log",
      "Setup Audit Trail",
      "Field History Tracking",
      "Login History"
    ]
  },
  {
    "q": "Sales manager wants to see every change made to the Amount field on Opportunities. What should you turn on?",
    "options": [
      "Field History Tracking for that field",
      "The Setup Audit Trail",
      "A Validation Rule on Amount",
      "A Roll-Up Summary field"
    ]
  },
  {
    "q": "Field History Tracking can track up to how many fields per object?",
    "options": [
      "5",
      "50",
      "200",
      "20"
    ]
  },
  {
    "q": "The Sales team and the Support team need different picklist values and different page layouts on the same object. What should you set up?",
    "options": [
      "Record Types",
      "Field-Level Security",
      "Two separate Salesforce orgs",
      "Two Page Layouts only"
    ]
  },
  {
    "q": "Users say a record page is confusing — fields are in the wrong order and useless buttons are showing. What do you change?",
    "options": [
      "The Compact Layout",
      "The Page Layout",
      "The user's profile permissions",
      "Field-Level Security"
    ]
  },
  {
    "q": "You created a custom object, but users cannot find it anywhere in the navigation menu. What is missing?",
    "options": [
      "A Sharing Rule",
      "A Record Type",
      "A Tab for the object",
      "A Page Layout"
    ]
  },
  {
    "q": "On a parent record, the boss wants to see the automatic COUNT and TOTAL of its child records (master-detail). Which field type do you create?",
    "options": [
      "Auto Number field",
      "Lookup field",
      "Formula field",
      "Roll-Up Summary field"
    ]
  },
  {
    "q": "In a Master-Detail relationship, what happens to the child records when the parent record is deleted?",
    "options": [
      "They are deleted too",
      "They must be deleted first by the admin",
      "They stay but lose the parent link",
      "Nothing happens"
    ]
  },
  {
    "q": "You want to connect two objects loosely, so the child record can exist even without a parent. Which relationship do you use?",
    "options": [
      "Master-Detail relationship",
      "Indirect Lookup relationship",
      "Lookup relationship",
      "Hierarchical relationship"
    ]
  },
  {
    "q": "How many master-detail relationships can one object have?",
    "options": [
      "2",
      "5",
      "1",
      "10"
    ]
  },
  {
    "q": "You need a field that automatically calculates a value from other fields, and users must not edit it. What do you create?",
    "options": [
      "A Roll-Up Summary field",
      "A Workflow field update",
      "A required Number field",
      "A Formula field"
    ]
  },
  {
    "q": "Users choose a State first, and the City picklist should then show only cities of that state. Which feature is this?",
    "options": [
      "A Validation Rule",
      "A Formula field",
      "Dependent picklists (with a controlling field)",
      "Record Types"
    ]
  },
  {
    "q": "You need a simple Yes/No field on a record. Which field type is best?",
    "options": [
      "Multi-Select Picklist",
      "Checkbox",
      "Text field",
      "Number field"
    ]
  },
  {
    "q": "A field must ALWAYS be filled in, no matter how the record is created (screen, import, or API). What is the best way?",
    "options": [
      "Make it required at the field level (universally required)",
      "Make it required on the page layout",
      "Set the field as unique",
      "Add help text to the field"
    ]
  },
  {
    "q": "You want to see all objects, fields, and relationships in one visual diagram. Which tool do you open?",
    "options": [
      "Object Manager",
      "Report Builder",
      "Data Loader",
      "Schema Builder"
    ]
  },
  {
    "q": "When an Opportunity is marked Closed Won, a thank-you email should go to the customer automatically. Which tool does Salesforce recommend for building this today?",
    "options": [
      "Flow",
      "Process Builder",
      "An Apex trigger",
      "Workflow Rule"
    ]
  },
  {
    "q": "A discount above 20% must be approved by a manager before the record is updated. What should you build?",
    "options": [
      "A Validation Rule",
      "An Approval Process",
      "An Escalation Rule",
      "A Workflow Rule"
    ]
  },
  {
    "q": "New website leads should be shared in one common bucket that the whole sales team can pick from. What do you create?",
    "options": [
      "A Role",
      "A Public Group",
      "A Queue",
      "A Chatter Group"
    ]
  },
  {
    "q": "New leads should automatically go to the right salesperson based on their region. Which feature does this?",
    "options": [
      "Escalation Rules",
      "Duplicate Rules",
      "Auto-Response Rules",
      "Lead Assignment Rules"
    ]
  },
  {
    "q": "Support cases that stay unanswered for more than 4 hours should automatically alert the manager. Which feature does this?",
    "options": [
      "Escalation Rules",
      "A Validation Rule",
      "Auto-Response Rules",
      "Case Assignment Rules"
    ]
  },
  {
    "q": "Your company website has a \"Contact Us\" form, and each submission should become a Lead in Salesforce automatically. Which feature is this?",
    "options": [
      "Web-to-Case",
      "Lead Assignment Rules",
      "Web-to-Lead",
      "Email-to-Case"
    ]
  },
  {
    "q": "Customer emails to support@company.com should automatically become Cases. Which feature is this?",
    "options": [
      "Email-to-Case",
      "Web-to-Lead",
      "Web-to-Case",
      "Case Assignment Rules"
    ]
  },
  {
    "q": "Which of these is NOT an action a workflow rule can do?",
    "options": [
      "Update a field",
      "Create a task",
      "Send an email alert",
      "Delete a record"
    ]
  },
  {
    "q": "Your manager wants sales numbers grouped by Region (rows) AND by Quarter (columns) in one report. Which report format do you use?",
    "options": [
      "Tabular",
      "Joined",
      "Matrix",
      "Summary"
    ]
  },
  {
    "q": "The CEO wants charts from several reports shown together on one page. What do you build?",
    "options": [
      "A List View",
      "A Dashboard",
      "A Joined Report",
      "A Report Subscription"
    ]
  },
  {
    "q": "Two users open the same dashboard but see different numbers. What dashboard setting usually causes this?",
    "options": [
      "The running user (whose data access is used)",
      "The dashboard refresh schedule",
      "The dashboard folder sharing",
      "The report format"
    ]
  },
  {
    "q": "In a report, you want to group Deal amounts into 'Small', 'Medium', and 'Large' without creating a new field. What do you use?",
    "options": [
      "A Formula field on the object",
      "A report filter",
      "A Summary Formula",
      "A Bucket column/field"
    ]
  },
  {
    "q": "Your manager wants the sales report in his email inbox every Monday at 8 AM automatically. What do you set up?",
    "options": [
      "A Report Subscription",
      "A Workflow email alert",
      "A public List View",
      "A Dashboard refresh email"
    ]
  },
  {
    "q": "What is the source of data for every dashboard component?",
    "options": [
      "A List View",
      "A report",
      "An imported Excel file",
      "A custom object"
    ]
  },
  {
    "q": "What is the maximum number of components you can add to one dashboard?",
    "options": [
      "25",
      "10",
      "20",
      "50"
    ]
  },
  {
    "q": "A user says: \"I need to see only MY open cases created this week, every day.\" What is the simplest thing to create for them?",
    "options": [
      "A Sharing Rule",
      "A new custom object",
      "A custom Page Layout",
      "A List View with filters"
    ]
  },
  {
    "q": "You must test a risky new change without touching live data. Where should you build and test it first?",
    "options": [
      "In a Sandbox",
      "In a separate production org",
      "In a Trailhead Playground",
      "Directly in Production after office hours"
    ]
  },
  {
    "q": "Which sandbox is a complete copy of production, including ALL records, useful for final testing?",
    "options": [
      "Partial Copy sandbox",
      "Developer Pro sandbox",
      "Full sandbox",
      "Developer sandbox"
    ]
  },
  {
    "q": "A person filled your website form but is not yet a confirmed customer. Which object should hold them first?",
    "options": [
      "Lead",
      "Account",
      "Contact",
      "Opportunity"
    ]
  },
  {
    "q": "When a Lead is converted, which records can Salesforce create automatically?",
    "options": [
      "Account and Campaign",
      "Opportunity and Quote",
      "Contact and Case",
      "Account, Contact, and Opportunity"
    ]
  },
  {
    "q": "Marketing ran an email blast and wants to track its cost, responses, and results in Salesforce. Which object should they use?",
    "options": [
      "Opportunity",
      "Task",
      "Campaign",
      "Lead"
    ]
  },
  {
    "q": "Your company needs a ready-made app (for example, a document signing tool) inside Salesforce. Where do you find and install trusted apps?",
    "options": [
      "The Setup Home page",
      "AppExchange",
      "The App Launcher",
      "Lightning App Builder"
    ]
  },
  {
    "q": "Teams want to discuss records and share updates with each other inside Salesforce instead of long email chains. Which feature do they use?",
    "options": [
      "Chatter",
      "Notes",
      "Activities and Tasks",
      "Case Comments"
    ]
  }
];
const ANSWER_HASHES = [
  "be615a9abd36eb4a3211cb9ab249f3c441a2c3cd84fb328bcee67f8c6a6d23db",
  "a367c47398eee5caa1a2672d39a9948021ca275bd2b90d6e792ed69fdb3d145c",
  "708eb0d0f0b9b59ad591f241d986785a86655cdbe03fea0cd48ceeaf5463d6ec",
  "f88636195bd18e2d71dd1135f5066efb9880126d7ad83e790174147c35539bd9",
  "7cb5150a3497e3df9826cc8dbf9537bb1e3e64a83d172c75669e52bd08cb8fcf",
  "8d78e6506027d8ff96b99ed477fc3ef449e71128d7ac1682cdc9ec48c26803e6",
  "52e1a1308b041e12f726dd26af4b1a289f481edf36eb6fd6b558af7a5f614526",
  "e0450a73d8e92e1a11cdd15e1ed83580f45952861ae2852403b68da0510146fc",
  "6546b74c8547ad2f914199c75d0c22f316fa0d4976fc85dc3d18e92459298806",
  "8fb0815b00fc6c616d566f53e0f19d330cc9ef2b9b1fe14a26dfcb0056738d4c",
  "e11f69fef31abb1542c6cacac0f0351c93b4aba241eab88bda041694dc28fbde",
  "ed594def6a3e6c268f994a0e6c52c35395b1582a07d49c7461b494da101e97d9",
  "d9b639b7c6d18071b9a1760faef9d44ced9257c8b72bc021811251bb161d5e78",
  "58e5371953cff616e7bda921658c85ca69dca178416365e45bc2cefdc325fe90",
  "8ffab86c70373d256e3c61c0f4318cf4312427564833110ac6f16a81948a7ac5",
  "c6da106ec51011b76b90dedfdb5eb80f4adbe0af82b076f800ca7cf0559c5a74",
  "8ee061625f5f47792a5242e4606d9b9ac7043cbf8ec65b9c6042a365a7882d69",
  "94135351c57df5cf02d9eb9c7477c942d6aeb5f2481f08dd7c7089f14271e5ee",
  "887c57c1a2abb4c95dfe56950b6a2a6c9691094d0584577512e0524b68a8d450",
  "603d760be0471ef350e22e36bf42725d197633ad6ade8bdf8d226d01f26eb5e5",
  "cd472e74db7e14f6e0e403d5a02aaaca9b1d48272f92ae81eed3dc3d49b2306c",
  "d9e8b5128a2dbf73abbed54a261f9e066d672a8cce67957e11bedb36aba3d1c1",
  "ad567fa130b4df3c50243b05dbbb5c26c2004ab4e3e6a02ac8bad68cecdbbd3e",
  "8d85483613d336b9e921ad2429933d9bce43c890fd3ed4ec8e329bfc3579ba16",
  "a963609db1e1ace1087391102e76f4861a98273110b30b112097fe83b875216a",
  "99aab8a9a3ba7e54f28bed9e827b1cf45d5f015b612f5fcc8a2cd61edf119ea4",
  "b46bbd0688114a55efe85e04c248fdd666224eb3d305dbc58d788324d984cbc8",
  "9a2781550fe3e858cba0b28aefb963ed04175b4eb020a8606ab329c137846964",
  "e2d8af5c46a9e50a1ce46d74e02456129ff51555b5709f11cf68a070815635da",
  "cf203eec19243c05654d331dfc472f7db52f15dde6f0bfbe1b068f9521a6d1be",
  "35483019bcecb86d491dcdd9bad1c1fb9a4599b51bad50d79f85c1173ecbd3e6",
  "5f0a5439a7c94d2f1d9d799a9e5340e92faa51c03773b10871b6b7012f3773ce",
  "2c239cef509302377929cdc175e00ca6da6d24f4895c764505b64f5568d23799",
  "e2aab2974b894a1bb52a366c6d6140779509bb25906268a1f96cef15981bc14e",
  "6458bfa9d04817efc933f73e349a1b233ae97dcf12a61264d63d5c6d7c2ac198",
  "ee915a8587c3a2df9b7ad011e87d9e3feff37059d17d8f9846833a0eeb42c874",
  "c7e141b62c174fe051368373b5c02bbaaf1fd2ebfc4bfccf8affeafe785476e5",
  "c736ab549a9a08d897fd4a468527e842cf72863b3db39d28d7bf070a35624d0e",
  "534471cff31a8368df63203976a576e6f04e44d1720d6aeb832e3531c1f3e248",
  "e74d73d62c140e7cd57d7f8ce908aabe081f0e09e4ea590a2356e68e36e3a1b0",
  "272f878a3099e8f13cb5d9173590bf9cf6f102941abf24210dfe97c77eb482f3",
  "622c1cf434e2bc90290b0856c9bed1bd6fcd66e74d24dde7f6a07c316322c249",
  "dad0e3b77f2e182e2269c714f70d7b2b606bcad34ef2261219bc04547053291b",
  "55f79fc09ed1c0772a2b89e5352bc71735ed08d58d12e49953ed2473231d4ddb",
  "606365e7556bb2050436fe37dec01a248048a838eb0e9409c46d6756af1b4868",
  "4e6fa5fd5fb839ed9c542e96ebe93602c96bca7c0b3f68d3f9a6980d4e5cac42",
  "7c7d9e5843a8f0935a962d64609253aae0fb6bb3a1b2dd9f7cd86c5593c463e1",
  "d20987a175a1e3a29cce40cbf0225d124a8d942c85e656bb02b7af8b532d66cc",
  "48c54a0092725d00d574b6f410f346162a876d90750e2eb003e89ddfc17e8ba4",
  "3408395a9024f5c9ac817fdb1f351aed098df1276cde31f33dc6f6c101999913",
  "1b405eea243b7055376fea768a3d8448fb18be0b78b096f1ce1d7ae65411df9f",
  "52ac48aa8e642efe05fa288ac85aed00f32736b180ebb1b27982bb7502eb49da",
  "2f94a54f19a4fb99acfb6a986edfb9f6a85404d5404fd49a44fa9a6ad669b8c3",
  "16384ff8ffaab2bd1f4db23cd5bd2ff2c0cc55d20d2d75cd459a5ef759a88867",
  "f73b22e47ac5e16a027f682e60fee29cffe84eaf228aaecd0c39ce62936d747f",
  "e919a33f7bc683ea4acd2099accba8a018531bee3ab680a347fc14671a0d4463",
  "7c622fdcaa6f16c6b4cf4fdc238e819eb88840656689d5f27cd1c4be050d24e2",
  "e13008fc78c7801ff354f4ae523fe8a8b06dac4f299e5fa89a6399579466a3ef",
  "530d89fec8c3f2c660691ec6328d3fd15605014485b9e303e7fc617ac1c41460",
  "50cba823bffd09222ca84975fd2d633166035f8b873dce40ff216b2d916a7036"
];
const HASH_SALT = "cloudsheer-sfa-2026";
