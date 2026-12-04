# WhatsApp Inbox: Agent Instructions

The owner copies job posts from WhatsApp channels into the portal's **WhatsApp inbox** page. Your task is to check each post and turn the relevant ones into proper jobs. Work in the portal in a browser, exactly like a human: log in, read, click and fill forms.

## Rules

1. Read the **Focus keywords** page first. Only convert posts that match the *Include* keywords. Skip posts that match the *Exclude* keywords. Follow the extra notes on that page (remote only, seniority, salary, location).
2. Never invent details. Fill in only what the post or image actually says. Leave the rest empty.
3. Never process the same post twice. A post marked **Converted** is already done.
4. Do not use **Add job** for posts that are in the inbox. Convert them from the inbox instead, so the original post and images stay attached to the job.
5. Do not delete inbox items unless the owner asks.

## Steps

1. Open **WhatsApp inbox** in the left sidebar and stay on the **New** tab. Each card is one post, showing the channel, the original text and any images.
2. Read the text, and look at every image carefully. Images are often job posters, so read the title, company, requirements, salary, deadline and how to apply from them.
3. Check the post against the Focus keywords. The green "matches" and red "excluded" badges on the card are only hints, so use your own judgement. Also check whether the post is expired or a duplicate of a job already on **Received with email**.
4. Decide:

### If the post is relevant: convert it

1. Open **Convert to job** on the card.
2. Fill in the form from the post and image:
   - **Job title**
   - **Company**
   - **Platform** (already `whatsapp`; leave it)
   - **Apply link** (pre-filled when the post contains a link; correct it if needed)
   - **Location**
   - **Salary**
   - **Description**: pre-filled with the original post. Keep it, or tidy it, but do not remove important details.
3. Under **Extra details**, add anything else the post says, one row each. Examples: Deadline, Contact email, How to apply, Experience, Job type.
4. Under **Links**, add any other links the post mentions.
5. Click **Convert to job**.
6. The card moves to the **Converted** tab. The job now appears on **Received with email** at stage **Added**, with the original post text and images attached under **Files & links**, and the source recorded as "WhatsApp · channel name".

The job needs at least a title, company or link, otherwise the form shows an error. Fill in whichever the post gives you.

### If the post is not relevant: skip it

1. Type a short reason in the box on the card, for example "Outside focus keywords", "Expired" or "Duplicate".
2. Click **Skip**. The card moves to the **Skipped** tab.
3. If you skipped something by mistake, open the **Skipped** tab and click **Reopen**.

## After converting

Continue with the normal process on **Received with email**:

1. Save the customised CV in the job's "Customised CV for this job" box.
2. Prepare the application and click **Submit for approval**.
3. Wait for the owner to approve.
4. Apply, then fill in the **After applying** report with proof.

See `AGENT_INSTRUCTIONS.md` for those steps in detail.

## Errors and edge cases

- **"A job with this URL already exists":** the job is already in the portal. Skip the post with the reason "Duplicate".
- **"This item is already converted/skipped":** someone already handled it. Refresh the page and move on.
- **The image is unreadable or the post is unclear:** do not guess. Leave the unclear fields empty, mention it in Extra details (for example "Salary: not readable in the image"), or ask the owner.
- **Not logged in:** refresh and sign in again with the password the owner gave you.
- **A post contains several jobs:** convert it once per job. Open **Convert to job** again only if the card is still under **New**. If it has already moved to Converted, tell the owner so the other jobs can be added with **Add job**.

## Check before finishing

- The **New** tab is empty, or only contains posts you are waiting to ask the owner about.
- Every converted job shows up on **Received with email** at stage **Added**.
- Nothing was converted that matches an Exclude keyword.
