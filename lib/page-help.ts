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
  assets: {
    title: "Asset management",
    about: "Every image stored in Cloudinary, newest first. This page is for the owner. Agents do not need it.",
    sections: [
      { heading: "What you see", items: [
        "A grid of all images with their size, dimensions and upload date.",
        "A green label shows which restaurant or competitor uses the image (click it to open that page). 'Not used anywhere' means nothing in the portal uses it.",
        "Use View to open the full-size image.",
      ] },
      { heading: "Deleting", items: [
        "Delete removes the image from Cloudinary for good and also removes it from any restaurant or competitor that used it. A confirmation popup appears first: click Yes, delete to confirm, or Cancel.",
        "Unused images are safe to delete. Deleting a used image leaves that restaurant or competitor with fewer pictures.",
        "More than 36 images are split into pages. Use Next page at the bottom.",
      ] },
    ],
  },
  maps: {
    title: "Google Maps searches (client hunting)",
    about: "A list of local restaurants that could use a website. Every restaurant here must have NO website of its own. Your job is to find them on Google Maps, analyse each business, and record it with images, a description and its contacts, plus its competitors.",
    sections: [
      { heading: "What counts as a good restaurant", items: [
        "A real, currently operating restaurant found on Google Maps.",
        "It must have NO website. On its Google Maps listing there is no 'Website' button or link. Also search its name on Google, Facebook and Instagram: if you find its own website (its own domain, not just a social page), do not add it.",
        "A Facebook page, Instagram profile or Foodpanda listing is fine. Those are not a website. Add them under Contacts.",
        "Skip permanently closed places.",
      ] },
      { heading: "How to add one", items: [
        "Click Add restaurant. Required: name, Google Maps link, description and at least 2 images.",
        "Google Maps link: open the listing, click Share, then Copy link, and paste it.",
        "Description: write your own analysis of the business: what it is, what it offers, its style and location, how popular it is, and why it needs a website.",
        "Images: choose at least 2 clear photos of the business (take screenshots of its Google Maps photos). They upload to Cloudinary and show as previews.",
        "Contacts: add the social media and contact links you found on the listing (Instagram, Facebook, TikTok, YouTube, WhatsApp, phone, email). Pick the type, then enter the link, number or email. Skip it if you find none.",
        "Click Add restaurant. You will land on its page, where you add its competitors.",
      ] },
      { heading: "The list", items: [
        "Each card shows the name, description and Google Maps link. Click a card to open the restaurant.",
        "The Added tab shows restaurants you are still working on. The Applied tab shows those marked as completed.",
        "A restaurant that is already in the list (same Google Maps link) is rejected as a duplicate.",
      ] },
    ],
  },
  addPlace: {
    title: "Add restaurant",
    about: "The form for recording one restaurant found on Google Maps. Be accurate: the owner uses this to approach the business.",
    sections: [
      { heading: "Checklist before you click Add restaurant", items: [
        "The restaurant has no website of its own (verified on Google Maps and by searching its name).",
        "The Google Maps link is the Share link of the exact listing.",
        "The description is your own analysis, not a copy of the listing text.",
        "At least 2 clear images are uploaded (wait until the previews show).",
        "Contacts are only links, numbers and emails that you actually found. Never guess.",
      ] },
      { heading: "Next", items: [
        "After adding you land on the restaurant's page. Add its competitors from the right side with Add competitor.",
      ] },
    ],
  },
  place: {
    title: "Restaurant page",
    about: "The full details of one restaurant on the left, and its competitors on the right.",
    sections: [
      { heading: "What you see", items: [
        "Left: the restaurant's name, its images, your description, and its contacts as icons. Click an icon to open that link.",
        "Right: its competitors as a list with an image, name and Google Maps link. Click one to open its full page.",
      ] },
      { heading: "What to do here", items: [
        "Add competitors: click Add competitor and record at least 3 nearby restaurants that compete with this one.",
        "When the restaurant is fully done (details and competitors recorded), click Mark as completed. It moves to the Applied tab.",
        "Delete it removes the restaurant, its competitors and their images. Only use it for mistakes or duplicates, or when the owner asks. A confirmation popup appears inside the page (not a browser alert): click Yes, delete to confirm, or Cancel to back out.",
      ] },
    ],
  },
  addCompetitor: {
    title: "Add competitor",
    about: "Records one competitor of the restaurant. It uses the same details as a restaurant.",
    sections: [
      { heading: "How to add", items: [
        "A competitor is another restaurant nearby that serves similar customers. Find it in the same Google Maps search or nearby listings.",
        "Required: name, Google Maps link, description and at least 1 image.",
        "Description: your analysis of that competitor: what it offers, how strong it is, and whether it has a website or relies on social media.",
        "Contacts: add its social media and contact links. If it has its own website, add it as a Website contact.",
        "Click Add competitor. You return to the restaurant page where it now appears in the list.",
      ] },
    ],
  },
  competitor: {
    title: "Competitor page",
    about: "The full details of one competitor, shown in the same layout as a restaurant. The title at the top says which restaurant it competes with.",
    sections: [
      { heading: "What to do here", items: [
        "Check the details are complete and accurate.",
        "Delete it removes this competitor and its images. Only use it for mistakes or duplicates. A confirmation popup appears inside the page: click Yes, delete to confirm, or Cancel to back out.",
        "Use Back to return to the restaurant.",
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
