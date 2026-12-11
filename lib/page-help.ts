export type Help = {
  title: string;
  about: string;
  sections: { heading: string; items: string[] }[];
};

export const HELP = {
  dashboard: {
    title: "Dashboard",
    about: "A read-only overview of every job in the system. Nothing is edited here. Use it to see where things stand at a glance.",
    sections: [
      { heading: "What you see", items: [
        "Total jobs, and one card per stage: Added, Waiting for approval, Approved, Applied.",
        "Jobs by platform: how many jobs came from each source (LinkedIn, Indeed, etc.).",
        "Recently added: the latest jobs with their current stage.",
      ] },
      { heading: "How to use it", items: [
        "Click a stage card to open the jobs list filtered to that stage.",
        "Click a platform bar to see only jobs from that platform.",
        "Check the Approved card first. Those are jobs you are cleared to apply to.",
        "The page refreshes itself every few seconds. No manual reload needed.",
      ] },
    ],
  },
  jobs: {
    title: "Received with email (Jobs)",
    about: "The working list of all jobs. This is where each job moves through its lifecycle from found to applied.",
    sections: [
      { heading: "Job lifecycle", items: [
        "Added: you found the job and saved it (via the Add job page).",
        "Waiting for approval: you prepared the application and submitted it for the owner to review.",
        "Approved: the owner clicked Approve. Only now may you apply.",
        "Applied: you applied and marked it as applied.",
      ] },
      { heading: "What you do here", items: [
        "First save the job's customised CV in the 'Customised CV for this job' box on the card: upload the file, or if you cannot upload, paste the full CV text (or a link). It stays saved with the job, so you (and the owner) can always download it later. You can replace it at any stage.",
        "Then open 'Prepare application → send for approval' and record everything else: notes, the cover letter or answers, every application form field with the value you will enter, other files and links. Submit is rejected if nothing is recorded.",
        "On an Approved job: download the saved CV from the card's 'Customised CV for this job' box (Download CV), apply on the platform using the job URL, then fill the 'After applying' report: how you applied, the confirmation message or reference, how the CV was attached, and screenshots as proof. A report without proof is rejected. This is how the owner verifies the application really happened.",
        "Never apply to a job that is not Approved. Do not click Approve yourself. That is the owner's decision.",
        "Every file and link attached at any stage (when added, prepared, applied) is listed under 'Files & links' on the card, with the stage it came from. Attach everything you use so the owner can verify it.",
        "Open 'Details & history' on a card to see the full description, custom fields, and what happened and when.",
      ] },
      { heading: "Finding jobs", items: [
        "Use the stage tabs, platform chips, and search box to filter.",
        "Open posting opens the original job page in a new tab.",
        "Delete removes a job permanently. Use it only for duplicates or mistakes.",
      ] },
    ],
  },
  inbox: {
    title: "WhatsApp inbox",
    about: "Raw job posts the owner copied from WhatsApp channels (text and/or images). Your job here is to check each one and turn the good ones into proper jobs.",
    sections: [
      { heading: "What you do with each New post", items: [
        "Read the text and look at any image. Images may be job posters, so read them carefully.",
        "Check it against the Focus keywords page. The green and red badges on the card are only hints, so use your own judgement.",
        "If it is relevant: open 'Convert to job' and fill in the title, company, apply link, location, salary and description from the post. Put anything else (deadline, how to apply, contact email) in Extra details. Click Convert to job.",
        "If it is not relevant (outside the focus keywords, expired, duplicate): type a short reason and click Skip.",
      ] },
      { heading: "After converting", items: [
        "The post becomes a job at stage Added, with the original text and images attached to it so the owner can cross-check.",
        "Continue as normal on the Received with email page: save the customised CV, prepare the application, wait for approval, apply, then report.",
        "A post is marked Converted so it will not be processed twice. Do not add it again with Add job.",
      ] },
      { heading: "Tabs", items: [
        "New: posts waiting for you. Converted: already turned into jobs. Skipped: rejected posts with the reason (use Reopen if one was skipped by mistake).",
      ] },
    ],
  },
  help: {
    title: "Help & agent instructions",
    about: "The full guide to the portal. Read it before starting work, and come back whenever you are unsure.",
    sections: [
      { heading: "What is here", items: [
        "How the whole process fits together and what each job status means.",
        "The complete instruction file (AGENT_INSTRUCTIONS.md): copy it or download it.",
        "A page-by-page guide that matches the Get info panel on every page.",
      ] },
    ],
  },
  maps: {
    title: "Google Maps searches (client hunting)",
    about: "A list of local businesses (restaurants, cafes, bakeries and similar) that the owner can offer a website to. Every business here must have NO website of its own. Your job is to find them on Google Maps and record their details accurately.",
    sections: [
      { heading: "What counts as a good lead", items: [
        "A real, currently operating local business found on Google Maps, such as a restaurant, cafe, bakery, fast food shop or similar.",
        "It must have NO website. On its Google Maps listing there is no 'Website' button or link. Also search its name on Google, Facebook and Instagram: if you find its own website (its own domain, not just a social page), do not add it.",
        "A Facebook page, Instagram profile or Foodpanda listing is fine. Those are not a website. Record them under Social media.",
        "Prefer businesses with reviews and recent activity. Skip permanently closed ones.",
      ] },
      { heading: "How to add one", items: [
        "Click Add business. Fields marked * are required: the search keyword, the business name and the Google Maps link.",
        "Search keyword: type the exact keyword you searched on Google Maps to find this business (for example 'restaurants in Multan' or 'cafes near Gulgasht'). Reuse the same wording for businesses found with the same search. The owner uses it to see what you are targeting and to filter the list.",
        "Google Maps link: open the listing, click Share, then Copy link. Paste it.",
        "Category (e.g. restaurant, cafe), Platform (where you found it; default is google maps, use facebook or instagram if you found it there) and City / area help the owner filter the list. Use the same spelling every time.",
        "Address: copy the full address exactly as shown on the listing.",
        "Contact details: phone, WhatsApp number and email if shown. Use More contacts for owner name or a second number. Never guess a number or email.",
        "Social media: add every page you find (Facebook, Instagram, TikTok…) with its link. Use the quick buttons.",
        "Opening hours: enter the open and close time for each day as shown on the listing. Tick Closed on days off. Use Same as Monday to copy one day's hours to all days, then fix the exceptions. Put breaks and special cases (24 hours, closed 2 to 4 PM) in the hours note, and holidays in Other days off.",
        "Notes: anything useful for the owner (popular items, what they could use, how you found them).",
        "Tick the confirmation 'I checked: this business has no website', then click Add business.",
        "Then add the business's competitors on its card (see Competitors below).",
      ] },
      { heading: "Competitors (required for every business)", items: [
        "After adding a business, open its card and expand Competitors, then click '+ Add a competitor'. Add at least 3 nearby competitors in the same category and area. The card warns 'none recorded yet' until you do.",
        "Find them on the same Google Maps search results, or nearby listings of the same type.",
        "For each competitor record: name (required), category, Google Maps link, address, phone, WhatsApp, email, and every social media page with its link.",
        "Website: you must say whether the competitor has a website ('No website' or 'Has a website'). If it has one, enter its address. Check the Google Maps listing and search its name to be sure.",
        "Use Notes for useful facts: how busy it is, rating, what it does well or badly, what the client could do better.",
        "Use Edit competitor to correct one, and Remove only for mistakes or duplicates. The same competitor cannot be added twice to one business.",
      ] },
      { heading: "Managing the list", items: [
        "Use the Keyword chips at the top to see which searches have produced businesses, with a count for each.",
        "Filter by status, platform and category with the chips at the top. Search by name, address, city or phone.",
        "Each card shows the address, Google Maps button, phone, WhatsApp, email, social links and opening hours, with days off in red.",
        "Use Edit details to correct or complete a business. Never delete one unless the owner asks.",
        "The status dropdown tracks outreach: New, Contacted, Interested, Client, Not interested. Only change it if the owner asks you to.",
        "A business that is already in the list (same Google Maps link, or same name and address) is rejected as a duplicate. Do not add it again.",
      ] },
    ],
  },
  addLead: {
    title: "Add a business",
    about: "The form for recording one business found on Google Maps. Be accurate: the owner will use this information to contact the business.",
    sections: [
      { heading: "Checklist before you click Add business", items: [
        "The business has no website of its own (verified on Google Maps and by searching its name).",
        "The search keyword is the exact search you used on Google Maps.",
        "The Google Maps link is the Share link of the exact listing.",
        "Name and address match the listing exactly.",
        "Phone, WhatsApp and email are copied from the listing or its social pages, not guessed.",
        "All social media pages you found are added with their links.",
        "Opening hours are entered for every day, with Closed ticked on days off.",
      ] },
      { heading: "Tips", items: [
        "Same as Monday fills all days from Monday's hours. Then change only the days that differ.",
        "Leave a time empty if the listing does not show it. Do not guess.",
        "After adding, open the new card, expand Competitors and add at least 3 competitors with their contact details, social media and website status.",
        "Check the card on the Google Maps searches page to confirm everything looks right.",
      ] },
    ],
  },
  secondary: {
    title: "Secondary jobs",
    about: "A second job board that works exactly like Received with email: same stages, same filters, same steps. The difference is that its platforms are not fixed in advance, so every job carries the platform name you type when you add it.",
    sections: [
      { heading: "How it works", items: [
        "Add jobs with the Add secondary job page. The platform name is required, so always type where you found the job and use the same spelling every time (e.g. naukri, rozee, company site).",
        "The platforms you have used appear as chips at the top of this page. Click one to see only jobs from that platform.",
        "The stages are the same: Added, Waiting for approval, Approved, Applied. Do the same steps as on Received with email: save the customised CV, prepare the application and submit it for approval, then after approval apply and report with proof.",
        "Secondary jobs and Received with email are separate lists. A job added in one does not appear in the other.",
        "The same Focus keywords apply here too.",
      ] },
    ],
  },
  addSecondary: {
    title: "Add secondary job",
    about: "Adds a job to the Secondary jobs board. Same form as Add job, except the platform name is required.",
    sections: [
      { heading: "How to add", items: [
        "Check the Focus keywords page first and only add relevant jobs.",
        "Type the platform name where you found the job. This is required. Reuse the same spelling each time so the platform chips stay clean.",
        "Fill in whatever else the job has: title, company, URL, location, salary, description. Use Custom fields and Files & links for anything extra.",
        "Click Add job. It appears on the Secondary jobs page at stage Added. A URL that already exists anywhere in the portal is rejected as a duplicate.",
      ] },
    ],
  },
  addJob: {
    title: "Add job",
    about: "Where new jobs are saved. Jobs differ a lot between platforms, so every field is optional and you can add your own fields.",
    sections: [
      { heading: "Before you add a job", items: [
        "Open the Focus keywords page first. Only add jobs that match the include keywords and skip any that match the exclude keywords.",
        "If a job's URL is already saved, you will get a 'already exists' message. Do not add it twice.",
      ] },
      { heading: "How to add", items: [
        "Fill in whatever the job has: title, company, platform, URL, location, salary, description. Leave the rest empty.",
        "Platform is where you found it (e.g. linkedin, indeed). Reuse the same spelling each time so filters and stats stay clean.",
        "For anything else (job type, deadline, contact email, tech stack…) click Add field, or one of the suggestions, and fill the name and value.",
        "Attach related files (job description PDF, a screenshot of the posting) and any extra links in the Files & links card. Everything attached stays visible on the job for the owner to cross-check.",
        "Click Add job. It is saved with the stage 'Added' and appears on the Received with email page.",
      ] },
      { heading: "Tips", items: [
        "Paste the full job description. It helps when preparing the application.",
        "Always include the URL so the job can be opened and applied to later.",
      ] },
    ],
  },
  profile: {
    title: "Profile",
    about: "Everything known about the owner, in sections the owner defines. Use it as the source of truth when filling applications.",
    sections: [
      { heading: "Sections", items: [
        "Key / value fields: simple facts like Name, Email, Phone, Location, LinkedIn.",
        "List of entries: repeating items like Projects, Experience or Education, each with a title, subtitle, link and description.",
        "Use the information here for names, contact details and experience when preparing an application. Never invent details that are not here.",
      ] },
      { heading: "How to manage", items: [
        "Create section: type a name, choose the type, click Create section.",
        "Edit a field or entry by changing the text and clicking the save icon / Save.",
        "Add new fields with the Add row at the bottom of a section. The trash icon removes one.",
        "Only change the profile when the owner asks you to.",
      ] },
    ],
  },
  focus: {
    title: "Focus keywords",
    about: "Tells the agent which jobs are worth adding. This is the filter that keeps irrelevant jobs out.",
    sections: [
      { heading: "Rules for the agent", items: [
        "Read this page before searching for jobs and again whenever it may have changed.",
        "Only add jobs that match the Include keywords (roles, skills, areas).",
        "Never add jobs that match the Exclude keywords, even if they also match an include keyword.",
        "Follow the extra notes (for example remote only, seniority, salary, location).",
        "If a job is borderline, add it and explain why in its description or a custom field.",
      ] },
      { heading: "How to manage (owner)", items: [
        "Type one or more keywords, separated by commas, and click the plus button.",
        "Click a keyword chip to remove it.",
        "Write anything else the agent should know in 'Extra notes' and click Save notes.",
      ] },
    ],
  },
  template: {
    title: "Upload a template (CV)",
    about: "The owner's CV template and the rules for customising it for each job.",
    sections: [
      { heading: "What is here", items: [
        "Current template: the uploaded file, a download button, detected {{placeholders}}, and the extracted text.",
        "Agent instructions: the owner's rules for how to edit the CV. Follow them exactly.",
      ] },
      { heading: "How to use it for a job", items: [
        "Download the template and make a copy. Never overwrite the original.",
        "Replace each placeholder, such as {{full_name}}, with values from the Profile page.",
        "Tailor sections like Summary and Skills to the job, following the instructions. Do not invent experience.",
        "Put the customised CV somewhere reachable and paste its link in the job's 'Customised CV link' when submitting for approval.",
      ] },
      { heading: "If the owner uploads a new template", items: [
        "Upload replaces the old one. The agent instructions are kept.",
        "DOCX works best because the text and placeholders are extracted automatically.",
      ] },
    ],
  },
} satisfies Record<string, Help>;

export type HelpKey = keyof typeof HELP;
