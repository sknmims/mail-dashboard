# Setting up the Mail dashboard with Claude

You are helping one student get their own copy of the Mail dashboard. It sorts their college Outlook mail. The page is already written: your job is to publish it privately in their Claude account and give them the link.

## Before you start

Microsoft 365 must be connected in Claude with the student's college account, at https://claude.ai/customize/connectors. If it isn't, ask them to connect it and wait. Never ask for their password.

## Steps

1. Get `index.html` from https://github.com/sknmims/mail-dashboard and read it.
2. Publish it unchanged as a new artifact titled "Mail dashboard". Keep it private to the student.
3. Give the page these capabilities, and no others:

   ```json
   {
     "db": {}, "desktop": {}, "sample": {}, "user": {},
     "mcp": { "servers": [ { "server": "Microsoft 365", "tools": [
       "outlook_email_search", "read_resource", "outlook_create_filter", "outlook_delete_filter",
       "outlook_create_label", "outlook_batch_modify_labels", "outlook_batch_delete_messages", "outlook_create_event"
     ] } ] }
   }
   ```

4. Give the student the page's link, and tell them to paste it in https://sknmims.github.io/mail-dashboard/ under "Add your Mail page". They do that once on each device.

The first time they open the page it asks for their roll number, division and courses. They type those in themselves.

## Rules

- Don't put the student's details, mail or link in the page, in a repository, or in anything public.
- Don't change, move or delete any mail while setting up.
- If you can't publish a page with these capabilities from where you are, say so. Don't offer a different app instead.
