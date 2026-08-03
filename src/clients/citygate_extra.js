const d = require('docx');
const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle, AlignmentType, LevelFormat } = d;
const INK = "0C0D0D", TEAL = "056983", GOLD = "CA9F36", GREY = "5B5B5B", RED = "8A1C1C";
const numbering = { config: [{ reference: "bul", levels: [{ level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 460, hanging: 260 } } } }] },
{ reference: "num", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 460, hanging: 260 } } } }] }] };
const P = (t, o = {}) => new Paragraph({ spacing: { after: o.after ?? 160, line: 300 }, children: [new TextRun({ text: t, size: o.size ?? 21, bold: o.bold, color: o.color ?? INK, font: "Calibri" })] });
const B = (t) => new Paragraph({ numbering: { reference: "bul", level: 0 }, spacing: { after: 100, line: 300 }, children: [new TextRun({ text: t, size: 21, font: "Calibri" })] });
const N = (t) => new Paragraph({ numbering: { reference: "num", level: 0 }, spacing: { after: 100, line: 300 }, children: [new TextRun({ text: t, size: 21, font: "Calibri" })] });
const H1 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_1, spacing: { before: 340, after: 160 }, children: [new TextRun({ text: t, size: 28, bold: true, color: INK, font: "Calibri" })] });
const H2 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_2, spacing: { before: 260, after: 120 }, children: [new TextRun({ text: t, size: 23, bold: true, color: TEAL, font: "Calibri" })] });
const FLAG = (t) => P("[ " + t + " ]", { bold: true, color: RED });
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
const mkdoc = (c) => new Document({ numbering, styles: { default: { document: { run: { font: "Calibri", size: 21 } } } }, sections: [{ properties: { page: { margin: { top: 1200, bottom: 1200, left: 1200, right: 1200 } } }, children: c }] });

const D = {};

// ---------- READ ME FIRST (rebuilt with full contents) ----------
D["01 Start Here/01 Read Me First.docx"] = mkdoc([
  ...cover("Read Me First", "What is in this pack, and the order to use it in"),
  H1("Before anything else"),
  P("Your pack was built after the main production run, so unlike other firms on this programme you do not have an earlier version to compare against. Everything here is new, and everything here is built from the answers you gave on your intake form on 27 July."),
  P("Three things in that intake could not be resolved without you, and we have not guessed at any of them. They are listed in file 19, and one is a brand colour that is not a valid colour code. Nothing branded should be produced until that is settled."),
  H1("What is in the pack"),
  table([2500, 6500], ["Folder", "What it contains"], [
    ["01 Start Here", "Files 01 and 02. This document, and your Business Profile, which is the block you paste into the assistants in folder 08."],
    ["02 Social Media", "Files 03 to 06. A blank 90 day planner, 50 numbered post ideas, one finished example post, and a guide to posting five times a week without being on camera."],
    ["03 Email", "File 07. Your 90 day email plan, with full copy for every email."],
    ["04 Scripts", "Files 08 and 09. Twelve complete scripts: seven conversation scripts and five sixty second video scripts."],
    ["05 Introducers", "File 10. Your introducer pack, which is where most of your new business is likely to come from."],
    ["06 Online Presence", "File 11. A plain English audit of citygatefp.co.uk with a 30 day plan."],
    ["07 Analytics and Tracking", "Files 12 and 13. A tracking workbook and a setup guide, including how to connect Claude."],
    ["08 AI Assistants", "Files 14 to 17. Four assistant configurations, ready to paste."],
    ["09 Referrals", "File 18. How to ask existing clients for referrals without it feeling like a sales push."],
    ["10 Compliance", "File 19. Every open item that needs a decision or a document from you."]
  ]),
  H1("The order we would use it in"),
  N("Read this document and file 19, so you know what is outstanding."),
  N("Fill in your Business Profile in file 02. It takes ten minutes and everything in folder 08 depends on it."),
  N("Read the audit in file 11 and do the three things listed for week one."),
  N("Set up tracking using folder 07, before you start posting. Otherwise you cannot tell what worked."),
  N("Set up the four assistants in folder 08."),
  N("Start posting using the planner and the 50 ideas."),
  N("Start the introducer sequence in file 07. It can run before the consumer email, because it sits on a different footing."),
  N("Start the client email sequence only once your permission position is settled."),
  H1("A note on tone"),
  P("You told us that anything overly sales or product focused is not you, and that you would rather support clients through knowledge. Every piece of copy in this pack is written on that basis. Nothing recommends a product, names an investment or implies a return."),
  P("If any of it sounds like someone else, change it. It is your voice and your firm. This is a starting point rather than a script to read out."),
  H1("What this pack is not"),
  P("It is not regulatory advice. Every piece of client facing content should go through whatever review process you already use before it is published. We have supplied your approved wording exactly as you gave it to us and have not altered a word of it."),
  P("It also does not include a website build, which was not part of your package. If the site becomes the thing holding you back, email websites@thewealthyadvisersclub.com and we will look at options.")
]);

// ---------- REFERRAL PACK ----------
D["09 Referrals/18 Referral Pack.docx"] = mkdoc([
  ...cover("Referral Pack", "Asking existing clients, without it feeling like a sales push"),
  H1("Why this is separate from the introducer pack"),
  P("Introducers are professionals who send you people they advise. Referrals come from clients who already trust you. They behave completely differently and the same approach does not work for both."),
  P("A solicitor refers because it solves a problem for them. A client refers because they care about the person they are referring and they believe you will look after them. That difference is the whole reason this is a separate document."),
  P("It also matters more for you than for most firms. Your ideal client is a lawyer aged 35 to 50 in London. Lawyers know other lawyers. One good client, properly looked after, is worth more to you than any advertising budget."),
  H1("The three moments worth asking"),
  H2("1. Straight after a good review meeting"),
  P("The client has just seen the plan working. This is the highest quality moment and the one most advisers waste by not saying anything."),
  P("Use script 5 in file 08. Ask once, then stop talking."),
  H2("2. When something specific has gone well"),
  P("A goal reached, a decision that turned out right, a piece of modelling that changed what they thought was possible. Reference the specific thing rather than asking generically."),
  P("\"You said this changed how you think about the next ten years. If someone you know is where you were two years ago, I would be glad to have the same conversation with them.\""),
  H2("3. When they thank you unprompted"),
  P("Someone who has just told you they are grateful is telling you they want to reciprocate. Let them."),
  P("\"That is kind of you to say. If it is ever useful to someone you know, passing on my details is the most helpful thing you could do.\""),
  H1("What to say, and what not to"),
  table([4400, 4600], ["Do", "Do not"], [
    ["Ask once, then let it go. If they want to, they will.", "Ask twice in the same conversation, or follow up asking whether they thought of anyone."],
    ["Describe the person you help, so they can picture someone.", "Ask for names and phone numbers."],
    ["Make it easy to pass on your booking link.", "Ask them to make the introduction in a particular way."],
    ["Tell them what will happen to whoever they send.", "Promise an outcome for that person."],
    ["Thank them properly, in writing, whether or not it converts.", "Offer a payment or an incentive without checking the regulatory position first."]
  ]),
  H1("Describing who you help"),
  P("This is the part most advisers get wrong. Asking someone to think of anyone who needs financial advice produces nothing, because it describes everybody and therefore nobody."),
  P("Give them a picture instead:"),
  P("\"The people I am most useful to are usually in their late thirties or forties, doing well, probably a lawyer or running something, with more sitting in the bank than they know what to do with and no real plan behind it. They are not in trouble. They just have not had the conversation.\""),
  P("That is specific enough for someone to think of an actual person."),
  H1("What happens after a referral"),
  N("Contact the person within one working day. Speed is the largest part of how the referral reflects on your client."),
  N("Thank your client in writing the same day, before you know whether anything comes of it."),
  N("Tell your client the person made contact, and nothing else. Never share anything about that person's finances, and say so plainly so your client knows the same discretion applies to them."),
  N("Log the referral in the Lead Funnel tab of file 12 with the source recorded as existing client referral. Over a year this will show you which clients refer and how much that channel is actually worth."),
  H1("The email version"),
  P("If asking in person does not suit a particular client, there is a referral email in your email plan, file 07. Use it sparingly. A referral request that arrives in a mass email is worth considerably less than one asked properly in a meeting."),
  H1("One caution"),
  FLAG("Do not offer, pay or accept any fee, gift or incentive for referrals without checking the regulatory position first. This is straightforward to get right and awkward to unwind. Confirm it before you offer anything."),
  P("Nothing in this document requires an incentive. Clients refer because they trust you, and the firms that pay for referrals usually do so because that trust is not there.")
]);

(async () => {
  for (const [p, doc] of Object.entries(D)) {
    const full = path.join(__dirname, '..', '..', 'out', 'citygate', p);
    fs.mkdirSync(full.substring(0, full.lastIndexOf('/')), { recursive: true });
    fs.writeFileSync(full, await Packer.toBuffer(doc));
  }
  console.log('written:', Object.keys(D).length);
})();
