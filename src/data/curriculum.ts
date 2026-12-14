export type Topic = {
  title: string
  detail: string
  example: string
}

export type Module = {
  id: string
  number: string
  title: string
  category: string
  time: string
  level: string
  description: string
  outcome: string
  topics: Topic[]
  exercise: string
  question: string
  choices: string[]
  answer: number
  explanation: string
}

export const modules: Module[] = [
  {
    id: 'fundamentals', number: '01', title: 'Marketing Fundamentals', category: 'Foundations', time: '18 min', level: 'Start here',
    description: 'Get a clear picture of what marketing does and how its core ideas fit together.',
    outcome: 'Explain how a marketing choice can create value for both an audience and an organization.',
    topics: [
      { title: 'What marketing is', detail: 'Marketing is the work of understanding people, shaping a useful offer, and making its value easy to discover. It includes research, product decisions, communication, delivery, and learning from results.', example: 'A neighborhood repair service asks what customers find confusing, clarifies its service options, and makes booking easier.' },
      { title: 'The marketing mix: 4Ps', detail: 'Product is what is offered; Price is what it costs; Place is how people access it; Promotion is how people hear about it. The four decisions work as a system, so a change in one can affect the others.', example: 'A beginner cooking class might pair a short lesson format (Product) with an accessible fee (Price), a community venue (Place), and a clear local announcement (Promotion).' },
      { title: 'Customer value', detail: 'Value is the audience’s judgment of the useful benefits they receive compared with the money, time, effort, and risk involved. Good marketing makes relevant benefits clear and avoids promises an offer cannot support.', example: 'A simple setup guide can make a software tool feel easier to start, increasing its practical value without changing the tool itself.' },
      { title: 'Marketing funnels', detail: 'A funnel is a useful way to describe stages people may move through: becoming aware, considering options, taking action, and returning. Real journeys are not always linear, and not every person takes every step.', example: 'Someone sees a workshop notice, reads the class details, books a place, then recommends another session to a friend.' },
      { title: 'Basic marketing language', detail: 'An audience is the group a message is intended to help. A channel is where it appears. An offer is the product, service, or idea being presented. A conversion is the specific action a plan is designed to encourage.', example: 'For a free guide, the channel could be a website, the offer is the guide, and a completed download is the conversion.' },
    ],
    exercise: 'Choose a familiar product or service. Write one sentence for each of the 4Ps, then name the audience benefit it is designed to support.',
    question: 'Which choice belongs to the “Place” part of the marketing mix?',
    choices: ['How a person can access or receive the offer', 'The main benefit highlighted in an ad', 'The amount charged for the offer'], answer: 0,
    explanation: 'Place covers availability and delivery: where and how people can get the offer.'
  },
  {
    id: 'audience-research', number: '02', title: 'Audience Research', category: 'Foundations', time: '20 min', level: 'Start here',
    description: 'Learn to replace assumptions with useful questions about the people you want to serve.',
    outcome: 'Draft a focused audience description grounded in needs and evidence.',
    topics: [
      { title: 'Understand a target audience', detail: 'A target audience is a group with a meaningful need or context that an offer can serve. Define it with relevant traits such as goals, situation, behaviors, or constraints rather than relying on broad labels alone.', example: '“People preparing their first home garden who need low-maintenance advice” is more actionable than “everyone who likes plants.”' },
      { title: 'Build useful personas', detail: 'A persona is a concise, evidence-informed summary of a recurring audience pattern. Keep it tied to real research, describe goals and barriers, and label assumptions clearly. It is a planning aid, not a claim that every person in a group is alike.', example: 'A course-planning persona could note that learners have limited evening time and want short, practical lessons—if interviews or survey responses support that pattern.' },
      { title: 'Find needs and pain points', detail: 'Needs are outcomes people want; pain points are obstacles, uncertainty, or costs that make those outcomes harder to reach. Ask about recent behavior and specific moments instead of leading people toward a preferred answer.', example: 'Ask “What was difficult the last time you compared options?” before suggesting which part might have been frustrating.' },
      { title: 'Market research basics', detail: 'Primary research gathers new input through interviews, surveys, observation, or small usability tasks. Secondary research reviews existing, relevant sources. Use more than one method when possible, protect privacy, and note limits in the sample.', example: 'Five short conversations can reveal wording to investigate further, but they cannot establish how common that wording is across a whole market.' },
      { title: 'Competitor analysis', detail: 'Compare alternatives people might choose, including doing nothing or using a workaround. Examine audience, offer, pricing structure, access, proof, and messaging. Look for patterns and open needs rather than copying another organization.', example: 'A comparison table for local classes might reveal that most publish schedules but few explain what a first-time participant should bring.' },
    ],
    exercise: 'Write three neutral interview questions that would help you learn how someone currently solves a problem related to an offer you know.',
    question: 'What makes a persona most useful for marketing planning?',
    choices: ['It gives every audience member the same preferences', 'It replaces the need to speak with people', 'It represents a pattern supported by research and states uncertainty clearly'], answer: 2,
    explanation: 'Personas are practical summaries of evidence. They should not be treated as universal descriptions or substitutes for research.'
  },
  {
    id: 'branding', number: '03', title: 'Branding & Positioning', category: 'Foundations', time: '18 min', level: 'Start here',
    description: 'Shape a clear identity and explain why an offer is relevant to a particular audience.',
    outcome: 'Write a first-draft positioning statement with a specific audience and useful difference.',
    topics: [
      { title: 'Brand identity', detail: 'Brand identity is the set of deliberate signals an organization uses to express what it stands for. It can include a name, visual system, tone, service behaviors, and the ideas repeated in its communication.', example: 'A public library might use welcoming language, clear wayfinding, and consistent visuals to reinforce that beginners are welcome.' },
      { title: 'Brand positioning', detail: 'Positioning describes how an offer should be understood in relation to the audience’s needs and available alternatives. Strong positioning is relevant, believable, and easy to recognize in actual product and service decisions.', example: 'A language class could position itself around small practice groups for people who want regular speaking time.' },
      { title: 'Value propositions', detail: 'A value proposition names the audience, the outcome they can expect, and why the offer is a suitable way to reach it. Keep it specific and support each claim with what the offer truly provides.', example: '“Learn everyday spreadsheet skills through short guided exercises” tells a learner what they can practice and how.' },
      { title: 'Meaningful differentiation', detail: 'Differentiation is a relevant, defensible reason to choose one option over another. It may come from the experience, format, expertise, access, or service model—not only from a slogan or visual style.', example: 'If a help desk offers evening appointments, that access difference matters to people unavailable during the day.' },
      { title: 'Brand consistency', detail: 'Consistency means repeating recognizable ideas and behaviors across touchpoints while adapting the format to each channel. A clear style guide helps many contributors make compatible choices.', example: 'A service can use the same plain-language naming for its plans on its website, in support material, and in appointment reminders.' },
    ],
    exercise: 'Complete this draft: “For [audience] who need [need], [offer] provides [benefit] through [credible difference].” Mark any phrase that still needs evidence.',
    question: 'Which is the strongest basis for a point of differentiation?',
    choices: ['A distinctive claim with no connection to the experience', 'A relevant benefit the offer can consistently deliver', 'A phrase copied from a popular competitor'], answer: 1,
    explanation: 'A useful difference matters to the audience and can be supported by the actual offer.'
  },
  {
    id: 'content', number: '04', title: 'Content Marketing', category: 'Digital channels', time: '19 min', level: 'Build a skill',
    description: 'Plan useful content that serves an audience and supports a clear communication goal.',
    outcome: 'Sketch a small content plan with an audience, purpose, format, and review measure.',
    topics: [
      { title: 'Content strategy', detail: 'A content strategy links audience needs to useful information, suitable formats, distribution, ownership, and review. It helps teams decide what not to create as well as what to publish.', example: 'A home energy advice project could prioritize plain-language guides to common seasonal questions before adding more social posts.' },
      { title: 'Content pillars', detail: 'Content pillars are a small set of recurring themes that organize publishing. Choose themes that overlap audience questions and the organization’s areas of knowledge, then vary the formats within each theme.', example: 'A cooking educator could organize content around techniques, ingredient planning, and kitchen confidence.' },
      { title: 'Content calendars', detail: 'A calendar makes planned content visible by recording the topic, audience, channel, owner, date, and status. Leave room for timely needs and avoid treating a filled calendar as proof that each item is useful.', example: 'A monthly plan might schedule one how-to article, then adapt its key steps into a short visual explainer.' },
      { title: 'Educational and promotional content', detail: 'Educational content helps people understand a topic or complete a task. Promotional content explains an offer and invites a next step. Both can be useful when claims are clear and the content matches the audience’s current need.', example: 'A bicycle shop might publish a tire-care guide and separately share the details of a maintenance appointment service.' },
      { title: 'Measure content performance', detail: 'Choose a measure that fits the content’s job. Reach can indicate discovery; time or completion can suggest attention; clicks or sign-ups can indicate action. Pair numbers with qualitative feedback and interpret them in context.', example: 'For a reference guide, successful searches and reader feedback may be more informative than raw page views alone.' },
    ],
    exercise: 'Choose one content pillar. Plan one helpful item for a beginner: state its question, format, channel, and one signal you would review afterward.',
    question: 'What should guide the choice of a content performance measure?',
    choices: ['Which metric is easiest to make look large', 'A metric chosen before the audience need is understood', 'The job the content is meant to do'], answer: 2,
    explanation: 'A measure is useful when it connects to the content’s intended purpose and the audience action or response.'
  },
  {
    id: 'copywriting', number: '05', title: 'Copywriting', category: 'Digital channels', time: '17 min', level: 'Build a skill',
    description: 'Write concise, audience-aware messages that make a useful next step clear.',
    outcome: 'Improve a short message by aligning its headline, benefit, and call to action.',
    topics: [
      { title: 'Write effective headlines', detail: 'A headline earns attention by making the subject and reader benefit clear. Specific language is easier to assess than vague superlatives. Match the promise to what the content actually delivers.', example: '“A five-step checklist for planning your first balcony garden” sets a clearer expectation than “Gardening made amazing.”' },
      { title: 'Understand audience intent', detail: 'Intent is what a person is trying to learn, compare, or do at a particular moment. A useful message responds to that intent before asking for an action.', example: 'Someone searching “how to choose a bike size” likely needs practical sizing guidance before a broad brand introduction.' },
      { title: 'Calls to action', detail: 'A call to action (CTA) names the next step in direct, concrete language. Reduce ambiguity and ensure the destination follows through on what the CTA promises.', example: '“View the class schedule” tells a reader what will happen more clearly than “Discover more.”' },
      { title: 'Clear marketing messages', detail: 'Lead with the audience-relevant point, use familiar words, and remove details that do not help someone understand or act. Break up dense text and make factual limits visible.', example: '“Book a 20-minute setup call” is easier to picture than “Activate your personalized onboarding journey.”' },
      { title: 'Simple copywriting frameworks', detail: 'Frameworks are prompts for organizing ideas, not formulas that guarantee results. Problem–agitate–solution (PAS) names a problem, explains why it matters, and presents a fitting solution. Before–after–bridge contrasts a current state with a desired one and describes the bridge.', example: 'For a study planner: name missed deadlines, describe the stress of catching up, then show how a weekly planning routine can help.' },
    ],
    exercise: 'Rewrite a generic headline for a real informational page. Name a specific reader benefit, then draft a CTA that describes the next step accurately.',
    question: 'Which CTA is clearest for someone who wants to compare available sessions?',
    choices: ['View session times', 'Start your journey', 'Click here'], answer: 0,
    explanation: '“View session times” makes both the action and its expected result specific.'
  },
  {
    id: 'social', number: '06', title: 'Social Media Marketing', category: 'Digital channels', time: '18 min', level: 'Build a skill',
    description: 'Choose social channels thoughtfully and build a steady, respectful presence.',
    outcome: 'Match a social channel and post format to an audience habit and communication goal.',
    topics: [
      { title: 'Choose platforms with purpose', detail: 'Select platforms based on where an audience already spends attention, which formats fit the message, available team capacity, and accessibility needs. A focused presence is easier to maintain than publishing everywhere.', example: 'A project that teaches through demonstrations might prioritize a video-friendly channel if its intended learners use it.' },
      { title: 'Organic social media', detail: 'Organic publishing uses a platform’s standard features rather than paid placement. It can support discovery, explanation, and ongoing conversation, but distribution is not guaranteed and requires consistent, useful work.', example: 'A free weekly tip can share one practical step and link to a fuller guide.' },
      { title: 'Encourage meaningful engagement', detail: 'Engagement includes responses such as comments, saves, shares, and questions. Invite a relevant response, make participation accessible, and avoid engagement bait that asks for interaction without providing value.', example: 'A teacher might ask which step in a lesson needs a clearer example, then use replies to improve the next edition.' },
      { title: 'Community management', detail: 'Community management is the practice of listening and responding in a consistent, respectful way. Set response expectations, keep private details out of public replies, and define how to handle harmful or off-topic posts.', example: 'A moderator can answer a general question publicly while directing an account-specific issue to an appropriate private support route.' },
      { title: 'Plan social publishing', detail: 'A social plan sets a realistic rhythm, themes, formats, owners, and a process for reviewing comments. Use a calendar as a guide, not a reason to publish something irrelevant or insensitive.', example: 'A small team might plan two posts per week around one recurring educational theme and one community question.' },
    ],
    exercise: 'Pick one audience question and outline a social post that answers it. Decide where it belongs and what useful response you hope to invite.',
    question: 'What is a sensible reason to choose a social platform?',
    choices: ['It is the newest platform available', 'The intended audience uses it and its formats fit the message', 'Every competitor has an account there'], answer: 1,
    explanation: 'Platform choice should reflect audience behavior, content fit, and the capacity to maintain a useful presence.'
  },
  {
    id: 'seo', number: '07', title: 'Search Engine Optimization', category: 'Digital channels', time: '21 min', level: 'Build a skill',
    description: 'Make helpful pages easier to find, understand, and use through search.',
    outcome: 'Outline an intent-matched page with a clear title, useful structure, and accessible links.',
    topics: [
      { title: 'SEO fundamentals', detail: 'Search engine optimization (SEO) improves a site’s ability to be discovered and understood in unpaid search results. Useful content, accessible structure, and reliable technical foundations work together; rankings cannot be guaranteed.', example: 'A local history archive can label its collection pages clearly so both visitors and search systems understand what each contains.' },
      { title: 'Keywords and search intent', detail: 'Keywords are the words people use in searches. Search intent is the need behind them: learning, finding a specific page, comparing options, or taking action. Use research and the actual page purpose to guide language.', example: '“How to prune a rose bush” signals a how-to need; a page should answer the process rather than only list products.' },
      { title: 'On-page SEO', detail: 'On-page work helps readers and search systems understand an individual page. Use a descriptive title, one clear main heading, organized subheadings, readable copy, descriptive links, and useful image text alternatives.', example: 'A page titled “Beginner guide to composting” can use sections for materials, setup, and common troubleshooting.' },
      { title: 'Technical SEO basics', detail: 'Technical foundations include crawlable pages, working links, sensible mobile layouts, secure connections, and performance that supports use. A sitemap can help discovery, while structured page architecture helps people navigate.', example: 'Checking that important guide pages load and can be reached from a clear navigation menu is a practical first review.' },
      { title: 'Optimize content for usefulness', detail: 'Improve a page by answering the intended question clearly, adding accurate detail, linking to relevant resources, and checking for outdated information. Avoid repeating search phrases unnaturally or creating thin pages just to target a term.', example: 'An update to a “packing for a day hike” guide could add a clear checklist and remove advice that no longer fits the season.' },
    ],
    exercise: 'Choose a question someone might search for. Draft a page title, a one-sentence answer, and three descriptive subheadings that meet the likely intent.',
    question: 'What should primarily shape the content of a search-focused page?',
    choices: ['Repeating one keyword as often as possible', 'A promise to reach a specific ranking', 'The searcher’s need and the page’s purpose'], answer: 2,
    explanation: 'SEO starts with a useful, accurate answer to the searcher’s need; ranking outcomes cannot be promised.'
  },
  {
    id: 'email', number: '08', title: 'Email Marketing', category: 'Digital channels', time: '19 min', level: 'Build a skill',
    description: 'Understand how useful, permission-based email communication is planned and assessed.',
    outcome: 'Outline one clear email with a relevant subject, useful body, and measurable next step.',
    topics: [
      { title: 'Email campaign fundamentals', detail: 'A campaign has a defined audience, purpose, message, timing, and next step. Send only to people who have appropriately chosen to receive messages, explain why they are receiving them, and provide a clear way to stop.', example: 'A course update email can explain what is new, who it may help, and where to read the lesson details.' },
      { title: 'Write helpful subject lines', detail: 'A subject line previews the email’s main value accurately and briefly. Avoid misleading urgency, deceptive reply or forwarding cues, and claims the email does not support.', example: '“Three ways to plan next week’s meals” clearly describes a practical newsletter.' },
      { title: 'Structure an email', detail: 'Make the purpose visible early, use short paragraphs, and keep one main action prominent. Ensure the email remains understandable on a small screen and includes accessible link text.', example: 'A workshop email can begin with the date and audience, explain what participants will do, then link to the full schedule.' },
      { title: 'Segmentation concepts', detail: 'Segmentation groups subscribers using relevant, responsibly collected information or stated preferences. Use only data needed for the message, explain choices where appropriate, and avoid sensitive or unfair assumptions.', example: 'Readers may choose between updates about beginner lessons and advanced lessons instead of receiving every announcement.' },
      { title: 'Measure email performance', detail: 'Delivery, bounce, click, unsubscribe, and complaint measures each reveal different things. Open rates can be affected by mail privacy features, so combine multiple indicators and use the campaign goal to guide interpretation.', example: 'For a link-based lesson announcement, clicks and subsequent page use may be more useful than opens alone.' },
    ],
    exercise: 'Draft a subject line, the first two sentences, and one CTA for an email that shares a useful learning resource. Check that the message fulfills its promise.',
    question: 'Which email practice best supports a respectful subscriber relationship?',
    choices: ['Hide the reason someone is receiving a message', 'Send relevant messages to people who chose to receive them and make opting out clear', 'Use a misleading subject line to raise opens'], answer: 1,
    explanation: 'Relevant, permission-based communication and a clear opt-out help people make informed choices.'
  },
  {
    id: 'paid-ads', number: '09', title: 'Paid Advertising', category: 'Digital channels', time: '20 min', level: 'Build a skill',
    description: 'Learn the basic decisions behind paid campaigns, from objectives to responsible measurement.',
    outcome: 'Connect a campaign objective, audience, budget, and measurement plan.',
    topics: [
      { title: 'Paid advertising basics', detail: 'Paid advertising buys distribution for a message on a channel such as search, social, display, or audio. Costs, placement rules, and available controls vary. A paid placement does not guarantee attention or a business outcome.', example: 'A public workshop might pay to show an event notice to people in the surrounding area who are searching for relevant classes.' },
      { title: 'Choose campaign objectives', detail: 'An objective names the result a campaign is designed to support, such as awareness, site visits, inquiries, or purchases. Select one that fits the audience journey and ensure the destination can deliver the expected next step.', example: 'If the goal is registrations, a clear registration page is a more fitting destination than a general home page.' },
      { title: 'Audience targeting concepts', detail: 'Targeting can use context, location, broad interests, or other permitted signals depending on the platform. Use only appropriate data, respect privacy and platform rules, and keep the audience focused enough for the message to be relevant.', example: 'A regional event can focus on its service area instead of paying to reach people who cannot attend.' },
      { title: 'Plan an advertising budget', detail: 'Set a budget based on available resources, campaign duration, objective, and the cost of learning. Define a spending limit and review cadence before launch. Small test budgets can still produce uncertain results.', example: 'A learning plan can allocate a modest, capped amount to compare two message concepts before committing more.' },
      { title: 'Measure a campaign', detail: 'Track the signals closest to the campaign objective: impressions for delivery, clicks for visits, completed actions for conversions, and cost relative to the result. Check measurement setup and landing-page experience before interpreting performance.', example: 'A campaign aimed at appointment requests should verify that the request form works and that completed requests are counted once.' },
    ],
    exercise: 'Imagine promoting a free introductory class. Name the objective, a suitable audience, a reasonable place to send visitors, and one outcome to count.',
    question: 'Before spending on a campaign, what should be clear?',
    choices: ['The objective, audience, destination, budget limit, and measure', 'Only the size of the potential audience', 'A guaranteed return on spend'], answer: 0,
    explanation: 'These decisions make the campaign coherent and help set realistic expectations for what its results can show.'
  },
  {
    id: 'analytics', number: '10', title: 'Marketing Analytics', category: 'Measurement', time: '22 min', level: 'Measure & improve',
    description: 'Use a handful of useful metrics to interpret what is happening and decide what to learn next.',
    outcome: 'Calculate a basic rate and explain what the metric can—and cannot—tell you.',
    topics: [
      { title: 'Choose useful KPIs', detail: 'A key performance indicator (KPI) is a measure selected because it helps assess progress toward a stated objective. Pair outcome measures with supporting signals and define exactly how each is counted.', example: 'For a sign-up goal, completed registrations may be the primary KPI while page visits help explain how people reached it.' },
      { title: 'Conversion rate', detail: 'Conversion rate is the number of completed target actions divided by the relevant number of opportunities, multiplied by 100. Define the action and denominator first so the result is interpretable.', example: 'If 12 of 300 page visits lead to sign-ups, the visit-to-sign-up conversion rate is 4%.' },
      { title: 'Click-through rate (CTR)', detail: 'CTR is clicks divided by impressions, multiplied by 100. It can help compare how often a displayed link or ad receives a click, but it does not show what happens after the click.', example: 'An item with 40 clicks from 2,000 impressions has a 2% CTR.' },
      { title: 'Customer acquisition cost (CAC) and ROAS', detail: 'CAC estimates acquisition spend divided by the number of new customers attributed to that spend. Return on ad spend (ROAS) is attributed revenue divided by advertising spend. Both depend on sound attribution and should not be confused with profit.', example: 'If a campaign costs 500 units and records 1,500 units in attributed revenue, its ROAS is 3:1 before other costs.' },
      { title: 'Interpret performance in context', detail: 'Compare like with like, check sample size and tracking quality, and consider seasonality, audience mix, and changes in the offer. A metric describes a pattern; it does not automatically explain why that pattern occurred.', example: 'Fewer clicks could reflect a different audience, changed placement, a less relevant message, or a measurement issue.' },
      { title: 'A/B testing fundamentals', detail: 'An A/B test compares two versions while changing one meaningful element and keeping other conditions as similar as possible. Decide the primary measure and test duration in advance; small or biased samples can produce misleading differences.', example: 'Compare two subject lines for the same email audience and evaluate one preselected outcome, such as click rate.' },
    ],
    exercise: 'A page receives 800 visits and 32 sign-ups. Calculate the conversion rate, then write one sentence describing what you would inspect before comparing it with another page.',
    question: 'A page receives 800 visits and 32 sign-ups. What is the visit-to-sign-up conversion rate?',
    choices: ['25%', '4%', '40%'], answer: 1,
    explanation: '32 ÷ 800 × 100 = 4%. Always define the event and denominator before comparing rates.'
  },
  {
    id: 'strategy', number: '11', title: 'Marketing Strategy', category: 'Planning', time: '23 min', level: 'Measure & improve',
    description: 'Bring audience insight, objectives, channels, and resources into a practical plan.',
    outcome: 'Draft a one-page plan with a specific objective, audience, channel, budget, and review point.',
    topics: [
      { title: 'Set clear objectives', detail: 'An objective describes a meaningful result and a time frame. It should be specific enough to guide choices, realistic for available resources, and connected to a way of assessing progress.', example: '“Help more first-time learners complete the introductory guide this quarter” is more actionable than “improve awareness.”' },
      { title: 'Choose channels to match the job', detail: 'Choose channels by considering audience habits, message format, journey stage, cost, accessibility, and the ability to maintain each channel. A channel is a means to an outcome, not an objective by itself.', example: 'A detailed comparison may suit a searchable guide, while a local schedule update may fit an opt-in email.' },
      { title: 'Build a basic marketing plan', detail: 'A practical plan records the audience, need, objective, key message, offer, channels, actions, owner, timing, and measure. Keep it small enough to use and specific enough to guide day-to-day work.', example: 'A one-page plan for an introductory class can identify new learners, the confidence barrier, a clear invitation, and a weekly review.' },
      { title: 'Allocate a budget thoughtfully', detail: 'Budget allocation considers the full cost of people, production, tools, media, and learning. Set priorities based on expected contribution and uncertainty, leave room for essential operations, and review actual spending against the plan.', example: 'A team might reserve time for improving its sign-up page before expanding paid distribution to that page.' },
      { title: 'Evaluate and improve the strategy', detail: 'Review progress against the objective at planned intervals. Combine metrics with audience feedback, check whether assumptions still hold, and document what to continue, change, or investigate next. An evaluation should inform a decision, not just report numbers.', example: 'If visitors read a guide but do not take the next step, review whether the action is clear and appropriate before increasing promotion.' },
    ],
    exercise: 'Draft a five-line plan: audience, need, objective, one channel and message, and how and when you will review progress.',
    question: 'What makes a marketing plan useful after it is written?',
    choices: ['It lists as many channels as possible', 'It avoids being updated when conditions change', 'It connects choices to an objective and is reviewed using evidence'], answer: 2,
    explanation: 'A plan guides action, and a regular evidence-based review helps it stay relevant.'
  },
]
