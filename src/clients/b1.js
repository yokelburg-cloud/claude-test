const { P, FLAG, buildAudit, buildEmail, write, GREY } = require('../lib');

const C = [];

// ---------------- CITYGATE FINANCIAL PLANNING ----------------
C.push({ file: "Citygate Financial Planning", gold: "CA9F36",
audit: { name: "Citygate Financial Planning", gold: "CA9F36", sub: "A plain-English review of citygatefp.co.uk",
opening: [
"We looked at citygatefp.co.uk as if we were a 42 year old lawyer on a good income who has too much sitting in a current account and a vague sense they should be doing something about it. That is who you told us you want.",
"The firm has genuine substance. Eleven years, directly authorised, and a client story in your intake that is one of the best we have read on this programme: a 62 year old who thought she could not help her daughter with a deposit and ended up doing that, moving to Devon and working less. That is what financial planning is for, and it is the sort of thing people remember.",
"None of it is doing any work online. Your home page carries around 2,500 words and we could not find Google Analytics anywhere on the site, so you have a HubSpot booking link and no way of knowing whether anyone reaches it. That is the first fix, because everything else on this list is unmeasurable without it.",
"Two other things. Your site language is set to US English, which is a small change that quietly affects UK search. And the brand colour list on your intake includes #90909, which is not a valid colour code. It is five characters where six are needed, so it is either #909090 or #090909. We have not guessed."
],
rows: [
["Measurement", "1 / 10", "No analytics or tag manager found on the site, despite a HubSpot booking link being your main call to action.", "Install analytics and set the consultation booking as a tracked conversion."],
["Proof and storytelling", "3 / 10", "The Devon client story is excellent and is nowhere on the site. Your Verve Awards finalist place is recent and current.", "Put one anonymised client story on the home page. It will do more than any amount of service copy."],
["Positioning", "5 / 10", "The site speaks to financial planning broadly. You told us your client is a 35 to 50 year old lawyer on six figures.", "Write for that person specifically. The people you want will recognise themselves."],
["Technical basics", "5 / 10", "Site loads properly and schema markup is present. Language is set to US English.", "Switch the site language to en-GB."],
["Lead capture", "6 / 10", "A HubSpot consultation link exists and works, which puts you ahead of many.", "Make it visible above the fold, not buried on a contact page."],
["Content", "4 / 10", "You listed a dozen questions clients actually ask. None of them are answered anywhere findable on the site.", "One question, one page. Start with 'Am I on track to retire when I want to?'"],
["Social footprint", "4 / 10", "Instagram, Facebook and LinkedIn are the priority. Five posts a week is the stated ambition with limited camera use.", "Lean on written and graphic formats. Five a week is realistic without being on camera."],
["Compliance presentation", "8 / 10", "You supplied complete approved wording including complaints route and the Financial Ombudsman details.", "Keep it on everything. It is better than most firms manage."]
],
wins: ["Install Google Analytics and track the consultation booking link as a conversion.",
"Confirm the correct hex code for the colour written as #90909 on your intake. We are not guessing at brand colours.",
"Put one anonymised client story on the home page."],
plan: { "Week 1": ["Analytics live, booking link tracked.", "Brand colour confirmed and applied consistently."],
"Week 2": ["Site language switched to en-GB.", "First client story drafted and approved internally for use."],
"Week 3": ["Booking link moved above the fold.", "Start posting using the planner and the 50 post ideas in this pack."],
"Week 4": ["Publish the first client question page.", "Check analytics for how many people reached the booking link."] },
checks: ["Brand colour. The intake lists #90909, which is not a valid six character hex code. Confirm whether it is #909090 or #090909.",
"Logo file. The file supplied was a footer JPG intended for a Moneyinfo footer. We need a high resolution logo, ideally transparent PNG or SVG.",
"Sender identity. The intake was submitted by Miles, the sender is Guy Skinner, and the booking link is Guy's. Confirm who the emails come from and who handles replies.",
"Email permission basis. Marked unsure on your intake. Nothing goes to a client list until this is settled.",
"This pack was built after the main production run, so there is no earlier version to compare against. Everything here is new."]
},
email: { name: "Citygate Financial Planning", gold: "CA9F36", sub: "Financial planning first, written for the client you actually want",
why: ["You told us the service to promote first is financial planning, and that anything overly sales or product focused is not you. So this plan does not push products. It answers questions.",
"That is not a soft choice. You gave us a list of the questions your clients genuinely ask, from whether they are saving enough through to how many more years they need to keep earning before they can stop. Those questions are the plan. Each email takes one and answers it honestly, which is the same thing you do in a first meeting.",
"There are two sequences. The first is for people who enquire or download something and have not yet booked. The second is for professional introducers, because lawyers are your target client and the people who already advise them are the shortest route to them.",
"Nothing here recommends a product, names an investment or implies a return. That is deliberate and it is also what keeps this compliant."],
before: ["Your email permission basis is marked unsure. Establish which contacts have agreed to marketing before anything goes to a client list.",
"Your approved regulatory wording, which you supplied in full, goes on every email. It is reproduced at the end of this document.",
"Nothing in here constitutes advice or a recommendation. Keep it that way when you edit.",
"Confirm whether these send from Guy or from a general firm address, and who monitors replies."],
seqs: [
{ title: "Sequence one: enquirers who have not booked", intro: "Send over roughly six weeks. Stop the sequence as soon as someone books.",
emails: [
{ s: "The question most people are afraid to ask", p: "Am I actually on track?", body: ["Hi [first name],","Thank you for getting in touch.","The question almost everyone wants answered first is whether they are on track, and most people avoid asking it because they are worried about the answer.","In our experience the answer is usually less frightening than the not knowing. Sometimes people are further ahead than they thought. Sometimes they are behind and it is fixable with changes that are smaller than they feared.","Either way, knowing beats guessing.","Guy"] },
{ s: "Too much sitting in the current account", p: "The most common thing we see", body: ["Hi [first name],","The single most common pattern we see in people on good incomes is a large balance sitting in a current account doing nothing, because nobody has ever helped them decide what it is for.","It is not carelessness. It is that the decision is genuinely difficult and there is always something more urgent.","That decision is most of what a first conversation with us is about.","Guy"] },
{ s: "Allowances people do not use", p: "Quietly expensive", body: ["Hi [first name],","Every year a set of allowances resets whether or not anyone used them. Pension contributions, ISA subscriptions, and for higher earners the tapered annual allowance, which is complicated enough that plenty of people simply do not engage with it.","None of that is exotic planning. It is the ordinary housekeeping that gets missed when work is busy.","Guy"] },
{ s: "Working out what you actually need", p: "Rather than a number someone else picked", body: ["Hi [first name],","How much do you need to earn to live the life you want? Most people have never worked it out, so they aim at a number that came from somewhere else entirely.","Cash flow modelling answers this properly. It is the part of our work clients tell us changed how they think, and almost nobody comes to us asking for it because they do not know it exists.","Guy"] },
{ s: "Could you work less?", p: "A question worth asking earlier than you think", body: ["Hi [first name],","One of our clients came to us assuming she had to keep working at full intensity for years. The modelling showed she did not. She reduced her hours, helped her daughter buy a home, and moved to where she had always wanted to live.","Nothing about her finances changed that week. What changed was that she could see them clearly.","If you would like that clarity, the first conversation is free and there is no obligation after it.","Guy"] }
] },
{ title: "Sequence two: professional introducers", intro: "For solicitors, accountants and others advising the same clients. Weekly, stop on reply.",
emails: [
{ s: "The clients we look after", p: "An introduction from a City firm", body: ["Hi [first name],","I am Guy Skinner at Citygate Financial Planning in the City. We have been advising for around eleven years, we are directly authorised, and most of our clients are lawyers and business owners in their late thirties and forties.","Not asking for anything today. Just worth knowing who to call when a client's financial life gets more complicated than their income suggests it should be.","Guy"] },
{ s: "When a client comes into money", p: "The moment good advice matters most", body: ["Hi [first name],","A sale, a settlement, an inheritance, a partnership buy-in. The money arrives and the decisions arrive with it, usually at the worst possible moment emotionally.","That is exactly when we are most useful, and exactly when people are most likely to do nothing for two years.","If you have a client in that position, we are happy to talk to them.","Guy"] },
{ s: "What we do that clients do not ask for", p: "And value most afterwards", body: ["Hi [first name],","Clients come to us with a pension question. What changes things is usually the cash flow modelling, which almost nobody requests because they do not know to ask.","It answers when they can stop, what they can afford, and what would happen if something went wrong. It is the difference between managing money and planning a life.","Guy"] },
{ s: "How a referral works", p: "Short version", body: ["Hi [first name],","You pass on our details, or ask whether your client minds us calling. The first conversation is free and carries no obligation. We tell you nothing about their finances, and if we are not the right fit for them we say so.","Guy"] },
{ s: "Last one from me", p: "My details, whenever they are useful", body: ["Hi [first name],","I will leave it there rather than keep writing.","If a client ever needs someone to help them make sense of the whole picture rather than sell them a product, my details are below.","All the best,","Guy"] }
] }],
after: ["Everyone who does not book moves to a monthly email. Keep answering questions rather than promoting services. This audience is patient and slow, and the firms that stay useful for a year are the ones that get the call.",
"Anyone who books comes out of the sequence entirely."],
footer: [P("Citygate Financial Planning Limited (trading as Citygate Financial Planning) is registered in England and Wales no. 9188423. Registered Office: 80 Coleman St, City of London, London EC2R 5BJ. Authorised and regulated by the Financial Conduct Authority. Citygate Financial Planning Limited is entered on the Financial Services Register under reference 647956. If you wish to register a complaint, please write to us at the address above or email us at plan@citygatefp.co.uk. A summary of our internal procedures for the reasonable and prompt handling of complaints is available on request, and if you cannot settle your complaint with us, you may be entitled to refer it to the Financial Ombudsman Service at www.financial-ombudsman.org.uk or by contacting them on 0800 0234 567. The information contained in this website is subject to the UK regulatory regime and is therefore intended for consumers based in the UK.", { size: 18 }),
P("Booking link: https://meetings-eu1.hubspot.com/guy-skinner/initial-call", { size: 18, color: GREY }),
FLAG("CONFIRM: sender identity and reply handling. Intake submitted by Miles Mitchell, sender listed as Guy Skinner.")]
}});

// ---------------- SKYLARK WEALTH MANAGEMENT ----------------
C.push({ file: "Skylark Wealth Management", gold: "1B2A4A",
audit: { name: "Skylark Wealth Management", gold: "1B2A4A", sub: "A plain-English review of skylarkwealth.co.uk",
opening: [
"We looked at skylarkwealth.co.uk as if we were a Cardiff company director in our fifties who had just started thinking properly about what happens to the business and the house when we are gone.",
"The technical foundations here are better than most. Analytics and tag manager are both installed, the site carries FinancialService schema with a postal address attached, and the regulatory position is clearly stated. Someone has done this properly.",
"The gap is size and focus. The site runs to around 2,400 words in total, which is thin for a firm offering wealth management, inheritance tax and estate planning, pensions, investments, mortgages and protection. And you told us the service to lead with is inheritance tax and estate planning, which is not what the site leads with.",
"That matters more than it sounds. Inheritance tax planning is the thing people search for at a specific and emotional moment, usually after a death in the family or a conversation with an accountant. If nothing on your site meets that search, the enquiry goes to whoever does.",
"You also told us plainly that bought leads have not worked and that your business comes from an accountancy introducer and referrals from existing clients. That is a strong signal, and this pack takes it seriously rather than pushing you back towards paid traffic."
],
rows: [
["Service focus", "3 / 10", "Inheritance tax and estate planning is your stated lead service and has no meaningful presence on the site.", "Build a proper inheritance tax and estate planning page. It is the single highest value page you could add."],
["Site depth", "3 / 10", "Around 2,400 words across the whole site for a firm offering eleven distinct services.", "One page per service area, starting with the two that make you money."],
["Technical basics", "9 / 10", "Analytics and tag manager installed, correct language setting, FinancialService schema with address in place.", "Nothing urgent. Keep it."],
["Lead capture", "4 / 10", "Your intake gives the homepage as the booking link, which means there is no booking route as such.", "Add a real booking link and give us the URL."],
["Proof and trust", "4 / 10", "The accountancy introducer relationship and client referrals are your proven channels and are invisible on the site.", "A short testimonial section, and a page explaining how you work with accountants."],
["Introducer channel", "5 / 10", "One accountancy introducer already produces work. There is nothing designed to attract a second.", "This is where the email plan in this pack focuses."],
["Social footprint", "4 / 10", "Twice weekly is the stated realistic frequency, with limited camera use.", "Twice weekly is achievable. Written and graphic formats will carry it."],
["Compliance presentation", "7 / 10", "Financial Conduct Authority references appear on the site. Approved status wording was not supplied on your intake.", "Supply the approved wording so it can be applied consistently."]
],
wins: ["Give us a real booking link. The homepage is not a booking route.",
"Start the inheritance tax and estate planning page. It is the service you told us to lead with.",
"Ask your existing accountancy introducer for a short written testimonial. It is the most persuasive thing you could put in front of the next accountant."],
plan: { "Week 1": ["Booking link created and supplied.", "Inheritance tax and estate planning page drafted."],
"Week 2": ["Page live with a clear next step on it.", "Approved regulatory wording confirmed and applied."],
"Week 3": ["Accountant introducer sequence started, using the email plan in this pack.", "Begin posting twice weekly using the planner."],
"Week 4": ["Review analytics for traffic to the new page.", "Draft a second service page, most likely pensions or company director planning."] },
checks: ["Booking link. Your intake gives the homepage. We need the actual booking URL.",
"Approved regulatory wording. Not supplied on your intake. Required before anything regulated is published.",
"Sender address. The intake gives an sjpp.co.uk address as the sender while the business is Skylark Wealth Management Ltd. Confirm which address client email should come from, and that your network is content with it.",
"Brand fonts. Aptos is stated. Confirm it is available to whoever produces your artwork.",
"Email permission basis. Marked unsure. Nothing goes to a client list until it is settled."]
},
email: { name: "Skylark Wealth Management", gold: "1B2A4A", sub: "Inheritance tax and estate planning first, accountants at the centre",
why: ["The earlier version of this plan was built around remortgage reviews and protection gaps. That was wrong for you, and it is corrected here.",
"You told us the service to promote first is inheritance tax and estate planning, and that what your clients need most help with is saving tax. The plan now leads with that. Your mortgage and protection content still has a place, because first time buyers and portfolio landlords are on your ideal client list, but it is no longer the whole plan.",
"You also told us something more useful than you may realise: bought leads did not work, and your business comes from an accountancy introducer and client referrals. So the main sequence here goes to accountants. An accountant is in the room at the exact moment someone realises their estate is going to be taxed, and they almost never have a good answer to give.",
"The second sequence goes to existing clients, and is built around reviews and referrals rather than new services."],
before: ["Your email permission basis is marked unsure. The accountant sequence is business to business and can run. The client sequence should not run until the permission position is confirmed.",
"Approved regulatory wording was not supplied. It must be in place before anything goes out.",
"Confirm which sending address to use. Your intake lists an sjpp.co.uk address against Skylark Wealth Management Ltd.",
"Nothing in these emails should be read as tax advice. Keep the language general and let the meeting do the work."],
seqs: [
{ title: "Sequence one: accountants", intro: "Weekly, five emails. Stop the moment someone replies.",
emails: [
{ s: "The conversation you cannot finish", p: "A local introduction", body: ["Hi [first name],","I am Liam Baker at Skylark Wealth Management in Cardiff. We look after wealth management, inheritance tax and estate planning across South Wales and the Bristol and Somerset area.","I am writing because of a conversation accountants have all the time and can rarely finish. A client asks what happens to all this when they die, you give them the honest answer about the tax position, and then there is nowhere useful to send them.","That is the gap we sit in.","Worth a short call?","Liam"] },
{ s: "The clients where it matters most", p: "Usually the ones who least expect it", body: ["Hi [first name],","The clients who get caught are rarely the ones who think of themselves as wealthy. A house that has quietly quadrupled, a pension, a business with real value, and no planning because nobody felt rich enough to bother.","By the time it is obvious, most of the useful options have gone.","If you have clients in that shape, I would be glad to help.","Liam"] },
{ s: "Working alongside you, not around you", p: "How we handle the relationship", body: ["Hi [first name],","A concern accountants raise with me, entirely reasonably, is whether a wealth manager will start giving their client opinions on things that are not theirs to opine on.","We do not. Tax compliance stays with you, we stay in our lane, and we keep you informed. The relationship works because neither of us is trying to take the other's work.","Liam"] },
{ s: "The company director question", p: "Extraction, pensions and what comes after", body: ["Hi [first name],","Company directors are the group where our work overlaps with yours most. How profit comes out, what goes into a pension, what happens to the shares eventually.","You handle the first part better than we ever could. The last part is ours.","Happy to talk through how we split it.","Liam"] },
{ s: "Last one from me", p: "Leaving my details", body: ["Hi [first name],","I will stop there rather than clutter your inbox.","If an inheritance tax or estate planning question ever lands on your desk and you would rather hand it to someone local, my details are below.","All the best,","Liam"] }
] },
{ title: "Sequence two: existing clients, once permission is confirmed", intro: "A quarterly rhythm rather than a weekly one. This audience is not looking for volume.",
emails: [
{ s: "Your annual review", p: "Worth more than it sounds", body: ["Hi [first name],","It is worth putting time in the diary for your review.","Things that seem small change what is sensible: a change in income, a property, a family member's circumstances, or simply another year of allowances used or unused.","Book a time whenever suits.","Liam"] },
{ s: "The thing clients tell us they wish they had done sooner", p: "Almost always the same answer", body: ["Hi [first name],","When we ask clients what they would have done differently, the answer is nearly always about starting the estate planning conversation earlier.","Not because anything went wrong, but because the options are broader the further ahead you are.","If it is on your mind, let us make time for it.","Liam"] },
{ s: "If someone you know needs this", p: "A quiet ask", body: ["Hi [first name],","Most of our new clients come from people we already look after.","If someone close to you is dealing with something we could help with, feel free to pass on my details. I would rather they came to me through you than found someone through an advert.","Liam"] },
{ s: "What we are seeing this year", p: "A short note", body: ["Hi [first name],","A brief note on what we are seeing across clients this year and what it might mean for you.","[Insert your own observation. Keep it general, and do not present it as advice for their specific situation.]","As always, happy to talk it through properly.","Liam"] }
] }],
after: ["Accountants who do not reply move to a monthly note. Keep it professional and useful, not promotional. These relationships are built over quarters, not weeks.",
"Clients stay on the quarterly rhythm indefinitely. The aim is to be the obvious person to call, not to sell anything in an email."],
footer: [FLAG("APPROVED REGULATORY WORDING TO BE INSERTED. Your intake did not include your legal entity name, FCA number, principal or network name, or approved status wording. Do not send until your network has confirmed this."),
FLAG("CONFIRM: sending address. Intake lists an sjpp.co.uk address for Skylark Wealth Management Ltd."),
P("Booking link: to be supplied. Your intake gave the website homepage rather than a booking route.", { size: 18, color: GREY })]
}});

(async () => { for (const c of C) { await write(`07 Online Presence Audit v0.7 - ${c.file}.docx`, buildAudit(c.audit)); await write(`05 Email Plan v0.7 - ${c.file}.docx`, buildEmail(c.email)); } console.log('batch1 done:', C.length * 2, 'files'); })();
