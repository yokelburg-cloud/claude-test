const d = require('docx');
const { Paragraph, TextRun, HeadingLevel, ShadingType, AlignmentType, LevelFormat } = d;
const INK = "0F0F0F", GREY = "5B5B5B";

const P = (t, o = {}) => new Paragraph({ spacing: { after: o.after ?? 140, line: 300 }, children: [new TextRun({ text: t, size: o.size ?? 21, bold: o.bold, italics: o.italics, color: o.color ?? INK, font: "Calibri" })] });
const H1 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_1, spacing: { before: 340, after: 160 }, children: [new TextRun({ text: t, size: 28, bold: true, color: INK, font: "Calibri" })] });
const H2 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_2, spacing: { before: 260, after: 120 }, children: [new TextRun({ text: t, size: 23, bold: true, color: INK, font: "Calibri" })] });
const N = (t) => new Paragraph({ numbering: { reference: "hownum", level: 0 }, spacing: { after: 90, line: 300 }, children: [new TextRun({ text: t, size: 21, font: "Calibri" })] });
const Q = (t) => new Paragraph({ spacing: { after: 60, line: 280 }, shading: { type: ShadingType.CLEAR, fill: "F4F2ED", color: "auto" }, children: [new TextRun({ text: t, size: 19, font: "Calibri", color: INK })] });
const TIME = (t) => P(t, { size: 18, italics: true, color: GREY, after: 120 });

const howNumbering = { reference: "hownum", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 460, hanging: 260 } } } }] };

const BLOCKS = {
site_down: { match: /temporarily offline|server error|no readable|empty page|launching soon|returned no/i, title: "Check whether your website is really working", body: [
  TIME("Five minutes. You can do this yourself."),
  P("A website can look fine on your own computer and be broken for everyone else. This is how to check properly."),
  N("Take your phone off wifi so it is using mobile data."),
  N("Open a private or incognito browsing window. On an iPhone, tap the two squares icon then Private. On Android, tap the three dots then New Incognito tab."),
  N("Type your web address in by hand rather than using a saved bookmark."),
  N("If you see your site, it is working. If you see an error, a blank page or a message about the site being offline, it is not."),
  N("If it is not working, contact whoever hosts your site. That is usually the company you pay each month or year for it, not your network."),
  P("Ask them this:"),
  Q("\"My website is not loading. Can you tell me whether the hosting is active, whether anything has expired, and when it will be back up?\"")
] },

analytics: { match: /analytics|tag manager/i, title: "Install Google Analytics", body: [
  TIME("Twenty minutes to set up, then someone needs to add it to your site."),
  P("Analytics tells you how many people visit your website and what they do. Without it you are guessing. It is free."),
  N("Go to analytics.google.com and sign in with a business Google account rather than a personal one."),
  N("Click Start measuring. Give the account your business name."),
  N("Set the country to United Kingdom and the currency to Pounds Sterling."),
  N("Choose Web when it asks about a platform, and enter your web address."),
  N("It will show you a measurement ID. It looks like G-ABCD123456. Copy it and keep it safe."),
  P("Now it has to go onto your site. If you do not build your own website, send this to whoever does:"),
  Q("\"Please add this Google Analytics measurement ID to every page of my website: G-XXXXXXXXXX. Can you confirm once it is live?\""),
  P("Then check it worked. Go back to analytics.google.com, click Reports, then Realtime, and open your website on your phone at the same time. If you appear on the screen within a minute, it is working. If nothing appears after a day, it has not been installed properly.")
] },

language: { match: /en-GB|US English|site language/i, title: "Change your website to UK English", body: [
  TIME("Two minutes for whoever manages your site."),
  P("Your site is currently set to American English. It does not change the words on the page, but search engines use it to decide which country your site is for, so it quietly works against you in UK searches."),
  P("If you use WordPress: log in, go to Settings, then General, and change Site Language to English (United Kingdom). Save."),
  P("If you use Wix, Squarespace or GoDaddy: look for Settings, then Language and Region, and choose United Kingdom."),
  P("If someone else manages your site, send them this:"),
  Q("\"Please change the site language setting from English (United States) to English (United Kingdom). It should be in the general settings.\"")
] },

gbp: { match: /Google Business/i, title: "Set up your Google Business Profile", body: [
  TIME("Twenty minutes, plus a postcard that takes about a week to arrive."),
  P("This is what makes your business appear in Google when someone searches your name or looks for a broker near them. It is free and it is the single fastest way to stop being invisible."),
  N("Go to google.com/business and sign in with a business Google account."),
  N("Search for your business name. If it already exists, claim it. If not, click to add it."),
  N("Enter your business name exactly as you trade, your address, and your phone number. Use the same details everywhere, spelled the same way."),
  N("Choose Mortgage Broker or Financial Consultant as the category."),
  N("Google will verify you, usually by posting a postcard with a code to your address. Enter that code when it arrives."),
  N("Once verified, add your opening hours, a description, and at least three photographs.")
] },

schema: { match: /schema|structured data/i, title: "Add your business details for search engines", body: [
  TIME("This one needs your web person. Ten minutes for them."),
  P("Search engines read a hidden block of information on your site that tells them who you are and where you are. Yours is missing or incomplete, which is why your site and your Google listing are not properly connected."),
  P("This is not something to attempt yourself. Copy this to whoever manages your website:"),
  Q("\"Please add LocalBusiness structured data to my website, including business name, full postal address, telephone number, opening hours and the link to my Google Business Profile. Please test it using Google's Rich Results Test and send me the result.\""),
  P("If they come back asking what it is for, that is a fair question and the answer is local search visibility. If they say they cannot do it, email websites@thewealthyadvisersclub.com and we will look at it.")
] },

booking: { match: /booking link|booking route|booking tool|book a call/i, title: "Set up a booking link", body: [
  TIME("Fifteen minutes. You can do this yourself, and it is free."),
  P("A booking link lets someone pick a time in your diary without ringing you. It is the difference between catching an enquiry at nine on a Sunday evening and losing it."),
  N("Go to calendly.com and sign up with your work email. The free plan is enough to start."),
  N("Connect it to your work calendar when it asks. This stops it double booking you."),
  N("Create one event called something plain like Free Mortgage Chat, set to 30 minutes."),
  N("Set your available hours. Be honest about when you can actually take calls."),
  N("Copy the link it gives you. It will look like calendly.com/yourname/30min."),
  N("Put that link on your website, in your email signature, and in your social media profiles."),
  P("Then send it to us so we can put it in your materials. If you already use another calendar tool, it almost certainly does the same thing and you do not need Calendly.")
] },

reviews: { match: /review/i, title: "Ask for Google reviews", body: [
  TIME("Ten minutes to set up, then two minutes per client."),
  P("Reviews are the cheapest trust you will ever buy, and most brokers simply never ask."),
  N("Open your Google Business Profile and find the option to share your review link. Copy it."),
  N("Make a list of your last ten clients where things went well."),
  N("Message them individually. Never send a group message."),
  P("Use something like this:"),
  Q("\"Hi [name], hope you are settling in. Would you mind leaving me a quick Google review? It genuinely makes a difference to a small business like mine and it takes about a minute. Here is the link: [your link]. No worries at all if you would rather not.\""),
  P("Ask them to mention the town they bought in if it comes naturally. Do not offer anything in return for a review, and never write one on a client's behalf.")
] },

logo: { match: /logo/i, title: "Get a logo file we can actually use", body: [
  TIME("Five minutes, if you can find the original file."),
  P("A screenshot or a low resolution image cannot be used for artwork. It goes blurry the moment it is enlarged."),
  P("What we need is one of these, in order of preference: an SVG file, a PNG file with a transparent background, or a high resolution JPG at least 2000 pixels wide."),
  P("If a designer made your logo, email them:"),
  Q("\"Please send me the original logo files, ideally an SVG and a transparent PNG, in both full colour and white versions.\""),
  P("If you no longer have a designer, send us whatever you have and we will tell you honestly whether it is usable.")
] },

holding: { match: /holding page/i, title: "Put a holding page on a new domain", body: [
  TIME("Thirty minutes, or ask your web person."),
  P("A blank domain is worse than no domain. Someone who hears your new name and searches for it finds nothing at all."),
  P("A holding page needs only four things: your business name, one sentence saying what you do, a phone number or email, and your regulatory wording."),
  P("If someone manages your website, send them this:"),
  Q("\"Please put a simple holding page on [your new domain] with our business name, a one line description, contact details and our regulatory footer. It does not need a design, it just needs to exist.\"")
] },

utm: { match: /UTM|utm_source/i, title: "Tag your links so you know what is working", body: [
  TIME("One minute per link, once you get used to it."),
  P("A tag is a bit of text added to the end of a link. It tells your analytics where a visitor came from. Without it, everything from social media looks the same and you cannot tell what is working."),
  P("Take your normal web address and add this to the end:"),
  Q("?utm_source=facebook&utm_medium=social"),
  P("Change only the word after utm_source to match where you are posting: facebook, instagram, linkedin, tiktok or email."),
  P("So a Facebook post would link to something like yoursite.co.uk/?utm_source=facebook&utm_medium=social"),
  P("Use the same words every time. If you write Facebook one week and FB the next, your reports will split in two and neither will be right.")
] },

no_website: { match: /No website exists|no web address|There is none\./i, title: "Getting a simple website live", body: [
  TIME("A weekend if you do it yourself, or a fortnight if someone else does."),
  P("You do not need a large website. You need one page that exists, so that when somebody is given your name and looks you up, they find something."),
  P("One page needs six things and nothing more: your business name, one paragraph on what you do and who for, your phone number and email, a booking link, a few words about your experience, and your regulatory wording."),
  N("Buy your domain name if you do not already own one. Names.co.uk, GoDaddy and 123 Reg all do this for around fifteen pounds a year."),
  N("Pick a builder. Squarespace, Wix and GoDaddy all let you build a single page by dragging things around, with no code. Expect ten to twenty pounds a month."),
  N("Choose the simplest template they offer. Resist adding pages. One good page beats six empty ones."),
  N("Write the six things above. Keep it plain and write as you speak."),
  N("Add your regulatory wording to the bottom of the page. Get that from your network first and do not write your own."),
  N("Publish it, then check it on your phone with wifi turned off."),
  P("If that sounds like more than you want to take on, email websites@thewealthyadvisersclub.com and we will look at doing it for you.")
] },

platform: { match: /email platform|Choose an email platform|which one sends/i, title: "Choosing something to send your emails from", body: [
  TIME("An hour to set up."),
  P("Sending marketing emails from Outlook or Gmail causes two problems. There is no unsubscribe link, which you need, and sending to a lot of people at once gets your address marked as spam, which can affect your normal business email too."),
  P("You need a proper email tool. Any of these will do and all have a free tier to start:"),
  P("Brevo, Mailchimp or MailerLite. If you already pay for a CRM such as GoHighLevel, Acre or HubSpot, it almost certainly does this already and you should use that rather than adding another system."),
  N("Sign up and verify your business email address."),
  N("Import your contacts, but only the ones who have agreed to hear from you."),
  N("Set up your sender name and reply address so replies reach you."),
  N("Check the unsubscribe link works by sending yourself a test and clicking it."),
  P("Do not send to your full list until you have sent a test to yourself and read it on a phone.")
] },

permission: { match: /permission basis|re-permission|consent/i, title: "Getting permission before you email your list", body: [
  TIME("One email, then a fortnight of waiting."),
  P("This is the one thing in your pack where getting it wrong has consequences beyond wasted effort. If you are an appointed representative, it lands on your principal as well as you."),
  N("Work out where each contact came from. Someone who enquired and agreed to hear from you is different from a name typed into a spreadsheet years ago."),
  N("If you are not certain, treat it as no."),
  N("Send the permission email in your email plan. It asks people to confirm they want to hear from you."),
  N("Wait two weeks, then send the reminder."),
  N("Email only the people who said yes. Everyone else comes off the list."),
  P("You will lose a good portion of the list and that is the point. What remains is people who want to hear from you, which is worth far more."),
  P("Keep a record of who agreed and when. A simple spreadsheet with the name, the date and how they confirmed is enough, and it is your evidence if anyone ever asks.")
] }
};

function buildHowTo(scanText) {
  const chosen = Object.values(BLOCKS).filter(b => b.match.test(scanText));
  if (!chosen.length) return [];
  const out = [
    H1("How to actually do these things"),
    P("This section exists because the list above tells you what to fix and not how to fix it. Everything here is written to be followed without any technical knowledge."),
    P("Where a job genuinely needs your web developer, we have written the exact message to send them, so you can copy it rather than trying to explain it. If you do not have a web developer, or you cannot get them to respond, email websites@thewealthyadvisersclub.com and we will look at helping.")
  ];
  chosen.forEach(b => { out.push(H2(b.title)); b.body.forEach(x => out.push(x)); });
  out.push(H1("If you only do one thing"));
  out.push(P("Start at the top of the three things to do this week and work down. Do not try to do all of it at once. One item properly finished is worth more than five started."));
  return out;
}

module.exports = { buildHowTo, howNumbering };
