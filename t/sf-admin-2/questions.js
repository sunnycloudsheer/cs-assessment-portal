// Salesforce Admin Assessment — question bank (auto-generated, do not edit by hand)
// Correct answers are stored as SHA-256 hashes and are not readable from this file.
const QUESTIONS = [
  {
    "q": "A user is leaving the company today but is in the middle of a work handover. What should you do FIRST so they cannot log in but everything else stays untouched?",
    "options": [
      "Delete the user",
      "Reset the user's password",
      "Remove the user's profile",
      "Freeze the user"
    ]
  },
  {
    "q": "A new employee joins the sales team and needs exactly the same access as the other sales reps. What is the correct approach?",
    "options": [
      "Give them the same profile as the other sales reps",
      "Let them share a login with a colleague",
      "Create a new profile from scratch for them",
      "Give them the System Administrator profile"
    ]
  },
  {
    "q": "A user gets the error \"You do not have permission to edit this field\" on one field only. What should you check?",
    "options": [
      "A sharing rule on the object",
      "Field-Level Security for that field",
      "The org-wide default for the object",
      "The user's role in the hierarchy"
    ]
  },
  {
    "q": "An auditor needs to SEE all records in the org but must never change anything. Which permission fits best?",
    "options": [
      "System Administrator profile",
      "Modify All Data",
      "View All Data",
      "Delete permission on all objects"
    ]
  },
  {
    "q": "Two part-time employees ask to share one Salesforce login to save money. What do you tell them?",
    "options": [
      "Yes, if an admin approves it in Setup",
      "Yes, if they use two-factor login",
      "Yes, if they log in at different times",
      "Not allowed — every person must have their own user account"
    ]
  },
  {
    "q": "Org-Wide Default for Accounts is Private. Which setting makes records visible to managers ABOVE the owner in the role hierarchy?",
    "options": [
      "Grant Access Using Hierarchies",
      "Manual sharing",
      "Public Groups",
      "Field-Level Security"
    ]
  },
  {
    "q": "Company policy: users must be logged out automatically after 2 hours of no activity. Where do you set this?",
    "options": [
      "Password Policies",
      "Login IP Ranges",
      "Session Settings (session timeout)",
      "Login Hours on the profile"
    ]
  },
  {
    "q": "A traveling user suddenly gets asked for a verification code when logging in from a hotel. Why?",
    "options": [
      "Salesforce detected a login from a new device or location",
      "Their profile was changed by an admin",
      "Their password expired",
      "Their session timed out"
    ]
  },
  {
    "q": "Only ONE support user should be able to delete Cases; others with the same profile should not. Best approach?",
    "options": [
      "Change the profile for everyone",
      "Add a sharing rule for Cases",
      "Create a new role for that user",
      "A permission set with Delete on Cases, assigned to that one user"
    ]
  },
  {
    "q": "What is the safest way to check what a new profile can really see and do?",
    "options": [
      "Read the profile's description",
      "Check how many users have the profile",
      "Log in as a test user with that profile in a sandbox",
      "Assign it to a real user in production"
    ]
  },
  {
    "q": "Users must change their password every 90 days. Which setting controls this?",
    "options": [
      "Two-factor authentication settings",
      "Password expiration in the password policies",
      "Session timeout settings",
      "Login Hours"
    ]
  },
  {
    "q": "You want to see when and from which IP address each user logged in. Where do you look?",
    "options": [
      "Login History",
      "Setup Audit Trail",
      "Field History Tracking",
      "Session Settings"
    ]
  },
  {
    "q": "What can a permission set do that makes it different from a profile?",
    "options": [
      "It replaces the profile completely",
      "It can remove permissions granted by the profile",
      "It controls record sharing between users",
      "It can only ADD permissions on top of the profile, never remove them"
    ]
  },
  {
    "q": "Support agents say they cannot see the Cases tab at all. What should you check?",
    "options": [
      "Tab visibility settings on their profile",
      "Case assignment rules",
      "The Cases page layout",
      "The org-wide default for Cases"
    ]
  },
  {
    "q": "Before importing 10,000 contacts from a file, what should a careful admin do first?",
    "options": [
      "Import first and clean the data later",
      "Clean and check the data in the file",
      "Skip the field mapping step",
      "Empty the Recycle Bin first"
    ]
  },
  {
    "q": "A bad import created 5,000 wrong leads. What is the quickest way to remove them all?",
    "options": [
      "Change their lead status to Closed",
      "Delete them one by one",
      "Mass Delete Records in Setup",
      "Transfer them to another user"
    ]
  },
  {
    "q": "You need to change phone numbers on 3,000 existing accounts using Data Loader. Which operation do you use?",
    "options": [
      "Delete",
      "Export",
      "Insert",
      "Update"
    ]
  },
  {
    "q": "Which Data Loader operation inserts new records AND updates existing ones in a single run?",
    "options": [
      "Upsert",
      "Hard Delete",
      "Update",
      "Insert"
    ]
  },
  {
    "q": "Which value uniquely identifies every single record in Salesforce?",
    "options": [
      "The record name",
      "The creation date",
      "The Record ID",
      "The owner's email"
    ]
  },
  {
    "q": "Before making a big, risky data change, what should an admin always do?",
    "options": [
      "Export a backup of the data first",
      "Deactivate all users first",
      "Empty the Recycle Bin to free space",
      "Turn off field history tracking"
    ]
  },
  {
    "q": "A user accidentally changed a field value yesterday and nobody remembers the old value. Where might you still find it?",
    "options": [
      "In the Recycle Bin",
      "In the record's activity timeline",
      "In the Setup Audit Trail",
      "In Field History tracking on that record, if it was enabled"
    ]
  },
  {
    "q": "Your file has company names and person names in each row. What can the Data Import Wizard create from it in one run?",
    "options": [
      "Leads and Opportunities",
      "Cases and Contracts",
      "Accounts and Contacts together",
      "Only Accounts, not Contacts"
    ]
  },
  {
    "q": "Where do you check how much data and file storage your org is using?",
    "options": [
      "The Data Import Wizard",
      "Storage Usage in Setup",
      "Login History",
      "The Setup Audit Trail"
    ]
  },
  {
    "q": "Users type phone numbers in many different formats. How can you force one clean format?",
    "options": [
      "A validation rule that checks the format",
      "A formula field",
      "Making the field required",
      "Field history tracking"
    ]
  },
  {
    "q": "Two departments need DIFFERENT required fields on the same object. Which combination do you use?",
    "options": [
      "Two separate Salesforce orgs",
      "Two permission sets",
      "Two sharing rules",
      "Record types with different page layouts"
    ]
  },
  {
    "q": "You created a new custom field but users say they cannot see it. Which TWO things should you check?",
    "options": [
      "Field-Level Security and the page layout",
      "Login hours and IP ranges",
      "Validation rules and workflow rules",
      "Sharing rules and the role hierarchy"
    ]
  },
  {
    "q": "You need a field that automatically shows First Name and Last Name joined together. Which field type?",
    "options": [
      "Roll-up summary field",
      "Formula field",
      "Text field with a default value",
      "Auto Number field"
    ]
  },
  {
    "q": "Which field type is best for storing a product price?",
    "options": [
      "Text Area",
      "Percent",
      "Currency",
      "Auto Number"
    ]
  },
  {
    "q": "A picklist value is outdated but still appears on old records. What should you do with it?",
    "options": [
      "Delete the picklist field",
      "Hide the field with Field-Level Security",
      "Delete the value from the picklist",
      "Deactivate the value instead of deleting it"
    ]
  },
  {
    "q": "In which relationship does the child record ALWAYS need a parent and inherit the parent's sharing?",
    "options": [
      "Master-Detail",
      "External lookup",
      "Hierarchical",
      "Lookup"
    ]
  },
  {
    "q": "The Amount field must always be a whole number with no decimals. Where do you control this?",
    "options": [
      "The page layout",
      "The field's default value",
      "The field's decimal places setting",
      "Field-Level Security"
    ]
  },
  {
    "q": "You want the SAME picklist values reused on several different objects. What do you create?",
    "options": [
      "A Global Picklist Value Set",
      "A multi-select picklist",
      "A dependent picklist",
      "A formula field"
    ]
  },
  {
    "q": "A field is needed only for a system integration and should be invisible to all users. How do you do this?",
    "options": [
      "Delete the field",
      "Make the field read-only",
      "Remove it from the page layout",
      "Hide it from all profiles with Field-Level Security"
    ]
  },
  {
    "q": "Which field type automatically gives every record a sequential number like CASE-0001?",
    "options": [
      "Roll-up summary",
      "Text with a default value",
      "Auto Number",
      "Formula"
    ]
  },
  {
    "q": "A welcome email must go out automatically every time a new Contact is created. Which tool do you use today?",
    "options": [
      "A validation rule",
      "A record-triggered Flow",
      "A Screen Flow",
      "An Auto-Response Rule"
    ]
  },
  {
    "q": "Every Monday at 8 AM, a task must be created for every open Case older than 7 days. Which tool?",
    "options": [
      "A scheduled Flow",
      "A record-triggered Flow",
      "A Screen Flow",
      "A validation rule"
    ]
  },
  {
    "q": "You want to guide users step-by-step through entering data with questions on screens. Which flow type?",
    "options": [
      "Record-triggered Flow",
      "Scheduled Flow",
      "Auto-launched Flow with no screens",
      "Screen Flow"
    ]
  },
  {
    "q": "New cases must go automatically to different queues depending on the product. Which feature?",
    "options": [
      "Case Assignment Rules",
      "Escalation Rules",
      "Web-to-Case",
      "Auto-Response Rules"
    ]
  },
  {
    "q": "Customers who email support should instantly receive a \"we received your case\" reply. Which feature?",
    "options": [
      "Case Assignment Rules",
      "Auto-Response Rules",
      "Email-to-Case",
      "Escalation Rules"
    ]
  },
  {
    "q": "A flow failed last night and you received an error email. What is the FIRST thing to check?",
    "options": [
      "Login History",
      "The Setup Audit Trail",
      "The error details in that email showing which flow element failed",
      "The list of paused flow interviews"
    ]
  },
  {
    "q": "Discounts over 30% need manager approval AND then CEO approval. What do you build?",
    "options": [
      "An escalation rule",
      "A queue with two members",
      "Two validation rules",
      "An approval process with two steps"
    ]
  },
  {
    "q": "Users must not move an Opportunity stage backwards (e.g. from Negotiation back to Prospecting). Which tool prevents this?",
    "options": [
      "A validation rule",
      "A page layout change",
      "Field-Level Security",
      "An approval process"
    ]
  },
  {
    "q": "A lead is fully qualified. What is the natural next step in Salesforce?",
    "options": [
      "Delete the lead",
      "Change the lead owner",
      "Convert the lead",
      "Clone the lead"
    ]
  },
  {
    "q": "The sales team wants to see expected revenue for deals closing this quarter. Which two Opportunity fields make this possible?",
    "options": [
      "Amount and Close Date",
      "Created Date and Owner",
      "Stage and Probability",
      "Lead Source and Type"
    ]
  },
  {
    "q": "Premium customers must get a first response within 1 hour by contract. Which feature tracks this promise?",
    "options": [
      "Case Escalation Rules",
      "Omni-Channel routing",
      "Case Assignment Rules",
      "Entitlements with milestones"
    ]
  },
  {
    "q": "Support agents want ready-made answer articles they can attach to cases. Which feature?",
    "options": [
      "Chatter groups",
      "Case comments",
      "Salesforce Knowledge",
      "Email templates"
    ]
  },
  {
    "q": "Customers want to chat live with a support agent from your website. Which feature?",
    "options": [
      "Salesforce Knowledge",
      "Chat (web chat with agents)",
      "Email-to-Case",
      "Web-to-Case"
    ]
  },
  {
    "q": "You want to show users a guided path of stages with tips at each stage on Opportunities. Which feature?",
    "options": [
      "Path",
      "The Kanban view",
      "Forecasting",
      "The Stage History related list"
    ]
  },
  {
    "q": "You need to track which products a customer has ALREADY bought and currently owns. Which object?",
    "options": [
      "Product",
      "Lead",
      "Campaign",
      "Asset"
    ]
  },
  {
    "q": "An engineer, a manager and a rep all work the same deal, each with a defined role. Which feature supports this?",
    "options": [
      "Opportunity Teams",
      "Queues",
      "Public Groups",
      "Account Teams"
    ]
  },
  {
    "q": "A user's report shows only their own records but they need to see everyone's. What should they change?",
    "options": [
      "The report's chart type",
      "The \"Show Me\" filter to All records",
      "The dashboard running user",
      "The report folder"
    ]
  },
  {
    "q": "A report must automatically show only records created in the current month, every month. What do you use?",
    "options": [
      "A bucket column",
      "A cross filter",
      "A relative date filter like THIS MONTH",
      "A report subscription"
    ]
  },
  {
    "q": "A dashboard must be visible to managers only. How do you control this?",
    "options": [
      "Change the running user",
      "Add a dashboard filter",
      "Make it a dynamic dashboard",
      "Save it in a folder shared only with managers"
    ]
  },
  {
    "q": "You need a report of all Accounts that have NO Contacts at all. Which report feature finds them?",
    "options": [
      "A cross filter (Accounts without Contacts)",
      "A summary formula",
      "A bucket column",
      "A joined report"
    ]
  },
  {
    "q": "The team wants dashboard data refreshed automatically every morning. What do you set up?",
    "options": [
      "A reporting snapshot",
      "A scheduled Flow",
      "A scheduled dashboard refresh",
      "A dynamic dashboard"
    ]
  },
  {
    "q": "A manager wants the report results in Excel. What do you use?",
    "options": [
      "The report Export option",
      "A dashboard component",
      "A reporting snapshot",
      "A shared report link"
    ]
  },
  {
    "q": "Which chart type best shows what share each product contributes to total sales?",
    "options": [
      "Line chart",
      "Gauge",
      "Funnel chart",
      "Donut (pie) chart"
    ]
  },
  {
    "q": "A dashboard table should show only the TOP 10 accounts by revenue. What do you set on the source report?",
    "options": [
      "A cross filter",
      "Group the report by owner",
      "Sort by revenue and set a row limit",
      "A dashboard filter"
    ]
  },
  {
    "q": "Management wants to see how the TOTAL sales pipeline changed month by month over the year. Which feature stores those past values?",
    "options": [
      "A scheduled dashboard refresh",
      "Reporting Snapshots",
      "Field History Tracking",
      "Opportunity Stage History"
    ]
  },
  {
    "q": "In a dynamic dashboard, whose data does each viewer see?",
    "options": [
      "Their own — the dashboard runs as the person viewing it",
      "The dashboard creator's data",
      "A fixed running user's data",
      "The data of the last person who refreshed it"
    ]
  }
];
const ANSWER_HASHES = [
  "71240d1894e10b94af1a5a7ce08bfad86b0284b4115ebaeb0b62bc9c8b635697",
  "4a2867ad39c6fb19eacac3515a80ebebcf573d55cabce2668086ab835a6c4f25",
  "ef1feec41a012de1a0bed7cedd1dddadd78379817f5a0ef5b2963a972c47b7c6",
  "984f5846182a1af2c99d20df6a2598e6d1fe8551aefb8877447fc5b3ffe1b10c",
  "6f728a7107391264a3ed1c265fb614913de4f888b4de7700f4b8634e7567e1a4",
  "a4efa0a0b2af5dcd5096712ceb3a5b30369ca1202ed32f7e0897850a41520d3c",
  "b24c8ac1242c7ea74eb63b5acadc6f574911fe5b27c6ea57a234014b01521857",
  "be48ff8f2e33e6d2f7405d56b6f93b3193e6e4b5ead24630e456e8c3bade0eee",
  "131e675c48b378333caef065f979285d42fa1cb74da336a3457ac37108b2065f",
  "794e5432170358324ab2dda5588f846f03b1ada1efa9c35b7680e4742fd98170",
  "7d95091ff7b9a01555c956de8415d3c46044624372fd9b706cc25af404af72e0",
  "3bf86883ed43b4d415e5c6bbd9ed501bf16e1e65242d6cd2bbc8df2b8bedc74f",
  "4a6a146ea2a009aa8b3d46efc8c849557ed362733c13c83c1942ea5b93bc7aa8",
  "037f79b1017ddde8c32f9ac7f4b7135d20ce64c6211997acaa6264bf5821cb2f",
  "0cd319ac02e30f064e6937fe7ce093b1673d00994019ab6ffbfe237a6e5208e1",
  "171f34ceef2f8a407a72281291a7fccdf911a9d974e265709bbe6ca1477894eb",
  "305b0b14da35445749f16bffda7a89f861e273214421fec11ccc0fb02972c449",
  "0423160aa46856b2124e8c71c7cca81bb66f54670aab55aaac654c2bae563b0a",
  "b8b9f66cb35854b28cb3aa31ec5c8652c50d516505cc2d41ae43b6c978686252",
  "78fadd9b95a03c4b759e2c74b6153295e4f32324798f8e71703b1bc5a6cd5f4c",
  "3b621f0b77dfb1b419b04ab61631bc5ff48a3a8027b6c93a6469c98093e345c4",
  "d4f01956303dfc299e574817292b39e403b3470d33d681ea0fffd5e652bfb1f2",
  "46f37d5dedce3a042b9b07cff063eab42a50b31615130d926a7b3ae6793e40a5",
  "32d1facdfe5a8f155f00984eb124af464bfde6695092e293c81bc5a337a0ea4a",
  "058bcbcecb21200ba677868ff8e0de898beb73cd5477a3e039193eaae9e534b1",
  "7e5e241749dca9186d43309555b46366166df66502421aff4b3237ea2fb9a245",
  "1889f98a71f87164b10777b64c47ff9eb7dcb40a317dc9917a16d3ff5062dabf",
  "fdaa739d2bf1958290d20945d47aab1a63554185a5ca207e391e0b121eca03ae",
  "0d0acfad4d1c212a5344d51f436ccdbc60ae953d4bf566eb108340ba0a1566a9",
  "b7b3eaac8f539351ce983e8f8d4147a714ecc38d86b0ba18797d1d245159a084",
  "53610aaeca9335fb495ed9d57cbcbea1d0a9b8d8773eed87d849b6797b7482cf",
  "558ad5a8a346f3d4f025e0b4c89c465e662776efc8370606e6ddde4247b19afa",
  "0628dcdbe9cd4ba7210179d4e6e713bc466abaaca78759d106b322f699fb8d86",
  "64936da7a091454e1f3b57617ab2e249284b819d309e069a38e5998ccef33d16",
  "6b88a984526e8dd737810403a26f222100cc61a6b15f3002e9ad030801b9ca84",
  "f8145365172a7a7a3db55e3958aa571b71b50d5205366a519054cff1933c1c0d",
  "1724ebf9a6b26f74a612ad5f903797dd99e1bf1ce190c224829dceffd2b5ef99",
  "e4a9521901e52a86c22ac4b74c828d5abcd91bc00343483ad0365e3b85e709a6",
  "998c5adb08b7dcd9e836b1f7a3a283c9a0047a8d596da3294ffab322211a133b",
  "772c05d1048c5c477da8ab572605f3c99d9ce5a63587ff465314a9c45039ddab",
  "1a202e5bd83da424d9edc65206759b6763a8d6a397c52856e820342ec43bb53c",
  "2d71bf76ef2c7fdb9db77edd2620c0b991cb283b7a3ed48f6ffcb13b6da0eddf",
  "9e1f22a577386fe3c06bfa2cef9a420bfa1a3fdf5b3da9771d044da30e7462d2",
  "aae5464ff46219b178275123709f81d882605252445cc0dc921b56f22b64d4a1",
  "e174a5a11102643cbca879325c5420f15ad63a06562cabdfcf627a9e72cfe569",
  "093b274c05ccb41933971efa02081da30d79fb7f5b7508c48370301ae4dae3df",
  "4853029e61fe39d0c763c4193d2fb3d166026f2b3e93164834f6b6beb4783414",
  "1da32e5f127a6055c1491fd8384d7b9f6473c48b1e45953337862c5e5e2ca3d0",
  "e8e17b338bc931086425c44a67b3d7d000cf96131391536f6d2ed93916ebc64b",
  "8d13dfd9700fb9b70aad1206471fc0aa54a6294519d5173a94030ef51f541d25",
  "60126f240cf6652cb37b4608baabd29374a41cee6c1d516e9b960cb23e4d4189",
  "d40d97042fbfd06438413ef04a083dece261cc1437569b27c868695841fed573",
  "ec80ea67047a6a9f183606da7e68179ffde8353440e78c0b1d078f75e052659f",
  "cb134cfb55f8c2c96dcef92330a06c7be1238c4cca0c2d01a29290dedfd5483b",
  "85b098c48a208e3882ac435f92e28ca5e331f9025dc059edf8e9f38a6e3030a6",
  "3e9597553f4a2300e02d6f5ed970649399c5efc74ac41a0ac621265ab4548e57",
  "f43df18d0cdab6ab457f1ed9bee8a6f9a74e02f8778f8090d33ed60a68006a21",
  "6242dd522f688ce0a1d9d0acc5e79a98f22b6c48df9b3225896ce2e97dd58d4d",
  "adde604a716e102cb530b87a808d26ed0df15599ddc9a4597868e1079f42c80d",
  "7ae776479d1fdfbd1eb4077b85653459330589f963e7b9ef276c8380446106e3"
];
const HASH_SALT = "cloudsheer-sfa2-2026";
