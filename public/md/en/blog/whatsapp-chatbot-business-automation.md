# WhatsApp Business Automation: Chatbot Setup and Use Cases | AgenticWhatsup

> Set up WhatsApp Business automation step by step: app or API, chatbot or AI agent, message flows, human handover, Meta rules and a test checklist.

Source: https://agentic-whatsup.com/en/blog/whatsapp-chatbot-business-automation

---

[Back to blog](https://agentic-whatsup.com/en/blog) WhatsApp Business Automation: Chatbot Setup and Use Cases

9 April 2026· Updated 15 December 2026 · 11 min read · AgenticWhatsup

# WhatsApp Business Automation: Chatbot Setup and Use Cases

> **In short:** WhatsApp Business automation means letting software answer, sort or follow up WhatsApp messages for your company. You have three levels: the free WhatsApp Business app (greetings, away messages, quick replies), a rule-based chatbot, or an AI agent connected to your calendar and CRM. The last two run on the WhatsApp Business Platform. Whatever the level, you need customer opt-in, approved templates outside the 24-hour window, and a clear route to a person.

## Choose your level of WhatsApp automation

Most projects go wrong at the first decision: buying an AI chatbot when three saved replies would do, or stretching the free app far beyond what it was built for. Start from the work you need done.

| Level | What it does | Good fit | Main limit |
| --- | --- | --- | --- |
| WhatsApp Business app | Greeting message, away message, quick replies | One person or a small team answering by hand | No real conversation logic |
| Rule-based chatbot | Menus, buttons, fixed question paths | A few predictable requests, such as opening hours or order status | Gets stuck when customers write freely |
| AI agent | Understands free text, finds answers in your content, triggers actions | Varied questions, several languages, bookings or lead sorting | Needs good source content, testing and supervision |

Meta documents the [automatic features of the WhatsApp Business app](https://whatsappbusiness.com/products/business-app-features/): a welcome message for new customers, automatic replies outside business hours, and shortcuts for answers you send often. If these cover your needs, stop there.

Move to a chatbot or an AI agent when at least one of these is true:

- the same questions take up time every day;
- messages arrive when nobody is available to reply;
- several colleagues share one number and lose track of conversations;
- each enquiry has to be copied by hand into a CRM or a calendar.

## Rule-based chatbot or AI agent: how to decide

A rule-based chatbot follows a path you draw. An AI agent interprets the message, then chooses among the answers and actions you allow.

Take this message: *"Hi, I booked for Thursday but my son is ill, could we do next week, ideally after 4?"*

- A **rule-based chatbot** shows a menu: 1. Book, 2. Cancel, 3. Other. The customer has to translate the request into your menu.
- An **AI agent** can recognise a rescheduling request, look up free slots after 4 pm and offer two of them, provided it is connected to the calendar.

The menu is not always the worse choice. For a delivery status lookup, two buttons are faster and more predictable than a conversation. Many reliable setups combine both: buttons for the common paths, AI for free text, and a person for everything sensitive. Our comparison of an [AI agent and a chatbot on WhatsApp](https://agentic-whatsup.com/en/blog/whatsapp-ai-agent-vs-chatbot) goes further into this choice.

## Five workflows worth automating first

For each workflow, define the trigger, what the bot may do, and when a person takes over.

### 1. Frequently asked questions

- **Trigger:** a question about opening hours, delivery areas, documents or returns.
- **The bot may:** answer from content you have approved.
- **Handover:** the answer is not in that content, or the customer asks the same thing twice.

This is the best first workflow. The risk is low and it quickly shows you which information is missing from your website.

### 2. Appointment scheduling

- **Trigger:** a request to book, move or cancel.
- **The bot may:** read real availability, offer slots and write the booking.
- **Handover:** urgent cases, unusual durations or group bookings.

One rule matters here: the bot should confirm only after the calendar has accepted the booking. Saying "you are booked" before that creates the double bookings you were trying to avoid.

### 3. Lead qualification

- **Trigger:** a first message from an ad, a website button or a QR code.
- **The bot may:** ask three to five questions, then create a CRM record with a summary.
- **Handover:** the request matches criteria your sales team has agreed on.

Keep the questions short and explain why you ask. You can borrow from our list of [lead qualification questions for WhatsApp](https://agentic-whatsup.com/en/blog/whatsapp-lead-qualification-questions).

### 4. Order status and after-sales

- **Trigger:** "Where is my order?", a return or a damaged item.
- **The bot may:** check the order system and open a ticket with the photo received.
- **Handover:** refunds, disputes and lost parcels.

Online shops will find more detail in our guide to [WhatsApp automation for e-commerce](https://agentic-whatsup.com/en/blog/whatsapp-automation-ecommerce).

### 5. Reminders and follow-ups

- **Trigger:** an event in your system, such as an appointment tomorrow or a quote without a reply.
- **The bot may:** send an approved template to people who have opted in.
- **Handover:** any reply that is not a simple confirmation.

This is the only workflow of the five where your company usually writes first. The rules below therefore matter most here.

## The Meta rules that shape your automation

Four rules affect the design of every flow. We checked them on Meta's official pages on 15 December 2026. Read the [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/) before launch, because it changes.

1. **Opt-in comes first.** You may contact people only if they gave you their number or username and agreed to receive your messages. You must also respect every request to stop.
2. **The 24-hour window.** When a customer writes or calls, a [customer service window](https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages) opens for 24 hours, and each new message from them restarts it. Inside it, you can reply freely. Outside it, you can send only approved message templates.
3. **A way to reach a person.** Automated replies are allowed, but Meta requires prompt, clear and direct escalation paths. It lists transfer to a human agent in the chat, a phone number, email, web support, a store visit and a support form.
4. **No sensitive identifiers.** Do not ask customers to send full payment card numbers, bank account numbers or identity card numbers in the chat. Health information is also restricted where local regulations prohibit sharing it this way.

Meta also has specific conditions for [AI providers on the platform](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/ai-providers). They concern companies offering general-purpose AI assistants. If your bot answers questions about your own products and services, ask your provider to confirm in writing that your use case complies.

Charging rules changed during 2026 as well. Check Meta's current [pricing documentation](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing) for your country and message types before you estimate volumes.

If you serve customers in Europe, add data protection to the list: legal basis, retention period, processors and access rights. Our [GDPR guide for WhatsApp AI](https://agentic-whatsup.com/en/blog/gdpr-whatsapp-ai-guide) covers these points.

## How to set up WhatsApp Business automation in seven steps

### Step 1: Pick one workflow and one measure

Read your last 100 conversations and group them by request. Choose the largest group that carries little risk. Then pick one measure, for example the share of those requests solved without a person, or the time to first reply.

### Step 2: Choose how you connect to WhatsApp

You can connect directly to Meta's Cloud API with its [Get Started guide](https://developers.facebook.com/documentation/business-messaging/whatsapp/get-started), or go through a solution provider that handles the number, the inbox and the templates. Direct access suits teams with developers. Our [WhatsApp Business API guide](https://agentic-whatsup.com/en/blog/whatsapp-business-api-guide) gives more background on the platform.

Avoid any tool that automates a personal account or WhatsApp Web through an unofficial route. You could lose the number your customers know.

### Step 3: Prepare the answers before the bot

Put opening hours, conditions, service areas and procedures in one document, with an owner and a review date. An AI agent working from outdated content gives outdated answers with confidence.

### Step 4: Write the flow, including the exits

For each step, write what the bot says, what it stores and what happens if the customer does not follow the path. Add an exit at every step, such as "Type *person* to reach our team".

### Step 5: Connect the CRM and the calendar

Decide which system holds the truth. The CRM should receive the contact, the consent, a short summary and the next action, not a full copy of every message. See our guide to [WhatsApp and CRM integration](https://agentic-whatsup.com/en/blog/whatsapp-crm-integration).

### Step 6: Organise the human handover

A handover works when the colleague sees the history, knows why the bot stopped and has a target reply time. Tell the customer what happens next, especially outside opening hours. This [escalation matrix](https://agentic-whatsup.com/en/blog/whatsapp-escalade-humaine-matrice) helps you decide who takes which case.

### Step 7: Run a limited pilot

Start with one workflow, one language and part of your traffic. Read the conversations every day at first. Extend only when the errors you find are minor and understood.

## A sample flow: booking with a human exit

This example is fictional. It shows the level of detail a flow needs before anyone builds it.

- **Customer:** Hello, do you have anything free on Friday?
- **Bot:** Hello! I am the automated assistant of [Company]. I can check Friday for you. Is it for a first visit or a follow-up?
- **Customer:** First visit
- **Bot:** Friday has 10:30 and 15:00 free. Which one suits you? You can also type *person* to speak to our team.
- **Customer:** 15:00
- **Bot:** Thank you. 15:00 on Friday is now confirmed in our calendar. Would you like a reminder here the day before?

Three details do the work. The bot says it is automated. It offers only slots that exist in the calendar. And it asks for permission before sending a reminder.

## Test checklist before you go live

Test with real messages from your history, with personal details removed. Check that the bot:

- understands spelling mistakes, voice notes and several questions in one message;
- admits it does not know instead of inventing an answer;
- hands over when the customer is angry, or asks for a person in any wording;
- does not confirm a booking if the calendar is unavailable;
- records opt-ins and stops messages after an opt-out;
- does not create two records when the same message arrives twice;
- replies in the customer's language, or says which languages it covers.

## What to measure after launch

| Measure | What it tells you | Warning sign |
| --- | --- | --- |
| Requests solved without a person | Whether the workflow does its job | High rate, but customers write again the next day |
| Handover rate and reasons | Which content or actions are missing | One reason dominates for weeks |
| Time to first human reply | Whether the handover works | Customers wait longer than before |
| Wrong answers found in review | Whether the bot can be trusted | The same error comes back after a fix |
| Opt-outs after a template | Whether your messages are welcome | A rise after a campaign |

Compare these figures with the period before launch. Without a baseline you cannot say what the automation changed. To turn them into a business case, use our method to [measure the ROI of WhatsApp customer service automation](https://agentic-whatsup.com/en/blog/whatsapp-business-automation).

## Common mistakes

- **Automating everything at once.** Five half-tested workflows produce more complaints than one solid one.
- **Hiding the way to a person.** It frustrates customers and conflicts with Meta's policy.
- **Treating opt-in as a formality.** A phone number on an invoice is not permission to send promotions.
- **Leaving the bot without an owner.** Someone has to read conversations, update the content and fix errors.
- **Counting messages instead of results.** A busy bot is not necessarily a useful one.

## Frequently asked questions

### What is WhatsApp automation for businesses?

It is the use of software to answer, sort or follow up WhatsApp messages for a company. It ranges from a welcome message in the free app to an AI agent that books appointments and updates a CRM.

### Can I automate WhatsApp Business without the API?

Yes, for simple needs. The WhatsApp Business app offers greeting messages, away messages and quick replies. A chatbot that holds a conversation or connects to your CRM needs the WhatsApp Business Platform.

### Can a chatbot handle appointments and FAQs and still pass serious concerns to staff?

Yes. Use approved content for the FAQs, a live calendar connection for appointments and a list of topics that always go to a person, such as complaints, urgent cases and health questions. Test the handover as carefully as the answers.

### Does WhatsApp allow AI chatbots for customer support?

Meta's messaging policy allows automated replies if customers have a prompt, clear and direct way to reach a person. Separate conditions apply to companies that offer general-purpose AI assistants on the platform.

### Can I send automated messages to all my customers?

No. Each person must have agreed to receive your messages. Outside the 24-hour customer service window, you can send only approved templates, and you must stop when someone opts out.

### Should a small business choose a chatbot or an AI agent?

Choose a rule-based chatbot if your requests fit a short menu. Choose an AI agent if customers write freely, use several languages or need an action such as a booking. If you receive only a few messages a day, the free app is often enough.

## Why this guide is reliable

- Written by Laurent Duplat and updated against WhatsApp, GDPR and AI governance constraints.

- Recommendations prioritise the official API, opt-in, traceability and human handover.

- Scope is framed during a personalised audit, with a recommendation adapted to the operating context.

## Useful sources

- [Meta - WhatsApp Business Platform](https://whatsappbusiness.com/products/business-platform/) (Official) - Official reference for WhatsApp Business API use cases: marketing, commerce, support and routing.

- [Meta - WhatsApp Business Developer Hub](https://whatsappbusiness.com/developers/developer-hub/) (Official) - Official documentation to test, build and integrate the WhatsApp Business Platform.

- [Meta - WhatsApp Business policy enforcement](https://developers.facebook.com/docs/whatsapp/overview/policy-enforcement) (Official) - Official reference on restrictions, negative feedback, violation webhooks and messaging quality.

- [Meta - WhatsApp Business catalogs](https://developers.facebook.com/documentation/business-messaging/whatsapp/catalogs/catalogs-overview/) (Official) - Official documentation on catalogs connected to WhatsApp Business for commerce journeys.

- [Shopify - Webhooks](https://shopify.dev/docs/apps/build/webhooks) (Official) - Official Shopify documentation for reacting to store events through webhooks.

- [Shopify - Flow](https://help.shopify.com/en/manual/shopify-flow) (Official) - Official Shopify Flow documentation on automation triggers, conditions and actions.

## Read next

- [WhatsApp AI agent guide](https://agentic-whatsup.com/en/blog/whatsapp-ai-agent)

- [How a WhatsApp AI agent works](https://agentic-whatsup.com/en/blog/how-whatsapp-ai-agent-works)

- [WhatsApp Business API guide](https://agentic-whatsup.com/en/blog/whatsapp-business-api-guide)

- [WhatsApp Cloud API vs AI agent](https://agentic-whatsup.com/en/blog/whatsapp-cloud-api-vs-ai-agent)

- [GDPR and WhatsApp AI](https://agentic-whatsup.com/en/blog/gdpr-whatsapp-ai-guide)

- [Best WhatsApp AI agents](https://agentic-whatsup.com/en/blog/best-whatsapp-ai-agents-comparison-2026)

Ready to automate your WhatsApp?

Free 30-minute audit — proposal within 48h.

[Book my free audit](https://agentic-whatsup.com/en/contact)

## You might also like

WhatsApp B2B opt-in template

6 minRead article

[WhatsApp B2B opt-in template6 minRead article](https://agentic-whatsup.com/en/blog/modele-opt-in-whatsapp-b2b)

Test a WhatsApp webhook before production

6 minRead article

[Test a WhatsApp webhook before production6 minRead article](https://agentic-whatsup.com/en/blog/tester-webhook-whatsapp-production)

WhatsApp AI agent: CRM handover

6 minRead article

[WhatsApp AI agent: CRM handover6 minRead article](https://agentic-whatsup.com/en/blog/whatsapp-agent-ia-passation-crm)

<!-- geo-md-snapshot -->
