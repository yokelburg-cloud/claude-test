const d = require('docx');
const fs = require('fs');
const nodePath = require('path');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle, AlignmentType, LevelFormat } = d;

const INK = "0C0D0D", TEAL = "056983", GOLD = "CA9F36", GREY = "5B5B5B", RED = "8A1C1C";
const numbering = { config: [{ reference: "bul", levels: [{ level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 460, hanging: 260 } } } }] },
{ reference: "num", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 460, hanging: 260 } } } }] }] };

const P = (t, o = {}) => new Paragraph({ spacing: { after: o.after ?? 160, line: 300 }, children: [new TextRun({ text: t, size: o.size ?? 21, bold: o.bold, italics: o.italics, color: o.color ?? INK, font: "Calibri" })] });
const B = (t) => new Paragraph({ numbering: { reference: "bul", level: 0 }, spacing: { after: 100, line: 300 }, children: [new TextRun({ text: t, size: 21, font: "Calibri" })] });
const N = (t) => new Paragraph({ numbering: { reference: "num", level: 0 }, spacing: { after: 100, line: 300 }, children: [new TextRun({ text: t, size: 21, font: "Calibri" })] });
const H1 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_1, spacing: { before: 340, after: 160 }, children: [new TextRun({ text: t, size: 28, bold: true, color: INK, font: "Calibri" })] });
const H2 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_2, spacing: { before: 260, after: 120 }, children: [new TextRun({ text: t, size: 23, bold: true, color: TEAL, font: "Calibri" })] });
const FLAG = (t) => P("[ " + t + " ]", { bold: true, color: RED });
const MONO = (t) => new Paragraph({ spacing: { after: 60, line: 260 }, shading: { type: ShadingType.CLEAR, fill: "F4F2ED", color: "auto" }, children: [new TextRun({ text: t, size: 18, font: "Consolas", color: INK })] });
const cover = (title, sub) => [
  new Paragraph({ spacing: { before: 1400, after: 60 }, children: [new TextRun({ text: "CITYGATE FINANCIAL PLANNING", size: 20, bold: true, color: GOLD, font: "Calibri", characterSpacing: 60 })] }),
  new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: title, size: 44, bold: true, color: INK, font: "Calibri" })] }),
  new Paragraph({ spacing: { after: 700 }, children: [new TextRun({ text: sub, size: 22, color: GREY, font: "Calibri" })] }),
  new Paragraph({ spacing: { after: 200 }, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: GOLD } }, children: [new TextRun({ text: "", size: 2 })] }),
  P("Prepared by The Wealthy Advisers Club  |  Lead Gen Launchpad  |  Version 0.7", { size: 18, color: GREY }),
  new Paragraph({ pageBreakBefore: true, spacing: { after: 0 }, children: [] })
];
const cell = (t, { b = false, w, sh } = {}) => new TableCell({ width: { size: w, type: WidthType.DXA }, shading: sh ? { type: ShadingType.CLEAR, fill: sh, color: "auto" } : undefined, margins: { top: 90, bottom: 90, left: 130, right: 130 }, children: [new Paragraph({ spacing: { after: 0, line: 280 }, children: [new TextRun({ text: t, size: 19, bold: b, color: b ? "FFFFFF" : INK, font: "Calibri" })] })] });
const table = (cols, head, rows) => new Table({ columnWidths: cols, width: { size: cols.reduce((a, b) => a + b, 0), type: WidthType.DXA },
  rows: [new TableRow({ tableHeader: true, children: head.map((h, i) => cell(h, { b: true, w: cols[i], sh: INK })) }),
  ...rows.map((r, ri) => new TableRow({ children: r.map((c, i) => cell(c, { w: cols[i], sh: ri % 2 ? "F7F5F0" : undefined })) }))] });
const mkdoc = (children) => new Document({ numbering, styles: { default: { document: { run: { font: "Calibri", size: 21 } } } }, sections: [{ properties: { page: { margin: { top: 1200, bottom: 1200, left: 1200, right: 1200 } } }, children }] });
const REG = "Citygate Financial Planning Limited (trading as Citygate Financial Planning) is registered in England and Wales no. 9188423. Registered Office: 80 Coleman St, City of London, London EC2R 5BJ. Authorised and regulated by the Financial Conduct Authority. Citygate Financial Planning Limited is entered on the Financial Services Register under reference 647956.";

const DOCS = {};

// ============ 01 READ ME FIRST ============
DOCS["01 Start Here/01 Read Me First.docx"] = mkdoc([
  ...cover("Read Me First", "What is in this pack, and the order to use it in"),
  H1("Before anything else"),
  P("Your pack was built after the main production run, so unlike other firms on this programme you do not have an earlier version to compare against. Everything here is new and everything here is built from the answers you gave on your intake form on 27 July."),
  P("Two things in that intake could not be resolved without you, and we have not guessed at either. They are listed in file 17, and one of them is a brand colour that is not a valid colour code. Nothing branded should be produced until that is settled."),
  H1("What is in the pack"),
  table([2400, 6600], ["Folder", "What it contains"], [
    ["01 Start Here", "This document, and your Business Profile, which is the block you paste into the AI assistants in folder 08."],
    ["02 Social Media", "A blank 90 day planner, 50 numbered post ideas written for your audience, one finished example post, and a short guide to posting."],
    ["03 Email", "Your 90 day email plan, with full copy for every email."],
    ["04 Scripts", "Twelve complete scripts. Seven conversation scripts and five sixty second video scripts."],
    ["05 Introducers", "Your introducer pack, which is where most of your new business is likely to come from."],
    ["06 Online Presence", "A plain English audit of citygatefp.co.uk with a 30 day plan."],
    ["07 Analytics and Tracking", "A tracking workbook and a setup guide, including how to connect Claude."],
    ["08 AI Assistants", "Four assistant configurations, ready to paste."],
    ["09 Compliance", "Every open item that needs a decision or a document from you."]
  ]),
  H1("The order we would use it in"),
  N("Read this document and file 17, so you know what is outstanding."),
  N("Fill in your Business Profile in file 02. It takes ten minutes and everything in folder 08 depends on it."),
  N("Read the audit in file 10 and do the three things listed for week one."),
  N("Set up tracking using folder 07, before you start posting. Otherwise you cannot tell what worked."),
  N("Set up the four assistants in folder 08."),
  N("Start posting using the planner and the 50 ideas."),
  N("Start the email plan once your permission position is settled."),
  H1("A note on tone"),
  P("You told us that anything overly sales or product focused is not you, and that you would rather support clients through knowledge. Every piece of copy in this pack is written on that basis. Nothing recommends a product, names an investment or implies a return."),
  P("If any of it sounds like someone else, change it. It is your voice and your firm. This is a starting point rather than a script to read out."),
  H1("What this pack is not"),
  P("It is not regulatory advice. Every piece of client facing content should go through whatever review process you already use before it is published. We have supplied your approved wording exactly as you gave it to us and have not altered it."),
  P("It also does not include a website build. That was not part of your package. If the site becomes the thing holding you back, email websites@thewealthyadvisersclub.com and we will look at options.")
]);

// ============ 02 BUSINESS PROFILE ============
DOCS["01 Start Here/02 Your Business Profile.docx"] = mkdoc([
  ...cover("Your Business Profile", "The block you paste into every AI assistant"),
  H1("How to use this"),
  P("Copy everything between the two marker lines below and paste it into any of the four assistants in folder 08 when they ask for your profile. They will then write in your voice, for your clients, with your compliance wording, without you having to explain yourself each time."),
  P("Two fields are marked as needing confirmation. Fill those in before you use it."),
  H1("The profile block"),
  MONO("=== WAC BUSINESS PROFILE ==="),
  MONO("BUSINESS NAME: Citygate Financial Planning Limited"),
  MONO("TRADING AS: Citygate Financial Planning"),
  MONO("LOCATION: 80 Coleman Street, City of London, London EC2R 5BJ"),
  MONO("AREAS COVERED: London and nationwide"),
  MONO("REGULATORY STATUS: Directly authorised. FCA reference 647956."),
  MONO("YEARS OPERATING: Around 11 years"),
  MONO(""),
  MONO("SERVICES: Financial planning, wealth management, tax planning,"),
  MONO("protection, investments, estate planning, pensions, cash flow modelling"),
  MONO("LEAD SERVICE: Financial planning"),
  MONO(""),
  MONO("IDEAL CLIENT: Aged 35 to 50, income above 100k, typically lawyers"),
  MONO("and business owners in London"),
  MONO("THEIR MAIN PROBLEMS: Too much cash sitting in bank accounts, unused"),
  MONO("allowances, and couples struggling to plan finances together"),
  MONO("THEIR QUESTIONS: Am I saving enough? What should I invest in? When"),
  MONO("can I retire? Am I on track? How do I reduce income tax? Could I"),
  MONO("afford a career break or a lower paid role?"),
  MONO(""),
  MONO("TONE: Warm. Educational. Never sales or product focused. We support"),
  MONO("clients through knowledge and holistic planning."),
  MONO("AVOID: Anything that sounds like a product pitch. Any implied return."),
  MONO("Any recommendation. Em dashes. American spelling."),
  MONO(""),
  MONO("BRAND COLOURS: #056983 (primary), #0C0D0D (text), #CA9F36 (accent)"),
  MONO("[CONFIRM: fourth colour listed on intake as #90909, not a valid code]"),
  MONO("BRAND FONT: Aptos"),
  MONO(""),
  MONO("CALL TO ACTION: Schedule a free consultation"),
  MONO("BOOKING LINK: https://meetings-eu1.hubspot.com/guy-skinner/initial-call"),
  MONO("SENDER NAME: [CONFIRM: intake submitted by Miles Mitchell, sender"),
  MONO("listed as Guy Skinner]"),
  MONO("SENDER EMAIL: News@citygatefp.co.uk"),
  MONO("REPLY TO: Plan@citygatefp.co.uk"),
  MONO(""),
  MONO("PLATFORMS: Instagram, Facebook, LinkedIn"),
  MONO("POSTING FREQUENCY: 5 times a week"),
  MONO("CAMERA: Prefer limited camera use"),
  MONO(""),
  MONO("MANDATORY WORDING (use exactly, do not edit):"),
  MONO(REG),
  MONO(""),
  MONO("=== END WAC BUSINESS PROFILE ===")
]);

// ============ 50 POST IDEAS ============
const ideas = [
"The question most people are afraid to ask: am I actually on track?",
"What a first meeting with a financial planner actually involves.",
"Why money sitting in a current account is a decision, not a default.",
"Three allowances that reset every year whether or not you use them.",
"What cash flow modelling is, in one paragraph, without jargon.",
"The difference between a financial adviser and a financial planner.",
"Why we ask what you want the money for before anything else.",
"How much do you actually need to earn to live the life you want?",
"What happens to your pension contributions above the taper threshold.",
"Why couples should do this together and usually do not.",
"The cost of waiting five years to start planning.",
"What we mean when we say holistic planning.",
"A client who thought she could not help her daughter, and could.",
"Why the best financial decision is sometimes to spend the money.",
"What we look at that a pension calculator does not.",
"Retirement is a date to some people and a number to others.",
"The most common mistake we see in high earners.",
"How to tell whether your pension is invested appropriately for you.",
"Why your ISA allowance and your mortgage are the same conversation.",
"What a career break actually costs, and what it does not.",
"Three questions to ask any financial planner before you engage them.",
"Why we do not lead with products.",
"What good advice sounds like when the answer is do nothing.",
"How often should you actually review your plan?",
"What changes when your income crosses six figures.",
"The paperwork nobody enjoys and everybody needs.",
"What happens to your plan when your circumstances change suddenly.",
"Why we talk about your parents' finances too.",
"An honest answer about fees and how we are paid.",
"What eleven years of doing this teaches you about January.",
"The difference between saving and investing, properly explained.",
"Why we ask about your goals before your balances.",
"What clients say they wish they had done sooner.",
"How to think about risk without a questionnaire.",
"The conversation most couples avoid until it is urgent.",
"Estate planning is not only for the very wealthy.",
"What a lawyer's income structure means for pension planning.",
"When paying off the mortgage early is the wrong answer.",
"A short guide to the annual allowance.",
"What a second opinion looks like and why it is free.",
"How we decide whether we are the right firm for someone.",
"Three things worth doing before the end of the tax year.",
"Why financial plans should be boring.",
"What we mean by financial independence.",
"The value of writing down what you actually want.",
"How to talk to your partner about money without an argument.",
"What happens in year two of working with a planner.",
"Why we are finalists for a client outcomes award, in plain terms.",
"A day in the life of a financial planning meeting.",
"The one thing we would tell every 35 year old on a good income."
];
DOCS["02 Social Media/04 50 Post Ideas.docx"] = mkdoc([
  ...cover("50 Post Ideas", "Written for a 35 to 50 year old London professional"),
  H1("How to use these"),
  P("These are starting points, not finished posts. Each one is a subject that your ideal client actually thinks about, drawn from the questions you listed on your intake form."),
  P("Five posts a week is your stated target, so this is roughly ten weeks of material. Take one, write it in your own voice, and use the planner in file 03 to schedule it."),
  P("Keep every one educational. None of these should end with a product. Most should end with a question or with your consultation link."),
  H1("The list"),
  ...ideas.map((t, i) => P((i + 1) + ". " + t, { after: 90 })),
  H1("A note on compliance"),
  P("Several of these touch on tax, pensions and investments. Keep them general and educational and never present them as advice for an individual. If in doubt, run the post through your usual review before it goes out."),
  FLAG("Numbers 39 and 42 reference allowances and tax year timing. Check the current figures before publishing rather than relying on anything written here.")
]);

// ============ SOCIAL MEDIA GUIDE ============
DOCS["02 Social Media/06 Social Media Guide.docx"] = mkdoc([
  ...cover("Social Media Guide", "Five posts a week, without being on camera"),
  H1("The constraint that shapes everything"),
  P("You told us you prefer limited camera use and want to post five times a week across Instagram, Facebook and LinkedIn. Those two facts together rule out the format most advisers default to, which is talking heads."),
  P("That is not a disadvantage. Your audience is lawyers and business owners in London, and written and graphic content performs perfectly well with that group. It is arguably a better fit than a piece to camera would be."),
  H1("The five buckets"),
  P("Rotate through these. One of each per week gives you five posts without repeating yourself."),
  table([2200, 6800], ["Bucket", "What it looks like for you"], [
    ["Educate", "Answer one of the questions from your intake list. No product, no pitch."],
    ["Prove", "An anonymised client outcome, or your Verve Awards finalist place."],
    ["Engage", "A question that invites a reply. What would you do with an unexpected 10k?"],
    ["React", "Something in the news that affects allowances, pensions or tax, explained plainly."],
    ["Convert", "A clear invitation to book a free consultation. One a week, no more."]
  ]),
  H1("What to do on each platform"),
  H2("LinkedIn"),
  P("This is your most important channel. Your ideal client is a lawyer in London and that is where they are. Write in longer form, use the educate bucket most, and post from a personal profile as well as the company page. Personal profiles reach considerably further."),
  H2("Instagram"),
  P("Graphics and short carousels. The example post in file 05 shows the format. Keep text on the image short and put the substance in the caption."),
  H2("Facebook"),
  P("The lowest priority of the three for your audience. Repost what works elsewhere rather than creating separately for it."),
  H1("Practical rules"),
  B("Five hashtags maximum, and only where they are genuinely relevant."),
  B("One call to action per post. More than one and people do neither."),
  B("Never put compliance wording inside an image. It belongs in the caption or bio where it can be read and copied."),
  B("Do not publish anything that names a product, quotes a rate or implies a return."),
  B("Post at the same times each week. Consistency matters more than timing."),
  H1("What to measure"),
  P("Not likes. Track how many people click through to the consultation link, which the workbook in folder 07 is set up to record. Five posts a week that generate two consultations a month is a good result. Fifty likes and no consultations is not.")
]);

// ============ CONVERSATION SCRIPTS ============
DOCS["04 Scripts/08 Conversation Scripts.docx"] = mkdoc([
  ...cover("Conversation Scripts", "Seven scripts for the conversations that matter most"),
  H1("How to use these"),
  P("These are not scripts to read aloud. They are the shape of a conversation that works, with the specific sentences that tend to do the heavy lifting. Say them in your own words."),
  P("Every one is written to your stated tone: warm, educational, never product led. None of them ask for a sale."),
  H1("Script 1: a new enquiry, first call"),
  P("Opening"),
  P("\"Thanks for getting in touch. Before we start, it is worth saying what this call is not. I am not going to recommend anything today and there is nothing to sign. I mostly want to understand where you are and what you are trying to do.\""),
  P("The question that opens everything"),
  P("\"What made you get in touch now rather than six months ago or six months from now?\""),
  P("Then listen. The answer to that question is usually the whole brief."),
  P("Moving into substance"),
  P("\"Can I ask what you want the money to do? Not what you have got, but what it is for. Most people have never been asked that and it is the thing everything else follows from.\""),
  P("Closing the call"),
  P("\"Here is what I would suggest. Let me put together what I think the picture looks like and we will talk it through properly. No cost and no obligation, and if I do not think we are the right firm for you I will say so.\""),
  H1("Script 2: the client with too much cash"),
  P("You told us this is the most common pattern you see."),
  P("\"You have got a decent amount sitting in the current account. Can I ask what it is earmarked for?\""),
  P("If the answer is nothing specific:"),
  P("\"That is completely normal, and it is not carelessness. The decision is genuinely difficult and there is always something more urgent. But money without a job tends to stay where it is for years.\""),
  P("\"So let us give it one. Is it an emergency fund, a house, school fees, or the thing that lets you work less at 55? Once we know that, what to do with it becomes a much easier question.\""),
  H1("Script 3: the couple who cannot plan together"),
  P("\"Would it be worth having your partner on the next call?\""),
  P("If there is hesitation:"),
  P("\"The reason I ask is that most of the plans that do not work are the ones only one person was in the room for. It is not about agreement. It is that you are both going to live with the outcome.\""),
  P("In the joint meeting, ask each of them separately:"),
  P("\"If money were not a constraint, what would the next ten years look like for you?\""),
  P("Let them answer without the other correcting them. The gap between the two answers is usually the actual work."),
  H1("Script 4: the tax question"),
  P("Your intake says clients most want to reduce tax and increase wealth. This is the script for keeping that conversation on the right side of the line."),
  P("\"I can explain how the allowances work and where people commonly leave value on the table. What I cannot do on a first call is tell you what you specifically should do, because I do not know enough about your position yet.\""),
  P("\"What I would say is that most of the value is not clever. It is using what is already available to you properly and consistently.\""),
  P("Never say: this will save you tax, this is the best structure, or anything that quantifies an outcome."),
  H1("Script 5: the referral ask"),
  P("Use this at the end of a review where the client is clearly happy."),
  P("\"Can I ask you something? Most of our new clients come from people we already look after rather than from advertising, and we would rather keep it that way.\""),
  P("\"If someone you know is in a similar position and has nobody sensible to ask, I would be glad to speak to them. No obligation on them at all.\""),
  P("Then stop talking. Do not ask for names. If they offer to make an introduction, let them do it their way."),
  H1("Script 6: the introducer conversation"),
  P("For a first meeting with a solicitor or accountant."),
  P("\"I am not here to ask you for anything today. I mostly want you to know who we are, so that when a client asks you something you cannot answer, you have somewhere to send them.\""),
  P("Address the concern they will not raise:"),
  P("\"The thing people in your position usually worry about, entirely reasonably, is whether we will start giving your client opinions on things that are not ours to give. We do not. Tax compliance stays with you. We stay in our lane.\""),
  P("Close with the mechanics:"),
  P("\"If you do send someone, you will hear back on whether it is progressing. Not their finances, which are theirs, but enough that you are not chasing blind.\""),
  H1("Script 7: the enquiry that went quiet"),
  P("For a call to someone who enquired and never booked."),
  P("\"I am not chasing you. I wanted to check whether something got in the way or whether the timing was simply wrong.\""),
  P("If they say they got busy:"),
  P("\"That is the most common answer and it is a fair one. Can I put something in the diary six weeks out rather than leave it open? If it is still the wrong time then, we will move it again.\""),
  P("If they went elsewhere:"),
  P("\"That is completely fine and I am glad you got it sorted. If it ever stops working, we are here.\"")
]);

// ============ VIDEO SCRIPTS ============
DOCS["04 Scripts/09 Video Scripts.docx"] = mkdoc([
  ...cover("Video Scripts", "Five sixty second scripts, for camera or voiceover"),
  H1("A note before you start"),
  P("You told us you prefer limited camera use. Every one of these works as a voiceover over a simple graphic or a lifestyle shot, which is the format you named on your intake. If you do want to be on camera, they work for that too."),
  P("Each runs to roughly 150 words, which is about sixty seconds at a natural pace. Do not rush them."),
  H1("Video 1: Am I on track?"),
  P("The question I get asked most is also the one people are most nervous about asking. Am I actually on track?"),
  P("Here is what I have noticed after eleven years of answering it. The answer is almost always less frightening than not knowing."),
  P("Sometimes people are further ahead than they thought, because they have been quietly sensible for years and never added it up. Sometimes they are behind, and the changes needed are smaller than they feared."),
  P("What is genuinely damaging is the third option, which is not asking. Because the thing about being behind is that it is much easier to fix at forty than at fifty five."),
  P("You do not need a spreadsheet or a plan to have that conversation. You just need to be willing to find out."),
  P("If you want to know rather than guess, the first conversation is free."),
  H1("Video 2: Money with no job"),
  P("Here is the most common thing I see in people on good incomes. A significant amount of money sitting in a current account, doing nothing, for years."),
  P("It is never carelessness. It is that deciding what to do with it is genuinely difficult, and there is always something more urgent this week."),
  P("So the money sits there. And because it has no job, nothing ever prompts a decision about it."),
  P("The fix is not complicated. It starts with deciding what the money is actually for. An emergency fund. A house. School fees. The thing that lets you work less at fifty five."),
  P("Once money has a job, what to do with it becomes a much simpler question. Before that, every option feels equally arbitrary, which is exactly why nothing gets done."),
  H1("Video 3: The couple conversation"),
  P("Most financial plans that do not work have one thing in common. Only one person was in the room."),
  P("It is completely understandable. One of you is more interested in this than the other, so that person deals with it. But you are both going to live with the outcome."),
  P("The exercise I use is simple. I ask each person separately what the next ten years would look like if money were not a constraint, and I do not let the other one interrupt."),
  P("The answers are rarely identical. That gap is not a problem to be embarrassed about. It is the actual work, and it is much better discovered now than at sixty."),
  P("If you have been putting this conversation off, it goes better with someone else in the room."),
  H1("Video 4: What we do not do"),
  P("Let me tell you what we do not do, because it is probably more useful than a list of services."),
  P("We do not lead with products. If the first thing an adviser shows you is a product, be careful, because the plan should come first and the product should be the last thing you talk about."),
  P("We do not tell you what you want to hear. If the honest answer is that you are spending too much, or that the thing you want is not achievable on your current path, you will hear that."),
  P("And we do not create urgency. There is no deadline at our end and nothing that expires."),
  P("What we do is help you work out what you actually want, and then whether it is possible. Usually it is more possible than people think."),
  H1("Video 5: The client who thought she could not"),
  P("A client came to us at sixty two. Divorced, supporting elderly parents, recovering from a serious illness, and wanting to work less."),
  P("She also wanted to help her daughter with a house deposit and was certain she could not afford to. Her pensions, she thought, were modest."),
  P("We modelled it properly. It turned out she had considerably more flexibility than she believed, and she did not need to keep working nearly as hard as she had assumed."),
  P("She helped her daughter buy a home. She moved to Devon, where she had always wanted to live. And she spent more time with her parents in their final years."),
  P("Nothing about her money changed that week. What changed was that she could finally see it clearly."),
  FLAG("Video 5 is based on the client story you supplied on your intake. Confirm you have permission to use it publicly, even anonymised, before publishing.")
]);

// ============ INTRODUCER PACK ============
DOCS["05 Introducers/10 Introducer Pack.docx"] = mkdoc([
  ...cover("Introducer Pack", "Where most of your next twelve months of business will come from"),
  H1("Why this matters most for you"),
  P("Your ideal client is a lawyer aged between 35 and 50 earning over a hundred thousand in London. That is a precise and valuable audience, and it is also an expensive one to reach with advertising."),
  P("The shortest route to them is the people who already advise them. Other solicitors, accountants, and in your case the firms your existing clients work at."),
  P("There is a second reason. Your intake told us something quietly important: clients come to you for a pension question, and what changes their life is the cash flow modelling, which they never ask for because they do not know it exists. Introducers can explain that in a way an advert cannot."),
  H1("The four groups worth pursuing"),
  table([2600, 6400], ["Group", "Why they work for you"], [
    ["Solicitors", "Your target client is a lawyer. Partners in private client, family and employment practices meet people at exactly the moments money becomes complicated."],
    ["Accountants", "They see the income, the tax position and the business structure. They are asked planning questions constantly and rarely have somewhere to send them."],
    ["Family lawyers", "Divorce is one of the largest financial events in a person's life and one of the least well advised."],
    ["Existing clients' firms", "You already act for lawyers. Their colleagues are your ideal client and your client is your credibility."]
  ]),
  H1("What to send, and when"),
  P("The five email introducer sequence is in your email plan, file 07. This document covers what happens around it."),
  H2("Before the first email"),
  B("Build a list of twenty named people rather than a hundred firms. This channel works on individuals."),
  B("Check whether any of your existing clients work at, or with, any of them. A warm introduction beats twenty cold emails."),
  B("Decide who owns each relationship internally so nobody gets contacted twice."),
  H2("After a reply"),
  P("Get in front of them. The email sequence exists to earn a conversation, not to replace one. Use script 6 in file 08 for that meeting."),
  H2("After the meeting"),
  B("Send your booking link directly so they can pass it on without going through you."),
  B("Agree what they will hear back when they refer someone. This is the single most common reason introducer relationships quietly stop."),
  B("Diarise a check in for six weeks, whether or not anything has come through."),
  H1("What to say when they ask what you charge"),
  P("They will ask, because they are protecting their client. Be straightforward:"),
  P("\"The first conversation is free and carries no obligation. If we go further, I will set out exactly what it costs before anyone commits to anything. Your client will never get a surprise invoice from us.\""),
  H1("What not to do"),
  B("Do not ask an introducer to pass you names and contact details without their client's knowledge. Ask them to pass your details to the client instead."),
  B("Do not offer or accept a fee for referrals without checking the regulatory position first."),
  B("Do not chase weekly. This audience is slow and chasing reads as desperate."),
  B("Do not send anything that reads as a product pitch. It will end the relationship before it starts."),
  H1("How to tell whether it is working"),
  P("Not by referrals in the first month. Judge it on conversations booked in the first quarter and referrals in the second. Introducer relationships are built over quarters, and the firms that give up in week six are the reason there is room for you.")
]);

// ============ ANALYTICS SETUP GUIDE ============
DOCS["07 Analytics and Tracking/12 Analytics Setup Guide.docx"] = mkdoc([
  ...cover("Analytics and Tracking Setup", "Because nothing in this pack can be judged without it"),
  H1("Start here"),
  P("When we reviewed citygatefp.co.uk we could not find Google Analytics or a tag manager anywhere on the site. That means you currently have a HubSpot consultation link as your main call to action and no way of knowing whether anyone reaches it."),
  P("Everything else in this pack, the posts, the emails, the introducer work, produces results you will not be able to see until this is fixed. So do this first."),
  H1("Step 1: install Google Analytics"),
  N("Go to analytics.google.com and sign in with a business Google account, not a personal one."),
  N("Create a property for citygatefp.co.uk. Set the reporting time zone to United Kingdom and the currency to Pounds Sterling."),
  N("Choose Web as the platform and enter your site address."),
  N("Copy the measurement ID, which looks like G followed by ten characters."),
  N("Give that ID to whoever maintains your website and ask them to install it on every page. If you use WordPress, a plugin will do it."),
  N("Wait 24 hours, then check the Realtime report while loading your own site. If you appear, it is working."),
  P("Record the measurement ID in the workbook in file 12, on the Connections tab. Do not mark it as connected until you have seen yourself in the Realtime report."),
  H1("Step 2: track the consultation booking"),
  P("This is the number that matters. Not visitors, not time on page. How many people click through to book."),
  N("In Google Analytics, go to Admin, then Events, then Create event."),
  N("Create an event that fires when someone clicks a link containing meetings-eu1.hubspot.com."),
  N("Mark that event as a key event, which is what conversions are now called."),
  N("Check it after a week against your actual HubSpot bookings. The two numbers will not match exactly, because some people book without clicking from the site, but they should move together."),
  H1("Step 3: UTM tags on everything you share"),
  P("A UTM tag is text added to the end of a link that tells analytics where the visitor came from. Without them, everything from social media appears as one undifferentiated lump."),
  P("Use this format, changing only the last part:"),
  MONO("https://citygatefp.co.uk/?utm_source=linkedin&utm_medium=social&utm_campaign=educate"),
  P("Keep it simple and keep it consistent. The Channels and UTMs tab in file 12 has the exact tags to use for each platform. If two people write tags differently, the data becomes useless, so agree them once."),
  H1("Step 4: HubSpot"),
  P("You already use HubSpot, which does more than most firms realise."),
  B("Check that every booking records where the contact came from."),
  B("Set up a simple lifecycle so you can tell an enquiry from a consultation from a client."),
  B("Make sure marketing consent is recorded against each contact. Your intake marked your permission basis as unsure, and this is where the answer will live."),
  H1("Step 5: connect Claude, if you want the reporting done for you"),
  P("This is optional and it saves a great deal of time each month."),
  N("Open Claude in a browser and sign in."),
  N("Go to Settings, then Connectors."),
  N("Add the connectors you want. Google Drive and Google Analytics are the two most useful here."),
  N("Authorise each one with the same account you used to set up analytics."),
  N("Then ask it plainly. For example: pull last month's traffic by source, tell me how many people clicked the consultation link, and compare it to the month before."),
  P("Treat what comes back as a draft rather than a finished report. Check the numbers against the source before you act on them."),
  H1("What to look at each month"),
  P("Fill in the Monthly Dashboard tab in file 12 on the first working day of each month. Five minutes, four numbers: visitors, consultation link clicks, consultations booked, and new clients."),
  P("The only ratio that matters is clicks to consultations booked. If traffic rises and that ratio falls, the traffic is the wrong traffic."),
  H1("Verify before you trust"),
  P("The workbook has a Verification Log tab for a reason. Nothing should be marked as connected until you have personally seen data arrive. Half the tracking setups we review are recorded as working and are not.")
]);

// ============ SETUP CHECKS ============
DOCS["09 Compliance/17 Setup Checks and Open Items.docx"] = mkdoc([
  ...cover("Setup Checks and Open Items", "Everything we would not guess at"),
  H1("Why this document exists"),
  P("Where your intake left something open, we have left it visibly open rather than filling it in. Inventing a colour code is a small error. Inventing regulatory wording is a serious one. The principle is the same either way, so we apply it consistently."),
  P("Each item below needs a decision or a document from you. Nothing branded or client facing should be published until the items marked as blocking are closed."),
  H1("Blocking items"),
  H2("1. Brand colour"),
  P("Your intake lists four colours: #056983, #0C0D0D, #90909 and #CA9F36. The third is five characters where a hex code needs six, so it is not a valid colour. It is most likely #909090, a mid grey, or #090909, a near black. We have used the other three throughout this pack and left the fourth out entirely."),
  P("Confirm which it should be and it will be applied everywhere."),
  H2("2. Sender identity"),
  P("Your intake was submitted by Miles Mitchell. The sender name given is Guy Skinner, the sender address is News@citygatefp.co.uk, the reply address is Plan@citygatefp.co.uk, and the booking link is Guy's personal HubSpot calendar."),
  P("Confirm whose name the emails go out under and who monitors replies. The email plan is written in Guy's voice on the basis that his is the booking link."),
  H2("3. Email permission basis"),
  P("Marked as unsure on your intake. Nothing should go to a client or contact list until you know which contacts have agreed to marketing email and which have not. HubSpot will hold this once it is recorded properly."),
  P("The introducer sequence in your email plan is business to business and sits on a different footing, so it can run first."),
  H1("Non blocking, but worth resolving"),
  H2("4. Logo file"),
  P("The file supplied was a JPG intended for a Moneyinfo footer. It is not high enough resolution for print or for social graphics. We need a transparent PNG or an SVG."),
  H2("5. Client story permission"),
  P("The client story on your intake is the strongest piece of proof in your pack and it appears in video script 5 and in the post ideas. Confirm you have permission to use it publicly, even anonymised, before it is published."),
  H2("6. Analytics"),
  P("No analytics or tag manager was found on your site. File 13 explains how to fix it. Until it is done, nothing in this pack can be measured."),
  H2("7. Award reference"),
  P("Your intake describes you as a current finalist for Best Client Outcomes at the Verve Awards 2026. If the result is announced during this campaign, the wording in your posts and emails will need updating either way."),
  H1("What we have used as given"),
  P("Your approved regulatory wording was supplied in full, including your complaints procedure and the Financial Ombudsman details. We have used it exactly as you wrote it and have not edited it. It appears at the foot of your email plan and in your business profile."),
  P(REG, { size: 18 })
]);

(async () => {
  for (const [path, doc] of Object.entries(DOCS)) {
    const full = nodePath.join(__dirname, '..', '..', 'out', 'citygate', path);
    fs.mkdirSync(full.substring(0, full.lastIndexOf('/')), { recursive: true });
    fs.writeFileSync(full, await Packer.toBuffer(doc));
  }
  console.log('docs written:', Object.keys(DOCS).length);
})();
