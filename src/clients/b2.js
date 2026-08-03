const { P, FLAG, buildAudit, buildEmail, write, GREY } = require('../lib');
const C = [];

// -------- SUPREME FINANCIAL SOLUTIONS --------
C.push({ file: "Supreme Financial Solutions", gold: "E8722C",
audit: { name: "Supreme Financial Solutions", gold: "E8722C", sub: "A review of your online presence, and the gap where a website should be",
opening: [
"There is no easy way to say this one, so we will say it plainly. You do not have a website.",
"Your intake lists no web address, and your only public presence is a Facebook page. Everything else on this audit follows from that. When someone is told your name and looks you up, which is what almost everyone does before handing over their pension details, they find a Facebook page and nothing else. For a wealth adviser that is a hard sell, because the whole product is trust.",
"That is not a criticism of what you do. Ten years in the industry and an internal award say the advice is sound. It is a criticism of what a stranger can find out about you in thirty seconds, which right now is almost nothing.",
"So this audit is shorter than most, and it is honest about that. Until there is somewhere to send people, social posts and emails have nowhere to land. The single most valuable thing you could do in the next month is get even a simple one page site live with your name, your services, your regulatory details and a way to book.",
"Everything else in this pack still works. The scripts, the post ideas and the email plan are all usable now. They will simply work harder once there is a destination."
],
rows: [
["Website", "0 / 10", "No website exists. Your intake gave no web address.", "Get a single page live with who you are, what you do, your regulatory details and a booking route."],
["Booking route", "1 / 10", "Your stated call to action is a phone number and Facebook messages. There is no link anyone can click.", "A booking link is the fastest fix available and most tools give you one free."],
["Social footprint", "3 / 10", "Facebook is your only channel. You told us you prefer not to be on camera and can post around three times a week.", "Three a week on Facebook, using written and graphic formats, is entirely achievable."],
["Search visibility", "1 / 10", "With no website there is nothing for search engines to find or rank.", "Set up a Google Business Profile this week. It is free and it will appear in search for your name."],
["Proof and trust", "2 / 10", "Ten years and an internal award are real credentials with nowhere public to sit.", "Put them on the site, and start collecting Google reviews once the profile exists."],
["Brand", "2 / 10", "Your intake gives the colour as 'oranger' and the font as 'sans-serif not 100% sure'. The logo supplied was a screenshot.", "We need a proper logo file and two confirmed colours before we can produce branded artwork."],
["Positioning", "5 / 10", "You told us to lead with wealth, and that your clients are working people with several pensions and income over fifty thousand.", "That is a clear enough audience to build everything around. The email plan in this pack does."],
["Compliance presentation", "TBC", "No approved regulatory wording was supplied, and no website exists to display it.", "See the setup checks below."]
],
wins: ["Set up a Google Business Profile. It is free, it takes twenty minutes, and it means your name returns something in search.",
"Send us a proper logo file. A screenshot cannot be used for anything.",
"Create a booking link using whatever calendar you already have, and give us the URL."],
plan: { "Week 1": ["Google Business Profile live.", "Logo file and confirmed brand colours supplied."],
"Week 2": ["Booking link created and shared.", "Start posting on Facebook using the planner and post ideas in this pack."],
"Week 3": ["A single page website live, even a basic one, carrying your regulatory details.", "Ask three recent clients for a Google review."],
"Week 4": ["Review which posts got engagement and do more of those.", "Begin the client sequence in the email plan, once the permission question is settled."] },
checks: ["Website. There is none. This is the largest single gap in your pack.",
"Approved regulatory wording. Not supplied. You are an appointed representative, so this must come from your principal before anything is published.",
"Booking link. Your intake gives a phone number and Facebook. We need a clickable link.",
"Brand assets. The colour is described as 'oranger' and the font as unsure. The logo is a screenshot. All three need replacing before artwork can be produced.",
"Email platform. Your intake says 'concert hub'. We think this may be ConcertHub. Please confirm."]
},
email: { name: "Supreme Financial Solutions", gold: "E8722C", sub: "Wealth first, built around reviews and referrals",
why: ["The earlier version of this plan was built around mortgage reviews and protection gaps. You told us the service to lead with is wealth, so this is rebuilt around that.",
"Your clients are working people with several pensions and income above fifty thousand, and what they need help with is consolidation, investments and setting up pensions. That is a different conversation from a remortgage, and it moves at a different speed.",
"Your own stated goals were more enquiries, more referrals and staying in touch with existing clients. So the first sequence is a client review sequence, which is the most reliable way to generate both referrals and new work from people who already trust you. The second is a nurture sequence for new enquiries.",
"One honest note. Email works much better when there is somewhere to send people. Until a website exists, every call to action here has to be a phone call or a booking link, which loses you some people who would rather look first and speak later."],
before: ["You are an appointed representative and no approved regulatory wording was supplied. Nothing sends until your principal confirms it.",
"Your intake describes the audience as existing clients and new clients but does not confirm a permission basis. Establish who has agreed to marketing email before sending.",
"Pensions and investments are a higher risk area for financial promotions than mortgages. Keep every email general, avoid anything that reads as a recommendation, and have your principal review the sequence before it runs.",
"Confirm your email platform and that it handles unsubscribes properly."],
seqs: [
{ title: "Sequence one: existing clients", intro: "Roughly one a fortnight. The aim is a review booked, and a referral offered without being asked for twice.",
emails: [
{ s: "It has been a while", p: "Worth half an hour of your time", body: ["Hi [first name],","It has been a while since we last looked at things properly together.","Plenty changes in a year. Income, pensions from old jobs, plans that have moved forward or backward. A review is half an hour and it usually turns up at least one thing worth acting on.","Give me a call and we will find a time.","Marcela"] },
{ s: "The old pensions nobody thinks about", p: "Most people have more than they remember", body: ["Hi [first name],","Most people who have had a few jobs have pensions they have half forgotten. Small pots, old schemes, paperwork in a drawer.","Whether bringing them together is right depends entirely on the schemes involved, and sometimes it is not. But knowing what you have is always worth doing.","Happy to go through it with you.","Marcela"] },
{ s: "If you know someone who needs this", p: "A quiet ask", body: ["Hi [first name],","Most of my new clients come from people I already look after.","If someone close to you is trying to make sense of pensions or savings and has nobody sensible to ask, feel free to pass on my details.","Marcela"] },
{ s: "Still here whenever you need me", p: "No rush", body: ["Hi [first name],","No agenda with this one. Just a note to say I am still here.","If anything changes, or you want a second opinion on something, get in touch.","Marcela"] }
] },
{ title: "Sequence two: new enquiries", intro: "Send over about a month. Stop as soon as they book.",
emails: [
{ s: "Thanks for getting in touch", p: "What happens next", body: ["Hi [first name],","Thank you for getting in touch.","The next step is a conversation, not a sales pitch. I want to understand what you have, what you want, and where the gap is between them.","Nothing is decided in a first conversation.","Marcela"] },
{ s: "The question I always start with", p: "It is simpler than you expect", body: ["Hi [first name],","The first question I ask is what you actually want the money for. Retirement at a particular age, helping children, or just knowing you are not getting it wrong.","It sounds obvious. It is also the question most people have never been asked.","Marcela"] },
{ s: "Budget is usually the real objection", p: "And it is a fair one", body: ["Hi [first name],","When people hesitate, it is usually about affordability rather than interest.","That is a fair concern and it is worth saying out loud early, because it changes what is sensible to suggest. There is no point recommending something you cannot comfortably sustain.","Marcela"] },
{ s: "Whenever you are ready", p: "No deadline at my end", body: ["Hi [first name],","I have not heard back, which is completely fine. These decisions take as long as they take.","When you are ready, I am here.","Marcela"] }
] }],
after: ["Everyone moves to a monthly note. Keep it general and useful. In this area the firms that stay in touch without pressuring anyone are the ones that get the call when something finally changes."],
footer: [FLAG("APPROVED REGULATORY WORDING TO BE INSERTED. You are an appointed representative and no legal entity name, FCA number, principal name or approved status wording was supplied on your intake. Do not send until your principal has confirmed it."),
FLAG("CONFIRM: your email platform, listed on the intake as 'concert hub', and that it manages unsubscribes."),
P("Call to action: currently a phone call or a Facebook message. A booking link would materially improve response.", { size: 18, color: GREY })]
}});

// -------- YOUR MORTGAGE ROOM --------
C.push({ file: "Your Mortgage Room", gold: "5F53AF",
audit: { name: "Your Mortgage Room", gold: "5F53AF", sub: "A plain-English review of yourmortgageroom.co.uk",
opening: [
"We looked at yourmortgageroom.co.uk as if we were a self employed thirty something in Brighton buying a first place and slightly dreading the paperwork.",
"The site is substantial. Around 11,000 words, which is far more than most brokers manage, and there is a working booking page behind a clear call to action. That is the hard part done, and it is done.",
"The problem is not volume, it is that the site does not tell anyone who it is for. You told us your clients are first time buyers, the self employed and business owners, and that what they need most is a step by step guide to buying and insuring. That is a specific promise and the site does not make it anywhere obvious.",
"There is also an inconsistency worth sorting. Your intake lists your area as Brighton, then covers South East, South West and London, then describes your ideal clients as based in South East London. Those are three different answers and search engines will believe whichever one appears most often. Pick one and be consistent, because local search rewards it heavily.",
"Lastly, your Facebook link on the intake was submitted as a question rather than a link. We have not guessed at it."
],
rows: [
["Site depth", "8 / 10", "Around 11,000 words. Far more content than most brokers have.", "Nothing to add. The work now is making it findable and focused."],
["Positioning", "4 / 10", "Nothing on the site tells a self employed buyer that you specialise in them.", "A page for self employed buyers and one for first time buyers, each written to that person."],
["Booking route", "8 / 10", "A working booking page exists and the call to action is clear.", "Keep it. Make sure it appears on every page, not just the contact route."],
["Local search", "4 / 10", "Three different geographic answers across your intake. Site schema covers website search but not the business itself.", "Decide the primary area and use it consistently everywhere."],
["Technical basics", "6 / 10", "Site loads properly. Language is set to generic English rather than UK English.", "Set the language to en-GB."],
["Proof and trust", "5 / 10", "Third best rated broker in Brighton, best in postcode ESTA, bronze in county. Strong and underused.", "Put the awards where a nervous first time buyer sees them immediately."],
["Social footprint", "5 / 10", "Instagram and Google Business are the priorities. Posting every few days is realistic and you are somewhat comfortable on camera.", "Short walkthroughs of the buying process would suit both your audience and your comfort level."],
["Compliance presentation", "5 / 10", "A Financial Conduct Authority reference appears on the site. Approved status wording was not supplied on your intake.", "Supply the approved wording so it can be applied consistently."]
],
wins: ["Decide your primary area, whether that is Brighton or South East London, and use it consistently everywhere.",
"Set the site language to UK English.",
"Put your three awards somewhere a first time buyer sees them in the first ten seconds."],
plan: { "Week 1": ["Primary area decided and applied across site, Google Business and social profiles.", "Site language switched to en-GB."],
"Week 2": ["Self employed buyers page drafted.", "Awards moved to the home page."],
"Week 3": ["First time buyer page drafted, written as a step by step guide.", "Start posting using the planner in this pack."],
"Week 4": ["Ask recent clients for Google reviews.", "Review which posts drove clicks to the booking page."] },
checks: ["Approved regulatory wording. Not supplied on your intake. Required before anything regulated goes out.",
"Facebook link. Your intake gave 'Your mortgage room?' rather than a URL. We need the actual link.",
"Primary trading area. Three different answers appear across your intake.",
"Brand colours. Given as 7DE0E1 and 5F53AF without hash symbols. We have read them as hex codes. Confirm.",
"Email start. You said you would focus on this once you have the confidence to take on another broker. The plan below is ready whenever you are."]
},
email: { name: "Your Mortgage Room", gold: "5F53AF", sub: "First time buyers and the self employed, exactly as you asked",
why: ["You told us to lead with first time buyers and the self employed, and that what those people need most is a step by step guide to buying a property and insuring what they have. So that is what this plan is: a guide delivered by email rather than a set of promotional messages.",
"It works because it matches the actual problem. You said the main thing holding your clients back is not knowing the process. Someone who does not know the process does not want a call to action, they want to understand what happens next. Give them that and the call books itself.",
"There are two sequences. The first walks a first time buyer through the journey. The second speaks to self employed buyers and business owners, where the anxiety is different and specific.",
"You also mentioned wanting to grow to the point of hiring another broker. Sequences like these are what make that possible, because they do the early education without taking your time."],
before: ["Approved regulatory wording was not supplied. It must be in place before anything sends.",
"Your intake says your list is subscribed, which is the right footing. Keep the unsubscribe working in GHL.",
"Use the merge field for the first name rather than typing it. GHL handles this and it saves errors.",
"Nothing in these emails should promise a rate, a product or an outcome."],
seqs: [
{ title: "Sequence one: first time buyers", intro: "Weekly, five emails. Written as a walkthrough rather than a pitch.",
emails: [
{ s: "What actually happens when you buy a house", p: "Part one of five", body: ["Hi {{contact.first_name}},","Over the next few weeks I am going to walk you through what actually happens when you buy a house, in order, in plain English.","Part one is the bit before you look at anything. Getting a proper decision in principle, understanding what you can borrow and why, and knowing what a lender will ask for.","Most people start by viewing houses. It is more comfortable to start here.","Charlotte"] },
{ s: "The offer, and what happens after it", p: "Part two", body: ["Hi {{contact.first_name}},","You have had an offer accepted. It feels like the end of something and it is closer to the beginning.","What follows is the full application, the valuation, and the legal work happening in parallel. The valuation is the part people worry about most and understand least.","Part three covers the paperwork.","Charlotte"] },
{ s: "The paperwork, and why lenders want it", p: "Part three", body: ["Hi {{contact.first_name}},","Payslips, bank statements, identification, sometimes accounts. It feels intrusive and there is a reason for each one.","The single biggest cause of delay is documents arriving in pieces over three weeks. Getting them together early is the most useful thing you can do.","Charlotte"] },
{ s: "Protecting what you have just bought", p: "Part four", body: ["Hi {{contact.first_name}},","This is the part almost everyone skips, and it is the part that matters if something goes wrong.","You have committed to a mortgage for decades. Protection is about what happens to that commitment if your income stops. It does not have to be complicated or expensive, but it should be a decision rather than an omission.","Charlotte"] },
{ s: "Completion, and what comes next", p: "Part five", body: ["Hi {{contact.first_name}},","Completion day, keys, and the bit nobody tells you: put a note in your calendar for when your fixed rate ends.","That is the whole process. If you want to talk any of it through properly, book a time and we will go through where you actually are.","Charlotte"] }
] },
{ title: "Sequence two: self employed and business owners", intro: "Weekly, four emails. Different anxieties, different answers.",
emails: [
{ s: "Being self employed is not the problem", p: "Despite what you have been told", body: ["Hi {{contact.first_name}},","Plenty of self employed people assume a mortgage will be difficult or impossible. Usually it is neither. It is just different.","What changes is what a lender looks at and how many of them will look at it properly.","Charlotte"] },
{ s: "What lenders actually look at", p: "It is not one number", body: ["Hi {{contact.first_name}},","Different lenders take genuinely different views. Some look at salary and dividends, some at net profit, some at the most recent year and some at an average.","That variation is why a decline from one lender tells you very little about the others.","Charlotte"] },
{ s: "One year of accounts", p: "Not automatically a no", body: ["Hi {{contact.first_name}},","If you have one year of trading behind you, you have fewer options rather than none.","It is worth having the conversation rather than assuming you need to wait another year, because sometimes waiting is the right answer and sometimes it costs you a house.","Charlotte"] },
{ s: "When you are ready", p: "Book whenever suits", body: ["Hi {{contact.first_name}},","No pressure with this one.","When you want to know where you actually stand rather than guessing, book a time and we will work it out properly.","Charlotte"] }
] }],
after: ["Everyone moves to a monthly email. Keep it useful: something about the local market, a change that affects buyers, a reminder about fixed rates ending. Weekly was your stated goal and monthly is more sustainable once the sequences have run."],
footer: [FLAG("APPROVED REGULATORY WORDING TO BE INSERTED. You are an appointed representative and no legal entity name, FCA number, principal name or approved status wording was supplied on your intake."),
P("Booking link: https://www.yourmortgageroom.co.uk/book-appointment", { size: 18, color: GREY }),
P("Sent from charlotte@yourmortgageroom.co.uk. Unsubscribe handled by GHL.", { size: 18, color: GREY })]
}});

// -------- MORTGAGE MATTERS SOLUTIONS --------
C.push({ file: "Mortgage Matters Solutions", gold: "C77A9C",
audit: { name: "Mortgage Matters Solutions", gold: "C77A9C", sub: "A plain-English review, written while your site was offline",
opening: [
"We need to open with something you should know. When we checked mortgagematterssolutions.co.uk it returned a server error rather than a web page. Not a slow page, not a broken layout, an error.",
"That may be temporary and it may have been fixed by the time you read this. But it matches what you told us yourself, which is that the current site does nothing for you and you need a better one. It is doing rather less than nothing if it is down.",
"That single fact reorders everything else. You have around a thousand clients you do not email regularly, referrals still coming from Staffordshire while you are now based in Kent, and thirty years in the industry behind you. The raw material is excellent. There is just nowhere for any of it to point.",
"You are on the With Website package, so a new site is already part of what you have bought. Everything in this audit is written on the basis that it is coming.",
"One more thing worth saying, because you asked for our opinion on brand rather than telling us what you wanted. Grey with some pink is a reasonable starting point, but the more useful decision is tone. Everything you have told us points at reassurance and low fees for people who find the process confusing. That is a strong position and it should drive the design rather than the other way round."
],
rows: [
["Website", "1 / 10", "The site returned a server error when we checked. You describe it yourself as doing nothing for you.", "The new site in your package is the fix. Prioritise it above everything else here."],
["Back book", "2 / 10", "Around a thousand clients who are not emailed regularly. That is the most valuable asset you have.", "See the email plan. This is where your next twelve months of business is sitting."],
["Booking route", "2 / 10", "Your stated call to action is 'enquire' with no link supplied.", "The new site needs a booking route, not just a form."],
["Geography", "3 / 10", "Based in Kent, client base and referrals still largely Staffordshire. Nothing online reflects either clearly.", "Decide whether you are a Kent broker, a Staffordshire broker or a national one, and say so plainly."],
["Proof and trust", "5 / 10", "In the industry since 1994, full adviser status, fees materially lower than most brokers and none for returning clients.", "The fee position is a genuine differentiator. Say it out loud on the new site."],
["Social footprint", "3 / 10", "Google Business, Facebook and Instagram are the priorities. Twice a week is realistic with limited camera use.", "Twice a week is achievable. Written and graphic posts will carry it."],
["Positioning", "6 / 10", "You told us clients most need help understanding the process, and you see a lot of adverse credit, low deposit and shared ownership enquiries.", "Those three topics should shape both the site and the content plan."],
["Compliance presentation", "TBC", "Approved regulatory wording was not supplied and the site was unreachable, so we could not verify what is currently displayed.", "See the setup checks below."]
],
wins: ["Check whether your website is actually down and, if so, when it went down and who noticed.",
"Decide your primary trading area. Kent and Staffordshire cannot both be the answer online.",
"Start gathering consent for emailing your existing clients. That list is worth more than anything else in this pack."],
plan: { "Week 1": ["Website status established and the new build prioritised.", "Primary trading area decided."],
"Week 2": ["Approved regulatory wording obtained from your principal.", "Begin the consent process for the client list."],
"Week 3": ["Set up a Google Business Profile properly if it is not already, and ask returning clients for reviews.", "Start posting twice weekly using the planner."],
"Week 4": ["Site content drafted around the three topics you named: the process, adverse credit and low deposit options.", "Review which posts got engagement."] },
checks: ["Website status. The site returned a server error when we checked. Confirm whether it is live.",
"Approved regulatory wording. Not supplied. Required before anything is published.",
"Booking or enquiry link. None supplied on your intake.",
"CRM. Your intake says Primis are due to provide one and you currently work from a spreadsheet. Nothing automated can be built until it exists.",
"Email permission basis for the back book. Marked as not sure. This is the single most important open item in your pack."]
},
email: { name: "Mortgage Matters Solutions", gold: "C77A9C", sub: "Your thousand clients, approached properly",
why: ["You told us your priority is contacting your existing client base of around a thousand people who you do not email regularly. That is the right instinct and it is the most valuable thing available to you.",
"It also comes with the biggest risk in your pack. You said you are not sure about the permission basis for that list. Emailing a thousand people who have not agreed to hear from you is a genuine regulatory problem, and it is worse for a firm that is an appointed representative because it lands on your principal too.",
"So this plan does it properly. It starts with a re-permission email, which asks people to confirm they want to hear from you. You will lose some of the list. What remains will be worth far more, both legally and in response rates.",
"After that, the plan runs on what you told us clients actually need: understanding the process, adverse credit, low deposits and shared ownership. Not product pushes."],
before: ["Do not email the full back book until the re-permission step below has run.",
"Approved regulatory wording was not supplied. It must be in place first.",
"You do not currently have a CRM. Whatever you use must handle unsubscribes automatically. A spreadsheet cannot.",
"Keep a record of who confirmed and when. That record is your evidence if anyone ever asks."],
seqs: [
{ title: "Sequence one: re-permission", intro: "This runs once, before anything else. Two emails, a fortnight apart.",
emails: [
{ s: "Would you like to hear from me?", p: "A straight question, easy to answer", body: ["Hi [first name],","I have looked after your mortgage at some point over the last few years, and I have been terrible at staying in touch since.","I would like to change that, but only if you want me to. So this is me asking rather than assuming.","If you would like the occasional useful email about rates, the process and the things worth knowing before your fixed rate ends, click below and that is all it takes.","If not, do nothing at all and you will not hear from me again.","Nicola"] },
{ s: "Last time I will ask", p: "Then I will leave you alone", body: ["Hi [first name],","I wrote a couple of weeks ago asking whether you would like to hear from me occasionally. I have not heard back, so this is the last time I will ask.","One click below and you are on the list. Ignore this and you are not, and that is completely fine.","Either way, if your fixed rate is coming to an end, get in touch. There is no fee for returning clients.","Nicola"] }
] },
{ title: "Sequence two: the ongoing plan, for those who confirmed", intro: "Monthly. Built around what you told us clients actually need help with.",
emails: [
{ s: "When your fixed rate ends", p: "The bit worth diarising", body: ["Hi [first name],","The single most useful thing you can do is know the date your fixed rate ends and start looking six months before it does.","Six months gives you options. Six weeks gives you whatever is available.","If you are not sure of your date, reply and I will look it up.","Nicola"] },
{ s: "If your credit is not perfect", p: "It matters less than you think", body: ["Hi [first name],","Missed payments, a default a few years back, a bit of history you are not proud of. It comes up far more often than people imagine.","It narrows the options rather than closing them, and how much depends on how old it is and what it was. It is worth asking rather than assuming.","Nicola"] },
{ s: "Smaller deposits than you would expect", p: "What is actually available", body: ["Hi [first name],","I am seeing a lot more enquiries about lower deposits and shared ownership than I used to, mostly from people who assumed they needed far more saved than they do.","If someone in your family is stuck on this, it is worth a conversation before they give up on the idea.","Nicola"] },
{ s: "No fee if you have been here before", p: "Worth saying out loud", body: ["Hi [first name],","Something I probably do not say often enough. Returning clients do not pay me a fee.","My fees are lower than most brokers to begin with, and if I have helped you before there is no fee at all.","Nicola"] },
{ s: "If someone you know is stuck", p: "Pass my details on", body: ["Hi [first name],","Most of my work comes from recommendations rather than advertising, which is how I would rather it stayed.","If someone you know is finding the process confusing or has been told no somewhere, send them my way.","Nicola"] }
] }],
after: ["Keep it monthly. This is a back book, not a prospect list, and over-emailing it is how you lose the people you spent years earning.",
"Anyone who replies about a rate ending comes out of the sequence and into your diary."],
footer: [FLAG("APPROVED REGULATORY WORDING TO BE INSERTED. You are an appointed representative and no legal entity name, FCA number, principal name or approved status wording was supplied on your intake."),
FLAG("DO NOT SEND to the back book until the re-permission sequence has run and consent is recorded."),
P("Booking or enquiry link: to be supplied. None was given on your intake.", { size: 18, color: GREY })]
}});

// -------- BESPOKE HOME FINANCE --------
C.push({ file: "Bespoke Home Finance", gold: "1F4E79",
audit: { name: "Bespoke Home Finance", gold: "1F4E79", sub: "A plain-English review of bespokehomefinance.co.uk",
opening: [
"We looked at bespokehomefinance.co.uk as if we were a nurse in Edinburgh buying a first flat, which is close enough to who you told us you want. You are Edinburgh based and cover mostly Scotland while taking work across the whole of the UK, so both of those need to be visible.",
"You have over 300 five star reviews across VouchedFor and Google. That is a genuinely uncommon number and it is the most persuasive thing about your business by a distance. Nothing on your home page makes anything like enough of it.",
"The site itself is light. Around 1,650 words in total, which is thin for a firm that has been going since 2020 and an adviser who has been in the industry since 2002. There is analytics installed, which is good, and the language is set to US English, which is a two minute fix.",
"You told us you hate the word expert and prefer to be straight talking, including telling clients when they are getting something wrong. That is a real position and it should be visible on the site. At the moment the site does not sound like the person you described in your intake, and the person you described is more compelling than the site.",
"One practical point. Your logo was supplied as an SVG, which is ideal for the web and awkward for some social tools. We will need a PNG version as well."
],
rows: [
["Proof and trust", "4 / 10", "Over 300 five star reviews across two platforms. Almost invisible on the site.", "Put the review count on the home page, high up. It is your strongest asset."],
["Site depth", "3 / 10", "Around 1,650 words across the site for a firm with your track record.", "A page each for first time buyers and for protection, written in your own voice."],
["Voice", "4 / 10", "You describe yourself as straight talking and willing to tell clients what they are doing wrong. The site does not sound like that.", "Rewrite the home page in the voice you used on your intake form. It was better."],
["Technical basics", "6 / 10", "Analytics installed and schema present. Language set to US English.", "Switch the site language to en-GB."],
["Booking route", "3 / 10", "Contact is by email, form or phone. No booking link was supplied on your intake.", "Add a booking link, particularly given your audience works shifts."],
["Audience focus", "5 / 10", "You named nurses, teachers, civil servants and medical professionals, mainly in Scotland but UK wide. Nothing on the site speaks to them.", "One page for public sector and healthcare buyers in Scotland. It is a real niche and almost nobody claims it."],
["Social footprint", "5 / 10", "Facebook, Instagram, LinkedIn and Google Business. Daily posting is your stated ambition and you are somewhat comfortable on camera.", "Daily is ambitious. Three or four a week done well beats seven done badly."],
["Compliance presentation", "6 / 10", "Financial Conduct Authority references appear on the site. Approved status wording was not supplied on your intake.", "Supply the approved wording so it can be applied consistently."]
],
wins: ["Put your review count on the home page. Over 300 five star reviews is the headline, not a footnote.",
"Switch the site language to UK English.",
"Send us a PNG version of your logo alongside the SVG."],
plan: { "Week 1": ["Review count on the home page.", "Site language switched to en-GB and PNG logo supplied."],
"Week 2": ["Home page rewritten in your own voice rather than generic broker copy.", "Approved regulatory wording obtained from your principal."],
"Week 3": ["A page for healthcare and public sector buyers.", "Start posting using the planner in this pack."],
"Week 4": ["Add a booking link, particularly for shift workers who cannot call during the day.", "Review which posts drove enquiries."] },
checks: ["Approved regulatory wording. Not supplied on your intake. Required before anything regulated is published.",
"Booking link. None supplied. Your stated call to action is email, form or phone.",
"Brand fonts. Your intake said you do not know. Choose one heading and one body font.",
"Logo format. SVG only. A PNG is needed for social tools.",
"Email. You told us you do not want to use email at all. The plan in this pack is built on that basis. See it before deciding finally."]
},
email: { name: "Bespoke Home Finance", gold: "1F4E79", sub: "Built for someone who told us they do not want to email",
why: ["You told us plainly that you do not want to use email. We have taken that seriously rather than ignoring it, so this is not a standard campaign plan.",
"What follows is the smallest useful version. Three emails that need to exist whether or not you ever run a campaign, plus one optional sequence you can switch on later if you change your mind.",
"The three that matter are the ones that get sent to individual people at specific moments: after an enquiry, after completion, and before a fixed rate ends. Those are not marketing. They are the emails a well run brokerage sends anyway, and they are usually the difference between a client who comes back and one who does not.",
"The optional sequence is aimed at nurses, teachers and civil servants, since that is the audience you named. It is there if you want it and nothing breaks if you never use it."],
before: ["Approved regulatory wording was not supplied and must be in place before any of these go out, including the individual ones.",
"Your intake gives Mortgage Brain as your CRM. Check whether it can send and track these, or whether they go manually from your inbox.",
"The three core emails go to individual clients in the course of business, which is a different footing from marketing. The optional sequence is marketing and needs consent."],
seqs: [
{ title: "The three that should exist regardless", intro: "Sent to individuals at specific moments. Not a campaign.",
emails: [
{ s: "Thanks for getting in touch", p: "What happens next, and what I will need", body: ["Hi [first name],","Thanks for getting in touch.","Before we speak it is worth knowing what I will ask for, so you are not scrabbling for it on the call. Last three months of payslips and bank statements, identification, and if you are self employed then your last two years of accounts or tax calculations.","I will be straight with you about what is realistic. If something in your situation is going to cause a problem, I would rather tell you now than three weeks in.","James"] },
{ s: "You are in", p: "And two things before I let you go", body: ["Hi [first name],","Completion done. Congratulations, genuinely.","Two things before I get out of your way. Put the date your fixed rate ends in your calendar now, and set a reminder six months before it. And if we did not sort your protection, that is the one loose end worth tying off.","If anyone you know is going through the same thing, send them my way. Most of my work comes that way and I would rather it stayed that way.","James"] },
{ s: "Your rate ends in six months", p: "Time to look, not time to panic", body: ["Hi [first name],","Your fixed rate ends in around six months, which is exactly the right time to start looking.","Six months out you have options. Six weeks out you have whatever is left. There is no cost or obligation in having the conversation now.","Reply and we will get a time in.","James"] }
] },
{ title: "Optional: nurses, teachers and civil servants", intro: "Only if you decide to run a campaign later. Four emails, weekly, and consent is required first.",
emails: [
{ s: "Shift patterns and mortgage applications", p: "A common problem with a simple answer", body: ["Hi [first name],","If your income includes unsocial hours, bank shifts or overtime, some lenders count it and some do not.","That single difference changes what you can borrow by a surprising amount, and it is why two lenders can give you very different answers on the same payslips.","James"] },
{ s: "What I will tell you honestly", p: "Including when the answer is wait", body: ["Hi [first name],","I will tell you if I think you should wait. Sometimes six months of tidying up a bank statement changes the outcome enough to be worth it.","I would rather say that than put you through an application that is going to fail.","James"] },
{ s: "Protection, in plain terms", p: "The part people skip", body: ["Hi [first name],","Sick pay in public sector roles is usually better than average, which is exactly why people assume they do not need to think about this.","Better than average still runs out. It is worth knowing when yours does before you need to.","James"] },
{ s: "Whenever you are ready", p: "No pressure", body: ["Hi [first name],","No agenda with this one.","If you want to know where you stand rather than guess, get in touch and we will work it out. If not, that is fine too.","James"] }
] }],
after: ["If you never run the optional sequence, the three core emails alone will still improve retention and referrals. Those three are the priority."],
footer: [FLAG("APPROVED REGULATORY WORDING TO BE INSERTED. You are an appointed representative and no legal entity name, FCA number, principal name or approved status wording was supplied on your intake."),
P("Sent from james@bespokehomefinance.co.uk.", { size: 18, color: GREY }),
P("Booking or enquiry link: to be supplied. None was given on your intake.", { size: 18, color: GREY })]
}});

(async () => { for (const c of C) { await write(`07 Online Presence Audit v0.7 - ${c.file}.docx`, buildAudit(c.audit)); await write(`05 Email Plan v0.7 - ${c.file}.docx`, buildEmail(c.email)); } console.log('batch2 done:', C.length * 2, 'files'); })();
