const d = require('docx');
const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle, AlignmentType, LevelFormat } = d;

const GOLD = "C9A75E", INK = "0F0F0F", GREY = "5B5B5B";
const { buildHowTo, howNumbering } = require('../howto');

const numbering = { config: [{ reference: "bul", levels: [{ level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 460, hanging: 260 } } } }] }, howNumbering] };

const P = (t, o = {}) => new Paragraph({ spacing: { after: o.after ?? 160, line: 300 }, alignment: o.align, ...o.pp, children: [new TextRun({ text: t, size: o.size ?? 21, bold: o.bold, italics: o.italics, color: o.color ?? INK, font: "Calibri" })] });
const B = (t) => new Paragraph({ numbering: { reference: "bul", level: 0 }, spacing: { after: 100, line: 300 }, children: [new TextRun({ text: t, size: 21, font: "Calibri" })] });
const H1 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_1, spacing: { before: 340, after: 160 }, children: [new TextRun({ text: t, size: 28, bold: true, color: INK, font: "Calibri" })] });
const H2 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_2, spacing: { before: 260, after: 120 }, children: [new TextRun({ text: t, size: 23, bold: true, color: INK, font: "Calibri" })] });
const RULE = () => new Paragraph({ spacing: { after: 200 }, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: GOLD } }, children: [new TextRun({ text: "", size: 2 })] });

const cell = (t, { b = false, w, sh, al } = {}) => new TableCell({
  width: { size: w, type: WidthType.DXA }, shading: sh ? { type: ShadingType.CLEAR, fill: sh, color: "auto" } : undefined,
  margins: { top: 90, bottom: 90, left: 130, right: 130 },
  children: [new Paragraph({ alignment: al, spacing: { after: 0, line: 280 }, children: [new TextRun({ text: t, size: 19, bold: b, color: b ? "FFFFFF" : INK, font: "Calibri" })] })]
});
const table = (cols, head, rows) => new Table({
  columnWidths: cols, width: { size: cols.reduce((a, b) => a + b, 0), type: WidthType.DXA },
  rows: [new TableRow({ tableHeader: true, children: head.map((h, i) => cell(h, { b: true, w: cols[i], sh: INK })) }),
  ...rows.map((r, ri) => new TableRow({ children: r.map((c, i) => cell(c, { w: cols[i], sh: ri % 2 ? "F7F5F0" : undefined })) }))]
});

const cover = (title, sub) => [
  new Paragraph({ spacing: { before: 1400, after: 60 }, children: [new TextRun({ text: "SUNNYBANK FINANCIAL SOLUTIONS", size: 20, bold: true, color: GOLD, font: "Calibri", characterSpacing: 60 })] }),
  new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: title, size: 48, bold: true, color: INK, font: "Calibri" })] }),
  new Paragraph({ spacing: { after: 700 }, children: [new TextRun({ text: sub, size: 22, color: GREY, font: "Calibri" })] }),
  RULE(),
  P("Prepared by The Wealthy Advisers Club  |  Lead Gen Launchpad  |  Version 0.7", { size: 18, color: GREY }),
  new Paragraph({ pageBreakBefore: true, spacing: { after: 0 }, children: [] })
];

// ============ DOC 1: PRESENCE AUDIT ============
const audit = new Document({
  numbering, styles: { default: { document: { run: { font: "Calibri", size: 21 } } } },
  sections: [{ properties: { page: { margin: { top: 1200, bottom: 1200, left: 1200, right: 1200 } } }, children: [
    ...cover("Your Online Presence", "A plain-English review of sunnybankfs.com and your social footprint"),

    H1("What we found"),
    P("We spent time on sunnybankfs.com as if we were a first time buyer in Newport who had just been given your name. The site does the important thing well. It reads like a person rather than a brochure, and the 22 years comes through without you having to shout about it."),
    P("What it does not yet do is turn that goodwill into an enquiry."),
    P("The first thing we would fix is the booking route. Your email address and mobile number sit in the header, and that is it. You told us you want people to book a call, but there is nothing on the site to book with, so every enquiry has to become a phone call you answer live. For a one-adviser firm that is the difference between catching an enquiry at 9pm on a Sunday and losing it. That single change would make the biggest difference to you this month."),
    P("Two smaller things are worth knowing. Your site language is set to US English, which takes two minutes to change and quietly affects how you appear in UK search results. And your business schema, the structured data search engines read to understand who you are, carries only your business name and web address. There is no location, no phone number, no opening hours. Given you named Google Business as one of your priority platforms, that is the cheapest local search win available to you and nobody is taking it."),
    P("The rest of this document scores eight areas, tells you the single most important fix for each, and sets out what we would do in the next 30 days."),

    H1("The eight areas, scored"),
    table([1900, 700, 3200, 3200], ["Area", "Score", "Why", "The one fix"], [
      ["Website structure", "6 / 10", "Home and About are live and well written, but the site is thin. Two substantial pages carrying every service you offer.", "Give mortgages and protection a page each, so search has something to rank and clients have something to read."],
      ["Booking and enquiry route", "3 / 10", "No booking system anywhere. Contact is an email address and a mobile number in the header.", "Add a booking link. It is the highest-value change on this list."],
      ["Local search", "4 / 10", "Google Business Profile is live, but the site's structured data has no address, phone or hours attached to it.", "Add full LocalBusiness schema with your Newport address and opening hours."],
      ["Technical basics", "6 / 10", "Site loads properly and Google Analytics is installed and running. Site language is set to US English.", "Switch the site language to en-GB."],
      ["Social footprint", "3 / 10", "Facebook is your only active channel. No Instagram, LinkedIn, TikTok or YouTube presence.", "Pick Facebook and Instagram and post consistently rather than spreading thin."],
      ["Proof and trust", "4 / 10", "The 22 years and the service-first approach come through in the copy, but there are no reviews or client stories on the site.", "Put your Google reviews on the site where people can see them without leaving."],
      ["Content and visibility", "3 / 10", "Nothing on the site is designed to be found by someone searching. You told us visibility is what you want to build.", "Publish one useful page a month answering a question your clients actually ask."],
      ["Compliance presentation", "TBC", "We could not verify your approved regulatory wording because it was not supplied on your intake form.", "See the setup checks at the end of this document."]
    ]),

    H1("Three things to do this week"),
    P("If you do nothing else, do these."),
    B("Put a booking link on the site. Whatever calendar tool you already use is fine. Put it in the header, on the home page, and at the bottom of the About page."),
    B("Change the site language setting from US English to UK English."),
    B("Add your address, phone number and opening hours to your site's business schema so Google can connect the site to your Google Business Profile."),

    H1("The next 30 days"),
    H2("Week 1"),
    B("Booking link live and tested on mobile."),
    B("Site language switched to en-GB."),
    B("Confirm your approved regulatory wording with your network and get it onto the site footer."),
    H2("Week 2"),
    B("Build a mortgages page and a protection page. Each one should say who it is for, what happens next, and how to book."),
    B("Add LocalBusiness schema with your Newport address and opening hours."),
    H2("Week 3"),
    B("Pull your best Google reviews onto the home page."),
    B("Start posting on Facebook using the planner and the 50 post ideas in this pack."),
    H2("Week 4"),
    B("Publish your first useful page. A first time buyer guide for Newport would be the obvious one to start with."),
    B("Check Google Analytics to see whether the booking link is being used, and by how many people."),

    ...buildHowTo("booking link site language en-GB schema Google Business review permission basis"),
    H1("If the website side is the sticking point"),
    P("If you would rather not do the site work yourself, or you are struggling to get amendments made by whoever built it, email websites@thewealthyadvisersclub.com and we will look at adding a site or taking the amendments off your hands. It is not part of your current package, but it is a conversation worth having if the site is what is holding the rest back."),

    H1("Setup checks still open"),
    P("These are the things we could not complete for you, because guessing at them would put you at risk. Each one needs a decision or a document from your side."),
    B("Approved regulatory wording. Your intake did not include your legal entity name, FCA number, principal or network name, or the exact approved status wording. Nothing regulated should be published until your network confirms this."),
    B("Mandatory disclaimers. You did not list any required wording or any phrases that must not appear. Confirm with your network before the first post goes out."),
    B("Booking link. Your intake gave your homepage as the destination. We need the actual booking or enquiry URL."),
    B("Brand fonts. Your intake said 'varied'. Choose one heading font and one body font and we will apply them consistently."),
    B("Brand imagery. No photographs were uploaded. A handful of decent photographs of you would lift every post in this pack.")
  ]}]
});

// ============ DOC 2: EMAIL PLAN ============
const email = new Document({
  numbering, styles: { default: { document: { run: { font: "Calibri", size: 21 } } } },
  sections: [{ properties: { page: { margin: { top: 1200, bottom: 1200, left: 1200, right: 1200 } } }, children: [
    ...cover("Your 90 Day Email Plan", "Built around introducer outreach, not your back book"),

    H1("Why this plan looks different"),
    P("Most of the email plans we build start with the client's existing customers. Yours does not, because you told us plainly that you are not ready for that. You want to build the client bank first, and the route you named was estate agents, solicitors, accountants and local employers such as nurseries and sports clubs, particularly for protection."),
    P("So this is an introducer plan. The aim is not to sell to these people. It is to become the broker they think of first when a client of theirs needs a mortgage or a conversation about protection, and to stay in their mind long enough that it happens more than once."),
    P("Two sequences follow. The first is for professional introducers, meaning estate agents, solicitors and accountants. The second is for employer and community introducers, meaning nurseries, sports clubs and similar local organisations, where the opening is protection rather than mortgages. Both run on the same rhythm: one email a week for five weeks, then a monthly touch."),
    P("Everything here is written for you to send from geoff@sunnybankfs.com. Personalise the first line of each one. It takes thirty seconds and it is the difference between a reply and a delete."),

    H1("Before you send anything"),
    B("Your approved regulatory wording needs to be in the footer of every email. Your intake did not include it, so we have left a marked placeholder rather than inventing it. Get it from your network first."),
    B("These are business to business emails to organisations, which is a different footing to marketing to consumers. Include an easy opt-out line in every one and honour it immediately."),
    B("Keep a simple record of who you contacted and when. A spreadsheet is enough at this stage."),
    B("Never ask an introducer to pass you names and numbers without the client's knowledge. Ask them to pass your details to the client instead."),

    H1("Sequence one: estate agents, solicitors and accountants"),
    P("Send weekly. Five emails. If someone replies at any point, stop the sequence and have the conversation."),

    H2("Email 1  |  Week 1"),
    P("Subject: A local broker worth knowing", { bold: true }),
    P("Preview: No pitch, just an introduction", { color: GREY, size: 19 }),
    P("Hi [first name],"),
    P("I run Sunnybank Financial Solutions, a mortgage and protection brokerage here in Newport. I have been in the industry 22 years and I work across South Wales and Bristol."),
    P("I am not writing to sell you anything. I am writing because the firms I work best with are the ones where we both know who to call when a client needs the other."),
    P("If it would be useful, I am happy to be the person you send someone to when a mortgage question comes up mid-transaction and it is holding things up. No fee to you, no obligation, and I will tell your client honestly if I cannot help them."),
    P("Worth a ten minute call?"),
    P("Geoff"),

    H2("Email 2  |  Week 2"),
    P("Subject: The three things that hold up a purchase", { bold: true }),
    P("Preview: And which of them a broker can actually fix", { color: GREY, size: 19 }),
    P("Hi [first name],"),
    P("Following on from last week. In my experience the same three things stall a purchase: an agreement in principle that was never a proper one, a client whose income is more complicated than they realised, and a down valuation nobody prepared anyone for."),
    P("The first two are fixable before they become a problem, if someone looks early enough. That is most of what I do."),
    P("If you have got a case sitting in that awkward middle bit right now, send them my way and I will take a look. No charge for a conversation."),
    P("Geoff"),

    H2("Email 3  |  Week 3"),
    P("Subject: What I do when a case looks difficult", { bold: true }),
    P("Preview: A short explanation, in case it is useful to you", { color: GREY, size: 19 }),
    P("Hi [first name],"),
    P("Quick one. When someone comes to me and their situation is not straightforward, self employed for eighteen months, a bit of adverse credit, income made up of several parts, the answer is almost never that it cannot be done. It is usually that it needs a different lender and someone willing to spend an hour on it."),
    P("Twenty two years in, I have got a reasonable idea which lenders take which view."),
    P("If you have a client who has been told no somewhere else, I am happy to give them a second opinion."),
    P("Geoff"),

    H2("Email 4  |  Week 4"),
    P("Subject: How this normally works", { bold: true }),
    P("Preview: What happens when you send someone over", { color: GREY, size: 19 }),
    P("Hi [first name],"),
    P("In case it is helpful, here is what happens when a firm passes a client to me."),
    P("You give your client my details, or you ask them if they are happy for me to call. I speak to them within a working day. I tell you nothing about their finances, because that is theirs, but I will tell you whether the case is moving and roughly when, so you are not chasing in the dark."),
    P("That is it. No forms for you, no fee, no obligation on either side."),
    P("If that sounds workable, I would be glad to be on your list."),
    P("Geoff"),

    H2("Email 5  |  Week 5"),
    P("Subject: Last one from me", { bold: true }),
    P("Preview: I will leave it here", { color: GREY, size: 19 }),
    P("Hi [first name],"),
    P("I have written a few times now, so I will leave it there rather than clutter your inbox."),
    P("If a mortgage or protection question ever lands on your desk and you would rather hand it to someone local who will treat your client properly, my details are below. That offer does not expire."),
    P("All the best,"),
    P("Geoff"),

    H1("Sequence two: employers, nurseries and sports clubs"),
    P("Same rhythm, different opening. Here the way in is protection, because the people you are talking to have staff or members rather than clients."),

    H2("Email 1  |  Week 1"),
    P("Subject: A question about your team", { bold: true }),
    P("Preview: Something most small employers have never been asked", { color: GREY, size: 19 }),
    P("Hi [first name],"),
    P("I am Geoff, I run a mortgage and protection brokerage in Newport."),
    P("A question I ask small employers, and one most have never been asked: if a member of your team could not work for six months, do they know what would happen to their income?"),
    P("Most people do not. Not because they do not care, but because nobody has ever put it in front of them."),
    P("I am happy to come in and talk it through with your team, free, no selling. Some people take it further afterwards and some do not, and both are fine."),
    P("Would that be of interest?"),
    P("Geoff"),

    H2("Email 2  |  Week 2"),
    P("Subject: What a staff session actually looks like", { bold: true }),
    P("Preview: Twenty minutes, no pressure", { color: GREY, size: 19 }),
    P("Hi [first name],"),
    P("Following up on last week, in case the word 'session' put you off. It is twenty minutes. I explain what sick pay actually covers, what happens after it stops, and what the options are."),
    P("Nobody is asked to sign anything. If people want to talk to me afterwards they can, and if nobody does then your team has still had a useful twenty minutes."),
    P("Happy to fit around a lunch break or a training day."),
    P("Geoff"),

    H2("Email 3  |  Week 3"),
    P("Subject: The bit people find surprising", { bold: true }),
    P("Preview: Statutory sick pay", { color: GREY, size: 19 }),
    P("Hi [first name],"),
    P("The moment that lands hardest in these sessions is when people find out what statutory sick pay is worth per week, and how long it lasts."),
    P("It is worth your team knowing, whether or not they ever do anything about it."),
    P("Still happy to come in if it would be useful."),
    P("Geoff"),

    H2("Email 4  |  Week 4"),
    P("Subject: And for the parents and members", { bold: true }),
    P("Preview: Not just staff", { color: GREY, size: 19 }),
    P("Hi [first name],"),
    P("One more thought. If a staff session is not the right fit, some organisations prefer that I write something short for their newsletter or parents' mailing instead, on the same subject."),
    P("No cost, no obligation, and you would see it before it goes anywhere near your members."),
    P("Would that suit better?"),
    P("Geoff"),

    H2("Email 5  |  Week 5"),
    P("Subject: Leaving it with you", { bold: true }),
    P("Preview: My details, whenever you need them", { color: GREY, size: 19 }),
    P("Hi [first name],"),
    P("I will stop emailing now, but the offer stands. If a staff session or a piece for your newsletter would ever be useful, get in touch."),
    P("And if anyone connected to you needs a mortgage conversation, I am local and I am happy to help."),
    P("All the best,"),
    P("Geoff"),

    H1("After week five"),
    P("Everyone who did not reply moves to a monthly email. One a month, and it should be useful rather than promotional. A change in lender criteria that affects buyers, something in the Budget that affects protection, a short note on what you are seeing locally."),
    P("The point of the monthly email is not to convert anyone. It is to still be there in eight months when something finally comes up. Most introducer relationships are built on that, not on the first five emails."),
    P("Anyone who does reply comes out of the sequence entirely and goes into your diary."),

    H1("The footer every email needs"),
    P("Add this block to the bottom of every email in this plan. The bracketed section must be replaced with your network's approved wording before you send anything."),
    P("Geoff Boon", { bold: true }),
    P("Sunnybank Financial Solutions"),
    P("info@sunnybankfs.com  |  07902 225128  |  sunnybankfs.com"),
    P("[ APPROVED REGULATORY WORDING TO BE INSERTED. Your intake did not include your legal entity name, FCA number, principal or network name, or approved status wording. Do not send until your network has confirmed this. ]", { bold: true, color: "8A1C1C" }),
    P("If you would rather not hear from me, reply with 'no thanks' and I will not email again.", { italics: true, color: GREY })
  ]}]
});

const OUT = path.join(__dirname, '..', '..', 'out');

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, '07 Online Presence Audit v0.7 - Sunnybank.docx'), await Packer.toBuffer(audit));
  fs.writeFileSync(path.join(OUT, '05 Email Plan v0.7 - Sunnybank.docx'), await Packer.toBuffer(email));
  console.log('written');
})();
