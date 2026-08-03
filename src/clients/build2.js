const d = require('docx');
const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle, AlignmentType, LevelFormat } = d;

const INK = "0F0F0F", GREY = "5B5B5B", RED = "8A1C1C";
const { buildHowTo, howNumbering } = require('../howto');
const numbering = { config: [{ reference: "bul", levels: [{ level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 460, hanging: 260 } } } }] }, howNumbering] };

const P = (t, o = {}) => new Paragraph({ spacing: { after: o.after ?? 160, line: 300 }, children: [new TextRun({ text: t, size: o.size ?? 21, bold: o.bold, italics: o.italics, color: o.color ?? INK, font: "Calibri" })] });
const B = (t) => new Paragraph({ numbering: { reference: "bul", level: 0 }, spacing: { after: 100, line: 300 }, children: [new TextRun({ text: t, size: 21, font: "Calibri" })] });
const H1 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_1, spacing: { before: 340, after: 160 }, children: [new TextRun({ text: t, size: 28, bold: true, color: INK, font: "Calibri" })] });
const H2 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_2, spacing: { before: 260, after: 120 }, children: [new TextRun({ text: t, size: 23, bold: true, color: INK, font: "Calibri" })] });
const SUBJ = (s, p) => [new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: "Subject: " + s, size: 21, bold: true, font: "Calibri" })] }), new Paragraph({ spacing: { after: 140 }, children: [new TextRun({ text: "Preview: " + p, size: 19, color: GREY, font: "Calibri" })] })];

const cell = (t, { b = false, w, sh } = {}) => new TableCell({
  width: { size: w, type: WidthType.DXA }, shading: sh ? { type: ShadingType.CLEAR, fill: sh, color: "auto" } : undefined,
  margins: { top: 90, bottom: 90, left: 130, right: 130 },
  children: [new Paragraph({ spacing: { after: 0, line: 280 }, children: [new TextRun({ text: t, size: 19, bold: b, color: b ? "FFFFFF" : INK, font: "Calibri" })] })]
});
const table = (cols, head, rows) => new Table({
  columnWidths: cols, width: { size: cols.reduce((a, b) => a + b, 0), type: WidthType.DXA },
  rows: [new TableRow({ tableHeader: true, children: head.map((h, i) => cell(h, { b: true, w: cols[i], sh: INK })) }),
  ...rows.map((r, ri) => new TableRow({ children: r.map((c, i) => cell(c, { w: cols[i], sh: ri % 2 ? "F7F5F0" : undefined })) }))]
});
const cover = (client, gold, title, sub) => [
  new Paragraph({ spacing: { before: 1400, after: 60 }, children: [new TextRun({ text: client.toUpperCase(), size: 20, bold: true, color: gold, font: "Calibri", characterSpacing: 60 })] }),
  new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: title, size: 46, bold: true, color: INK, font: "Calibri" })] }),
  new Paragraph({ spacing: { after: 700 }, children: [new TextRun({ text: sub, size: 22, color: GREY, font: "Calibri" })] }),
  new Paragraph({ spacing: { after: 200 }, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: gold } }, children: [new TextRun({ text: "", size: 2 })] }),
  P("Prepared by The Wealthy Advisers Club  |  Lead Gen Launchpad  |  Version 0.7", { size: 18, color: GREY }),
  new Paragraph({ pageBreakBefore: true, spacing: { after: 0 }, children: [] })
];
const doc = (children) => new Document({ numbering, styles: { default: { document: { run: { font: "Calibri", size: 21 } } } }, sections: [{ properties: { page: { margin: { top: 1200, bottom: 1200, left: 1200, right: 1200 } } }, children }] });
const WEB = () => [H1("If the website side is the sticking point"),
  P("If you would rather not do the site work yourself, or you are struggling to get amendments made by whoever built it, email websites@thewealthyadvisersclub.com and we will look at adding a site or taking the amendments off your hands. It is not part of your current package, but it is worth a conversation if the site is what is holding the rest back.")];

// ===================== LIFETIME HOME FINANCE =====================
const LT = "EF7A30";
const ltAudit = doc([
  ...cover("Lifetime Home Finance", LT, "Your Online Presence", "A plain-English review of lifetime-er.co.uk and the move to Lifetime Home Finance"),
  H1("What we found"),
  P("We looked at lifetime-er.co.uk as if we were a 68 year old homeowner in Leeds who had been told to look into equity release and did not really want to. It is a good site. It is written in plain language, the strapline does its job, and the structured data behind it is properly built, which is more than most brokers manage. Fifteen years of specialising shows."),
  P("The problem is not the site. It is that you are about to leave it behind."),
  P("You have told us you are moving everything to Lifetime Home Finance, and you have registered lifetime-hf.co.uk. That domain currently resolves to a blank page. So right now, anyone who hears the new name and searches for it finds nothing, while everything you have built sits under a name you are stepping away from. That gap is the single most important thing on this list, and it gets worse the longer both names are in circulation."),
  P("The second thing is narrower than it sounds. Your current site is built entirely around equity release, which was right when equity release was the whole business. Under the Home Finance name you are also selling mortgages, life cover and critical illness. Nothing on the site tells anyone that. A client who trusts you with a lifetime mortgage has no way of knowing they could also come to you for protection, and that is the cheapest new business available to you."),
  H1("The eight areas, scored"),
  table([1900, 700, 3200, 3200], ["Area", "Score", "Why", "The one fix"], [
    ["Brand transition", "2 / 10", "lifetime-hf.co.uk is registered and live but blank. Both names are now in circulation with nothing joining them.", "Get a holding page on the new domain this week, then plan the full move with a proper redirect."],
    ["Website quality", "8 / 10", "Around 5,700 words, plain English, correct UK language setting, and well structured. Genuinely good.", "Keep it. The rebuild should carry this over rather than start again."],
    ["Service coverage", "3 / 10", "The site sells equity release and nothing else. Mortgages, life and critical illness are invisible.", "A page each for mortgages and protection, written for the same audience."],
    ["Technical basics", "8 / 10", "Analytics is installed, language is set correctly, and schema markup is properly implemented.", "Carry the schema across to the new site rather than rebuilding it from scratch."],
    ["Local and search", "6 / 10", "Organisation and contact schema are in place. Search priorities you named are equity release, mortgages, and life and critical illness.", "The two new service pages are what will move mortgages and protection in search."],
    ["Proof and trust", "6 / 10", "Five star Google score, two national awards and Equity Release Council membership. Some of this is on the site, not all of it.", "Put the awards and the Council membership where a nervous 68 year old sees them first."],
    ["Social footprint", "4 / 10", "Facebook, LinkedIn and YouTube exist. You told us you plan to post daily but prefer limited camera use.", "Lean on written and graphic posts. Daily is achievable without being on camera."],
    ["Compliance presentation", "7 / 10", "You supplied full approved wording including the fee and the product risk warnings, which most firms do not.", "Make sure every piece of new content carries it, including the new domain."]
  ]),
  H1("Three things to do this week"),
  B("Put a holding page on lifetime-hf.co.uk with your name, what you do, and a way to enquire. Blank is worse than basic."),
  B("Decide the transition date and who owns it. Your web developer needs to know the redirect plan before either site changes."),
  B("Confirm with your compliance route whether the approved wording you supplied covers the Lifetime Home Finance trading name as well as Lifetime Equity Release Ltd."),
  H1("The next 30 days"),
  H2("Week 1"), B("Holding page live on the new domain."), B("Transition plan agreed with your developer, including redirects from every existing page."),
  H2("Week 2"), B("Draft the mortgages page and the protection page."), B("Confirm the approved wording covers the trading name."),
  H2("Week 3"), B("Awards, Google score and Equity Release Council membership moved higher up the home page."), B("Start posting to Facebook and LinkedIn using the planner in this pack."),
  H2("Week 4"), B("Review search traffic before the switch so you have a baseline to compare against afterwards."), B("Agree the date the new name goes live everywhere at once, including email signatures and social profiles."),
  ...buildHowTo("holding page schema structured data permission basis Google Business review"),
  ...WEB(),
  H1("Setup checks still open"),
  P("These need a decision or a document from your side before the relevant work can finish."),
  B("Approved wording for the trading name. You supplied approved wording for Lifetime Equity Release Ltd, FCA reference 936736. We have used it as given. Whether it covers Lifetime Home Finance as a trading style is a question for your compliance route, not for us."),
  B("Privacy notice. Your website brief says it is being updated. We need the final version before any enquiry form goes live."),
  B("Hosting and platform. You asked to discuss this. Nothing can be built or moved until we know who holds the hosting and what the site is built on."),
  B("Imagery. You asked us to recommend and obtain approval. We will propose a direction once the brand transition date is fixed."),
  B("Email permission basis. You do not currently email and the basis is unknown. See the email plan in this pack, which is built around that.")
]);

const ltEmail = doc([
  ...cover("Lifetime Home Finance", LT, "Your 90 Day Email Plan", "Equity release first, referral partners first of all"),
  H1("Why this plan looks different"),
  P("Two things shaped this. You told us equity release is the service to promote first, so that is where it leads rather than the general mortgage content a plan like this usually starts with. And you told us you do not currently email at all, and you are not sure what permission basis your existing contacts sit on."),
  P("That second point matters more than it sounds. Emailing consumers who have not agreed to hear from you is a problem, and equity release clients are exactly the audience where getting that wrong is most damaging. So this plan does not start with your client list."),
  P("It starts with referral partners, which is business to business, sits on a different footing, and is the thing you told us you want to build. Solicitors, independent financial advisers, care advisers and accountants all meet people who need what you do and have nobody sensible to send them to."),
  P("The consumer sequences are here too, ready to run, but they run second and only once the permission question is answered."),
  H1("Before you send anything"),
  B("Establish your permission basis. Work out which of your existing contacts have agreed to marketing emails and which have not. Until that is done, only the referral partner sequences should run."),
  B("Your approved wording, including the fixed arrangement fee and the product risk warnings, must appear on every consumer email. It is reproduced at the end of this document exactly as you supplied it."),
  B("Every email needs a working unsubscribe. Finova Mortgage Keeper may not be the right tool for this. Worth checking before you start."),
  B("Do not use case studies with identifiable client detail without written permission from that client."),
  H1("Sequence one: solicitors, IFAs and care advisers"),
  P("Weekly, five emails. Stop the sequence the moment someone replies."),
  H2("Email 1  |  Week 1"), ...SUBJ("The clients you cannot help", "A specialist introduction, no pitch"),
  P("Hi [first name],"),
  P("I am Peter Huckerby, co-founder of Lifetime Home Finance in Leeds. My business partner and I have specialised in later life lending for fifteen years."),
  P("I am writing because you almost certainly meet people we are built for, and they are easy to miss. The client who is asset rich and cash poor. The one with an interest only mortgage and no repayment vehicle. The one whose repayment mortgage stopped being affordable the day they retired."),
  P("We are not dabblers in this. We sit on an Equity Release Council adviser forum, we have won best adviser at two national awards, and we only charge if we successfully release equity, so a conversation costs your client nothing."),
  P("Would a short call be useful?"),
  P("Peter"),
  H2("Email 2  |  Week 2"), ...SUBJ("What good later life advice actually involves", "Including when the answer is no"),
  P("Hi [first name],"),
  P("Following on from last week."),
  P("A fair share of the enquiries we take end with us telling someone not to do it. Downsizing is better for some people. Savings are better for others. Sometimes doing nothing is the right answer."),
  P("That matters if you are thinking about who to refer to. You are lending your reputation to whoever you send someone to, and you want the person who will say no when no is right."),
  P("Happy to talk it through whenever suits."),
  P("Peter"),
  H2("Email 3  |  Week 3"), ...SUBJ("The inheritance question", "The one that stops most conversations"),
  P("Hi [first name],"),
  P("The objection we hear most is about children and inheritance. It is usually the reason a client does not go ahead, and it is usually based on how these products worked twenty years ago rather than how they work now."),
  P("We tend to bring the family into the conversation early rather than leave it as something discovered later. It makes for slower cases and much better outcomes."),
  P("If you have a client stuck on exactly that, I am happy to speak to them."),
  P("Peter"),
  H2("Email 4  |  Week 4"), ...SUBJ("How a referral works with us", "Short version"),
  P("Hi [first name],"),
  P("In case it helps, this is what happens when you send someone our way."),
  P("You give them our details, or you ask whether they are happy for us to call. Advice is by phone or video, so wherever they are in the UK is fine. We keep you posted on progress without sharing anything about their finances. There is no fee to you and no obligation on them."),
  P("If that sounds workable, I would be glad to be on your list."),
  P("Peter"),
  H2("Email 5  |  Week 5"), ...SUBJ("Last one from me", "Leaving my details with you"),
  P("Hi [first name],"),
  P("I will stop there rather than fill your inbox."),
  P("If a later life lending question ever lands with you and you would rather hand it to a specialist than a generalist, my details are below. That offer does not expire."),
  P("All the best,"),
  P("Peter"),
  H1("Sequence two: consumer enquirers, once permission is confirmed"),
  P("For people who have enquired and agreed to hear from you. Do not run this against your general client list until the permission question is settled."),
  H2("Email 1  |  Day 0"), ...SUBJ("Your enquiry, and what happens next", "No pressure, no sales call"),
  P("Hi [first name],"),
  P("Thank you for getting in touch. Before anything else, here is what will not happen. Nobody will pressure you, nothing is decided today, and if this turns out to be the wrong thing for you we will say so."),
  P("What happens next is a conversation, by phone or video, at a time that suits. It usually takes under an hour."),
  P("Peter"),
  H2("Email 2  |  Day 4"), ...SUBJ("What it actually costs", "The bit nobody explains properly"),
  P("Hi [first name],"),
  P("The question everyone wants to ask and few do: what does this cost over time?"),
  P("Interest rolls up rather than being paid monthly, so the amount owed grows. How fast depends on the rate and how long the plan runs. Modern plans come with protections that did not exist years ago, and we will show you the numbers for your own situation rather than a general example."),
  P("Your personalised illustration is the document that answers this properly. Ask us for it whenever you are ready."),
  P("Peter"),
  H2("Email 3  |  Day 10"), ...SUBJ("What about the children?", "The conversation worth having early"),
  P("Hi [first name],"),
  P("Most people worry about what this means for what they leave behind."),
  P("Our view is that the conversation goes better when family are involved from the start rather than told afterwards. We are happy to be on that call if it helps."),
  P("Peter"),
  H2("Email 4  |  Day 18"), ...SUBJ("The alternatives", "Including doing nothing"),
  P("Hi [first name],"),
  P("Equity release is not the only route, and it is not always the right one. Downsizing, savings, a standard later life mortgage or simply waiting can all be better answers depending on your circumstances."),
  P("We will go through all of them with you. If one of the others suits you better, that is what we will tell you."),
  P("Peter"),
  H2("Email 5  |  Day 30"), ...SUBJ("Whenever you are ready", "No rush from us"),
  P("Hi [first name],"),
  P("We have not heard back, which is completely fine. These decisions take as long as they take."),
  P("When you are ready, we are here. Nothing has changed and there is no deadline at our end."),
  P("Peter"),
  H1("After the sequences"),
  P("Everyone moves to a monthly email. For referral partners, make it genuinely useful: a change in the later life lending market, something from the Equity Release Council, a note on what you are seeing. For consumers, keep it gentle and educational. The aim is to still be the name they remember in eight months, because in this market that is usually how long it takes."),
  H1("The footer every consumer email needs"),
  P("This is your approved wording exactly as you supplied it. Do not edit it. Confirm with your compliance route that it also covers the Lifetime Home Finance trading name before the rebrand goes live."),
  P("Lifetime Equity Release Limited is directly authorised and regulated by the Financial Conduct Authority (FCA), FCA reference number 936736. You can check our details and regulatory permissions via the Financial Services Register or by contacting the FCA on 0800 111 6768. We charge a fixed arrangement fee of \u00a31,495 on completion if you wish to progress with an application for a later life mortgage or equity release product. These products will be secured against your property. In order to understand the features and risks, please ask for a personalised illustration. If you have an existing mortgage, this will need to be repaid. Any of these plans will need to be repaid when the last survivor dies, leaves the property, or enters long-term care. These products can affect any inheritance you leave and can affect entitlement to means tested benefits now or in the future.", { size: 18 }),
  P("[ CONFIRM: does this wording cover the Lifetime Home Finance trading name? ]", { bold: true, color: RED }),
  P("Current enquiry link: https://lifetime-er.co.uk/contact/ . This is the route supplied on your intake and it is the live one today. It will need replacing once the move to Lifetime Home Finance goes ahead.", { size: 18, color: GREY })
]);

// ===================== MORTGAGE FIXER =====================
const MF = "EF4A44";
const mfAudit = doc([
  ...cover("Mortgage Fixer", MF, "Your Online Presence", "A plain-English review of mortgagefixer.co.uk"),
  H1("What we found"),
  P("We looked at mortgagefixer.co.uk as if we were a limited company director who had just been turned down by a high street lender and was searching for someone who understood accounts."),
  P("The positioning is the strongest we have seen on this programme. Two lead advisers with accounting qualifications before mortgage qualifications, trusted by accountants nationwide, a \u00a32.2m case placed for a client whose business showed a loss. That is a genuine moat and almost nobody else can claim it."),
  P("Your website does not say any of it. The main heading on your home page is 'Unlocking Potential, Together', which could belong to a recruitment agency or a leisure centre. Someone arriving from a search for company director mortgages has no way of knowing they have found the right firm."),
  P("The bigger problem is that you cannot measure any of this. We could not find Google Analytics or a tag manager on the site. You have a booking link, a CRM and a paid programme running, and no way to tell what is working. That is the first fix."),
  P("Two more things. Your site language is set to US English, which is a two minute change. And we could not find any Financial Conduct Authority reference on the home page. It may well be elsewhere on the site, but it should be findable from the home page and it was not."),
  H1("The eight areas, scored"),
  table([1900, 700, 3200, 3200], ["Area", "Score", "Why", "The one fix"], [
    ["Positioning on site", "3 / 10", "Genuinely distinctive expertise, invisible on the page. The main heading says nothing about complex income.", "Rewrite the home page heading to name who you are for. 'Mortgages for company directors, contractors and the self employed' beats anything abstract."],
    ["Measurement", "1 / 10", "No analytics or tag manager found on the site. You cannot see what your booking link is doing.", "Install Google Analytics this week. Nothing else on this list can be judged without it."],
    ["Booking route", "7 / 10", "You have a working booking widget on your CRM, which puts you ahead of most.", "Put it above the fold on the home page, not just on a contact page."],
    ["Technical basics", "5 / 10", "Around 3,600 words and the site loads properly. Language is set to US English.", "Switch the site language to en-GB."],
    ["Search visibility", "3 / 10", "Your named priorities are company director mortgages and one year trading mortgages. No structured data found on the site.", "One page per niche, each written for the exact search term."],
    ["Compliance presentation", "3 / 10", "We could not find an FCA reference or firm details on the home page.", "Make the regulatory footer visible on every page, once the network confirms the wording."],
    ["Social footprint", "6 / 10", "TikTok and Instagram are active under a personal handle and a bad credit video performed well. You are comfortable on camera, which is a real asset.", "Do more of what already worked. One video a week on a single complex income scenario."],
    ["Proof and trust", "5 / 10", "The \u00a32.2m case and the accountant relationships are strong proof and are not doing any work on the site.", "Put the case study, anonymised, on the home page."]
  ]),
  H1("Three things to do this week"),
  B("Install analytics. Everything else is guesswork until this exists."),
  B("Rewrite the home page heading so it names your client. Abstract straplines cost you the people who searched for exactly what you do."),
  B("Get the approved regulatory wording from Ingard and put it in the site footer."),
  H1("The next 30 days"),
  H2("Week 1"), B("Analytics installed and the booking link tracked as a conversion."), B("Home page heading rewritten."),
  H2("Week 2"), B("Regulatory footer live on every page once Ingard confirms the wording."), B("Site language switched to en-GB."),
  H2("Week 3"), B("A page each for company director mortgages and one year trading mortgages."), B("The \u00a32.2m case study, anonymised, on the home page."),
  H2("Week 4"), B("One complex income video a week, following the format that already worked for you."), B("Check analytics for how many people reached the booking widget and how many booked."),
  ...buildHowTo("analytics site language en-GB schema booking link review permission basis"),
  ...WEB(),
  H1("Setup checks still open"),
  B("Legal entity. Your main intake says Clark Mortgages Ltd and your website brief says Ingard Financial Ltd. We have gone with the website brief as the later submission, but this must be confirmed before anything regulated is published."),
  B("Approved regulatory wording. Your website brief said this was for discussion. Nothing regulated should go live until Ingard's head of network confirms it."),
  B("Privacy and consent wording. Marked as to be supplied on your brief."),
  B("Brand fonts. Your intake said not sure. One heading font and one body font and we will apply them throughout."),
  B("Sender identity. Your intake was submitted by Sam and names Lewis as the sender. Confirm which name the emails go out under.")
]);

const mfEmail = doc([
  ...cover("Mortgage Fixer", MF, "Your 90 Day Email Plan", "Complex income first, accountants at the centre"),
  H1("Why this plan looks different"),
  P("You told us the service to lead with is limited company directors, contractors and foreign nationals. Not mortgages in general. So this plan does not open with first time buyer content or a generic remortgage review, because neither speaks to the person you actually want."),
  P("It also stays out of the way of your newsletter. You already have a copywriter handling that and automation being built, so duplicating it would confuse your list and annoy your copywriter. What follows sits alongside it: an accountant introducer sequence, and a nurture sequence for people who enquire and do not convert straight away."),
  P("Accountants are the centre of this. You are already trusted by them, both lead advisers hold accounting qualifications, and an accountant is in the room at the exact moment a company director realises their tax efficient accounts are about to cost them a mortgage. That is the highest value introducer relationship available to you and it is worth more than any amount of cold traffic."),
  H1("Before you send anything"),
  B("Confirm the legal entity and get the approved wording from Ingard. Nothing goes out until both are settled."),
  B("Confirm whether these send as Sam or Lewis. Your intake names both."),
  B("Check with your copywriter so these sequences and the newsletter are not landing on the same people in the same week."),
  B("Your list is opted in with unsubscribe through the CRM, which is the right footing. Keep it that way."),
  H1("Sequence one: accountants"),
  P("Weekly, five emails. Stop the moment someone replies."),
  H2("Email 1  |  Week 1"), ...SUBJ("The mortgage problem you create for your clients", "Said with affection"),
  P("Hi [first name],"),
  P("You do your job properly, the client's net profit comes down, and their tax bill comes down with it. Then they try to buy a house and a lender looks at the same accounts and says no."),
  P("We are a mortgage brokerage built specifically for that problem. Both of our lead advisers took accounting qualifications before mortgage qualifications, which is why accountants tend to be the ones who send us work."),
  P("Not asking for anything today. Just worth knowing we exist."),
  P("[Sender name]"),
  H2("Email 2  |  Week 2"), ...SUBJ("A director whose business made a loss", "And still borrowed \u00a32.2m"),
  P("Hi [first name],"),
  P("A real one. Owner managed business, most recent year showed a net loss, client wanted a substantial purchase."),
  P("Placed at \u00a32.2m. It took the right lender, the right presentation of the figures, and a willingness to spend real time on the case rather than run it through a sourcing system and give up."),
  P("If you have a client in the same shape, we would be glad to look."),
  P("[Sender name]"),
  H2("Email 3  |  Week 3"), ...SUBJ("When we ask for projections", "And why it helps your client"),
  P("Hi [first name],"),
  P("Something we do that most brokers do not: we work with the accountant directly, and where it is appropriate we will ask for projections to support an application."),
  P("Done properly that can materially change what a client can borrow. Done badly it irritates everyone, so we keep the ask specific and we explain to the lender exactly what we are giving them."),
  P("Happy to talk through how we approach it."),
  P("[Sender name]"),
  H2("Email 4  |  Week 4"), ...SUBJ("The clients we are built for", "A short list"),
  P("Hi [first name],"),
  P("So you know when to think of us. Limited company directors taking a small salary and dividends. Sole traders with one year of accounts. CIS contractors. Fixed term and agency workers. Foreign nationals. Anyone with adverse credit who has been told no once and assumed that was the end of it."),
  P("Also limited company buy to let and portfolio purchases, and bridging where refurbishment work is involved."),
  P("[Sender name]"),
  H2("Email 5  |  Week 5"), ...SUBJ("Last one", "My details, whenever"),
  P("Hi [first name],"),
  P("I will leave it there."),
  P("If a client's accounts ever become the reason they cannot buy, we are the people to call. No fee to you, and we will tell them honestly if it cannot be done."),
  P("All the best,"),
  P("[Sender name]"),
  H1("Sequence two: enquirers who did not convert"),
  P("For people who came in, spoke to you, and went quiet. Complex income cases often go quiet because the client assumed the answer was no."),
  H2("Email 1  |  Day 3"), ...SUBJ("Still here whenever you need us", "No chasing"),
  P("Hi [first name],"),
  P("We have not heard back, which is fine. These things move at their own pace, particularly when your income is not a simple monthly payslip."),
  P("Nothing has changed at our end. When you are ready, so are we."),
  P("[Sender name]"),
  H2("Email 2  |  Day 10"), ...SUBJ("If someone else has said no", "That is not the end of it"),
  P("Hi [first name],"),
  P("If you have been declined somewhere since we spoke, it is worth knowing that lenders take genuinely different views of the same accounts. A decline from one is not a decline from all of them."),
  P("Send us what you have and we will tell you where you actually stand."),
  P("[Sender name]"),
  H2("Email 3  |  Day 21"), ...SUBJ("What we look at that a high street lender does not", "Short version"),
  P("Hi [first name],"),
  P("Retained profit. Salary and dividends together rather than one or the other. The direction of travel across two or three years rather than one bad one. Day rates rather than declared income."),
  P("None of that fits an online affordability calculator, which is why the calculator told you no."),
  P("[Sender name]"),
  H2("Email 4  |  Day 35"), ...SUBJ("If the timing was the issue", "Worth planning ahead"),
  P("Hi [first name],"),
  P("If you parked this because your accounts were not ready, that is worth a conversation now rather than later. What your accountant files this year affects what you can borrow next year, and that is much easier to influence before it is filed than after."),
  P("[Sender name]"),
  H2("Email 5  |  Day 60"), ...SUBJ("Closing the file", "Unless you say otherwise"),
  P("Hi [first name],"),
  P("We will stop emailing about this one now. If anything changes, whether that is your accounts, your plans or your timing, just reply and we will pick it straight back up."),
  P("[Sender name]"),
  H1("The footer every email needs"),
  P("[ APPROVED REGULATORY WORDING TO BE INSERTED. Your website brief marked this as for discussion, and the legal entity is unconfirmed between Clark Mortgages Ltd and Ingard Financial Ltd. Do not send until Ingard's head of network has confirmed both. ]", { bold: true, color: RED }),
  P("Booking link: https://link.active-crm.co.uk/widget/booking/XTSBO92VE8cbc6EK73AV . This is the booking widget from your website brief and it is the one we have used.", { size: 18, color: GREY }),
  P("Your main intake gave a different route, an enquiry form at https://link.active-crm.co.uk/widget/form/0UoTIU2I8I4ANZEW8FqL . Confirm which of the two you want on outbound email so both are not in circulation.", { size: 18, color: GREY }),
  P("Unsubscribe handled through your CRM, as per your current setup.", { size: 18, color: GREY })
]);

(async () => {
  const OUT = path.join(__dirname, '..', '..', 'out');
  fs.mkdirSync(OUT, { recursive: true });
  const w = async (n, dd) => fs.writeFileSync(path.join(OUT, n), await Packer.toBuffer(dd));
  await w('07 Online Presence Audit v0.7 - Lifetime Home Finance.docx', ltAudit);
  await w('05 Email Plan v0.7 - Lifetime Home Finance.docx', ltEmail);
  await w('07 Online Presence Audit v0.7 - Mortgage Fixer.docx', mfAudit);
  await w('05 Email Plan v0.7 - Mortgage Fixer.docx', mfEmail);
  console.log('4 written');
})();
