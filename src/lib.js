const d = require('docx');
const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle, AlignmentType, LevelFormat } = d;

const INK = "0F0F0F", GREY = "5B5B5B", RED = "8A1C1C";
const { buildHowTo, howNumbering } = require('./howto');
const numbering = { config: [{ reference: "bul", levels: [{ level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 460, hanging: 260 } } } }] }, howNumbering] };

const P = (t, o = {}) => new Paragraph({ spacing: { after: o.after ?? 160, line: 300 }, children: [new TextRun({ text: t, size: o.size ?? 21, bold: o.bold, italics: o.italics, color: o.color ?? INK, font: "Calibri" })] });
const B = (t) => new Paragraph({ numbering: { reference: "bul", level: 0 }, spacing: { after: 100, line: 300 }, children: [new TextRun({ text: t, size: 21, font: "Calibri" })] });
const H1 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_1, spacing: { before: 340, after: 160 }, children: [new TextRun({ text: t, size: 28, bold: true, color: INK, font: "Calibri" })] });
const H2 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_2, spacing: { before: 260, after: 120 }, children: [new TextRun({ text: t, size: 23, bold: true, color: INK, font: "Calibri" })] });
const SUBJ = (s, p) => [new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: "Subject: " + s, size: 21, bold: true, font: "Calibri" })] }), new Paragraph({ spacing: { after: 140 }, children: [new TextRun({ text: "Preview: " + p, size: 19, color: GREY, font: "Calibri" })] })];
const FLAG = (t) => P("[ " + t + " ]", { bold: true, color: RED });

const cell = (t, { b = false, w, sh } = {}) => new TableCell({
  width: { size: w, type: WidthType.DXA }, shading: sh ? { type: ShadingType.CLEAR, fill: sh, color: "auto" } : undefined,
  margins: { top: 90, bottom: 90, left: 130, right: 130 },
  children: [new Paragraph({ spacing: { after: 0, line: 280 }, children: [new TextRun({ text: t, size: 19, bold: b, color: b ? "FFFFFF" : INK, font: "Calibri" })] })]
});
const table = (rows) => { const cols = [1900, 700, 3200, 3200]; const head = ["Area", "Score", "Why", "The one fix"];
  return new Table({ columnWidths: cols, width: { size: 9000, type: WidthType.DXA },
    rows: [new TableRow({ tableHeader: true, children: head.map((h, i) => cell(h, { b: true, w: cols[i], sh: INK })) }),
    ...rows.map((r, ri) => new TableRow({ children: r.map((c, i) => cell(c, { w: cols[i], sh: ri % 2 ? "F7F5F0" : undefined })) }))] }); };

const cover = (client, gold, title, sub) => [
  new Paragraph({ spacing: { before: 1400, after: 60 }, children: [new TextRun({ text: client.toUpperCase(), size: 20, bold: true, color: gold, font: "Calibri", characterSpacing: 60 })] }),
  new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: title, size: 44, bold: true, color: INK, font: "Calibri" })] }),
  new Paragraph({ spacing: { after: 700 }, children: [new TextRun({ text: sub, size: 22, color: GREY, font: "Calibri" })] }),
  new Paragraph({ spacing: { after: 200 }, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: gold } }, children: [new TextRun({ text: "", size: 2 })] }),
  P("Prepared by The Wealthy Advisers Club  |  Lead Gen Launchpad  |  Version 0.7", { size: 18, color: GREY }),
  new Paragraph({ pageBreakBefore: true, spacing: { after: 0 }, children: [] })
];
const WEB = () => [H1("If the website side is the sticking point"),
  P("If you would rather not do the site work yourself, or you are struggling to get amendments made by whoever built it, email websites@thewealthyadvisersclub.com and we will look at adding a site or taking the amendments off your hands. It is not part of your current package, but it is worth a conversation if the site is what is holding the rest back.")];

const mkdoc = (children) => new Document({ numbering, styles: { default: { document: { run: { font: "Calibri", size: 21 } } } }, sections: [{ properties: { page: { margin: { top: 1200, bottom: 1200, left: 1200, right: 1200 } } }, children }] });

// Audit doc builder: c = {name, gold, sub, opening:[..], rows:[..], wins:[..], plan:{Week 1:[..],..}, checks:[..]}
const buildAudit = (c) => mkdoc([
  ...cover(c.name, c.gold, "Your Online Presence", c.sub),
  H1("What we found"), ...c.opening.map(t => P(t)),
  H1("The eight areas, scored"), table(c.rows),
  H1("Three things to do this week"), ...c.wins.map(B),
  H1("The next 30 days"), ...Object.entries(c.plan).flatMap(([k, v]) => [H2(k), ...v.map(B)]),
  ...buildHowTo(JSON.stringify([c.rows, c.wins, c.plan, c.checks, c.opening])),
  ...WEB(),
  H1("Setup checks still open"),
  P("These need a decision or a document from your side before the relevant work can finish."),
  ...c.checks.map(B)
]);

// Email doc builder: c = {name, gold, sub, why:[..], before:[..], seqs:[{title, intro, emails:[{s,p,body:[..]}]}], after:[..], footer:[..]}
const buildEmail = (c) => mkdoc([
  ...cover(c.name, c.gold, "Your 90 Day Email Plan", c.sub),
  H1("Why this plan looks different"), ...c.why.map(t => P(t)),
  H1("Before you send anything"), ...c.before.map(B),
  ...c.seqs.flatMap(s => [H1(s.title), P(s.intro), ...s.emails.flatMap((e, i) => [H2("Email " + (i + 1)), ...SUBJ(e.s, e.p), ...e.body.map(t => P(t))])]),
  H1("After the sequences"), ...c.after.map(t => P(t)),
  H1("The footer every email needs"), ...c.footer
]);

const OUT = path.join(__dirname, '..', 'out');
const write = async (n, doc) => {
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, n), await Packer.toBuffer(doc));
};
module.exports = { P, B, H1, H2, SUBJ, FLAG, buildAudit, buildEmail, write, OUT, GREY, RED };
