const { P, FLAG, buildAudit, buildEmail, write, GREY } = require('../lib');
const C = [];

// -------- CDF MORTGAGES --------
C.push({ file: "CDF Mortgages", gold: "8C6239",
audit: { name: "CDF Mortgages", gold: "8C6239", sub: "A plain-English review of cdfmortgages.co.uk",
opening: [
"We looked at cdfmortgages.co.uk as if we were a British expat living in Portugal wondering whether we could remortgage the house we still own in Lancashire.",
"The site is in better shape than most in this batch. Around 9,800 words, LocalBusiness schema with a postal address properly attached, and a working Calendly booking link as the call to action. Someone has taken care over it.",
"The gap is the expat side. You told us you cover Portugal and Spain for expats and that a core client is a Brit abroad wanting to remortgage or release equity from a UK property. That is a genuinely valuable niche with very little competition, and there is nothing on the site that a searching expat would find.",
"There is also a question to settle. Asked which service to promote first you answered 'Standard'. That is not a service, and it means we cannot tell whether you want to lead with residential in the North West or with the expat work. They need different content, different search terms and different emails, so this is the decision that shapes your whole plan.",
"Our view, for what it is worth: the expat work is the differentiator. First time buyer content in Lancashire puts you against every broker in the county. Expat remortgage content puts you against almost nobody."
],
rows: [
["Expat visibility", "2 / 10", "A valuable niche you actively serve, with nothing on the site addressing it.", "One page on expat remortgages and equity release from UK property. Highest value page you could add."],
["Site quality", "8 / 10", "Around 9,800 words, well built, with proper LocalBusiness schema and address.", "Nothing urgent. Build on it."],
["Booking route", "8 / 10", "A working Calendly link with a fifteen minute slot. Clean and low friction.", "Keep it. Make sure it is on the expat page too."],
["Lead service clarity", "3 / 10", "Your intake answered 'Standard' when asked what to promote first.", "Decide: North West residential, or expat. The content plan depends on it."],
["Technical basics", "7 / 10", "Site loads properly, language set to English, schema in place.", "Set the language specifically to en-GB."],
["Proof and trust", "5 / 10", "Ten years in financial services and twenty four hour turnaround on decisions in principle. The turnaround claim is strong.", "Say the turnaround time on the home page. It is concrete and most brokers cannot match it."],
["Social footprint", "5 / 10", "Facebook, Instagram and Google Business. Four to five posts a week is realistic and you prefer not to be on camera.", "Written and graphic formats. Expat content will travel further than generic mortgage posts."],
["Compliance presentation", "6 / 10", "A Financial Conduct Authority reference appears on the site. Approved status wording was not supplied on your intake.", "Supply the approved wording."]
],
wins: ["Decide your lead service. 'Standard' is not an answer we can build a plan around.",
"Start the expat page. It is the least contested search opportunity you have.",
"Put your twenty four hour turnaround on the home page."],
plan: { "Week 1": ["Lead service decided and confirmed to us.", "Turnaround claim added to the home page."],
"Week 2": ["Expat remortgage page drafted.", "Approved regulatory wording obtained and applied."],
"Week 3": ["Expat page live with the Calendly link on it.", "Start posting four to five times a week using the planner."],
"Week 4": ["Review which posts and pages brought traffic.", "Second niche page drafted, likely limited company buy to let."] },
checks: ["Lead service. Your intake answered 'Standard'. We need a real answer.",
"Approved regulatory wording. Not supplied. You are an appointed representative so this comes from your principal.",
"Brand colours and fonts. Your intake refers us to the website and current social rather than giving values. Send the hex codes and font names.",
"Email platform. Your intake says Revolution. Confirm it can send and track marketing email.",
"Email goals and permission basis. Both marked unsure. See the email plan, which is built accordingly."]
},
email: { name: "CDF Mortgages", gold: "8C6239", sub: "Built around the expat niche, pending your lead service decision",
why: ["One thing to settle before this runs. Asked which service to promote first you answered 'Standard'. We have built this around the expat work instead, and here is the reasoning so you can overrule it if you disagree.",
"You cover Portugal and Spain for expats, and you named Brits abroad wanting to remortgage or release equity from UK property as a core client. That is a specific person with a specific problem, few brokers serving them, and almost no useful content available to them. First time buyer emails in Lancashire put you in a queue. Expat emails put you in a category of roughly one.",
"Two sequences. The first is for expat enquirers, the second for introducers who deal with expats: UK letting agents managing properties for owners abroad, and accountants with non resident clients.",
"If you would rather lead with North West residential, tell us and we will rebuild it. But make the decision, because a plan that serves both serves neither."],
before: ["Approved regulatory wording was not supplied. It must be in place before sending.",
"Your permission basis is marked unsure. Only email people who have directly enquired until that is settled.",
"Non resident lending rules are more restrictive than domestic. Keep every email general and never imply a particular lender will accept someone.",
"Confirm Revolution can send and track marketing email properly."],
seqs: [
{ title: "Sequence one: expat enquirers", intro: "Four emails over three weeks. Stop when they book.",
emails: [
{ s: "Living abroad, borrowing here", p: "Yes, it is possible", body: ["Hi [first name],","Thanks for getting in touch.","Living abroad makes a UK mortgage more complicated. It does not make it impossible, which is what most people assume after a couple of rejections from high street lenders.","Fewer lenders will consider it, and knowing which ones is most of the job.","Cristian"] },
{ s: "What lenders ask a non resident", p: "So there are no surprises", body: ["Hi [first name],","Expect questions about where your income is earned and in what currency, your UK tax position, and how long you have been abroad.","None of it is unreasonable. It is just more than a domestic application, and knowing it up front makes the process considerably shorter.","Cristian"] },
{ s: "Releasing equity from a UK property", p: "While living overseas", body: ["Hi [first name],","If you still own in the UK, the equity in it is often accessible even while you are living abroad. What it can be used for and what it costs varies considerably by lender.","Worth a proper conversation rather than an assumption either way.","Cristian"] },
{ s: "Fifteen minutes, whenever suits", p: "Across time zones", body: ["Hi [first name],","No pressure with this one.","When you want to know where you actually stand, book a fifteen minute call. The link is below and it works across time zones.","Cristian"] }
] },
{ title: "Sequence two: introducers dealing with expats", intro: "Weekly, four emails. Letting agents and accountants with non resident clients.",
emails: [
{ s: "Your landlords living abroad", p: "A broker who covers them", body: ["Hi [first name],","I am Cristian Fortuna at CDF Mortgages. Alongside standard residential and buy to let work in the North West, I cover expat clients in Portugal and Spain.","If you manage UK property for owners living overseas, they are a group with genuine borrowing needs and very few brokers willing to take them on.","Worth a short call?","Cristian"] },
{ s: "Twenty four hour turnaround", p: "Which matters more overseas", body: ["Hi [first name],","I turn decisions in principle and applications around within twenty four hours.","That matters generally and matters more when your client is in another country and another time zone and cannot easily chase anyone.","Cristian"] },
{ s: "The cases most brokers decline", p: "Worth asking before assuming", body: ["Hi [first name],","Non resident, foreign currency income, limited company structures. Plenty of brokers will not touch these.","If you have a client who has been turned away, it is worth asking rather than assuming that was the final answer.","Cristian"] },
{ s: "Last one from me", p: "My details, whenever", body: ["Hi [first name],","I will leave it there.","If a client abroad ever needs UK borrowing, my details are below. No fee to you.","All the best,","Cristian"] }
] }],
after: ["Everyone moves to monthly. For expats, keep it about what is changing in non resident lending. For introducers, keep it about turnaround and what you can place.",
"Once your permission basis is settled, we can add a back book sequence for your North West clients."],
footer: [FLAG("APPROVED REGULATORY WORDING TO BE INSERTED. You are an appointed representative and no approved status wording was supplied on your intake."),
FLAG("DECISION NEEDED: lead service. Your intake answered 'Standard'. This plan assumes expat. Tell us if that is wrong."),
P("Booking link: https://calendly.com/cristian-cdfmortgages/15min", { size: 18, color: GREY })]
}});

// -------- ALL TYPES OF MORTGAGES --------
C.push({ file: "All Types of Mortgages", gold: "B32B2B",
audit: { name: "All Types of Mortgages", gold: "B32B2B", sub: "A plain-English review of atommortgages.co.uk",
opening: [
"We looked at atommortgages.co.uk as if we were a homeowner in Benfleet who had been given your name and wanted to check you were real before calling.",
"Two things stood out immediately, and neither is what we expected given fifty years in financial services and direct authorisation with the Financial Conduct Authority.",
"The first is that the main heading on your home page is the word 'Blog'. Whatever the site is meant to lead with, it is currently leading with that. The second is that we could not find any analytics on the site at all, so there is no way to know whether anyone is visiting.",
"The site is also very light at around 1,200 words, and the language is set to US English. For a directly authorised firm with awards and half a century of experience behind it, the online presence considerably undersells the business.",
"You are on the With Website package, so a new site is coming. Everything here is written on that basis, and the good news is that starting from a low base means the improvement will be obvious.",
"One thing to flag. Your intake answered posting frequency and email platform with 'N by A', which we have read as not applicable. If that is right, the content plan needs a conversation rather than a document."
],
rows: [
["Home page", "2 / 10", "The main heading on the home page is 'Blog'. Nothing tells a visitor who you are or what you do.", "The new site fixes this. Lead with what you actually offer."],
["Site depth", "2 / 10", "Around 1,200 words across the site for a firm with fifty years of experience.", "A page each for mortgages, protection and general insurance, which is how you described your lead service."],
["Measurement", "1 / 10", "No analytics or tag manager found on the site.", "Install analytics on the new build from day one."],
["Credibility", "3 / 10", "Over fifty years in financial services, directly authorised, sales and management awards and ESTAs. Almost none of it visible.", "You told us clients ask about the credentials of lenders and providers. Fifty years and direct authorisation answers that before it is asked. Put it on the home page."],
["Booking route", "2 / 10", "Book a call is your stated call to action and no link was supplied.", "Add a booking link on the new site."],
["Technical basics", "3 / 10", "Language set to US English, no schema markup found.", "Both fixed as part of the new build."],
["Social footprint", "2 / 10", "No priority platforms given and posting frequency answered as not applicable. You are very comfortable on camera.", "Being very comfortable on camera is an asset most advisers do not have. Worth using."],
["Compliance presentation", "4 / 10", "We could not find a Financial Conduct Authority reference on the home page. You are directly authorised, so the details exist.", "Regulatory footer on every page of the new site."]
],
wins: ["Confirm what you want the new site to lead with, since the current one leads with the word Blog.",
"Send us your Financial Conduct Authority firm reference number so the regulatory footer can be built correctly.",
"Decide whether you want a content and email plan at all, given both were answered as not applicable."],
plan: { "Week 1": ["New site direction confirmed.", "FCA firm reference and approved wording supplied."],
"Week 2": ["Analytics installed on the new build.", "Home page written around the fifty year track record and the awards."],
"Week 3": ["Booking link added.", "Decide on posting frequency, or confirm you would rather not post at all."],
"Week 4": ["Review the new site once live.", "Consider short pieces to camera, since you are comfortable with it."] },
checks: ["Approved regulatory wording and FCA firm reference. Not supplied. You are directly authorised so these exist and are needed.",
"Booking link. None supplied.",
"Posting frequency. Answered 'N by A' on your intake. Confirm whether you want a content plan.",
"Email platform. Answered 'N by A'. Confirm whether you want email at all.",
"90 day email goals. Answered 'To be confirmed'. The plan in this pack is deliberately conservative as a result."]
},
email: { name: "All Types of Mortgages", gold: "B32B2B", sub: "Deliberately modest, because your intake left this open",
why: ["Your intake answered the email platform question with 'N by A' and your 90 day goals with 'to be confirmed'. We have not invented a campaign around answers that were not given.",
"What you did tell us is that your audience is existing clients, a back book list and new enquirers, and that you want to lead with mortgages, protection and general insurance together. That is enough for a sensible plan and not enough for an ambitious one, so this is the sensible version.",
"It is built around the one thing that reliably produces work from a long established firm: a back book that gets contacted properly. With fifty years behind you, that list is likely the single most valuable thing the business owns, and it is almost certainly under-worked.",
"Tell us your goals and platform and we will build the fuller version. This one works in the meantime."],
before: ["Approved regulatory wording and your FCA firm reference must be in place before anything sends.",
"You have no email platform confirmed. One is needed that manages unsubscribes automatically.",
"Your back book needs a permission check before it is emailed. Long standing lists frequently predate any recorded consent.",
"General insurance content sits alongside mortgage content here, as you asked. Keep the two visibly separate in each email."],
seqs: [
{ title: "Sequence one: the back book", intro: "Starts with a permission ask, then quarterly. Do not skip the first email.",
emails: [
{ s: "Would you like to hear from us?", p: "A straight question", body: ["Hi [first name],","We have looked after your mortgage or insurance at some point, and we have not been in regular touch since.","We would like to send the occasional useful note, mainly about when rates end and what is worth reviewing. Only if you want it.","Click below if you do. Ignore this and you will not hear from us again.","Steven"] },
{ s: "When your fixed rate ends", p: "The date worth knowing", body: ["Hi [first name],","Know the date your fixed rate ends and start looking six months before.","If you are not sure, reply and we will check for you.","Steven"] },
{ s: "The cover people forget they have", p: "And the cover they forget they need", body: ["Hi [first name],","Two things worth checking once a year. Whether the protection you have still matches your circumstances, and whether your buildings and contents cover still reflects what your home is actually worth.","Both drift quietly and neither takes long to review.","Steven"] },
{ s: "Fifty years of doing this", p: "And why we still answer the phone", body: ["Hi [first name],","We have been in financial services over fifty years and directly authorised throughout.","What that means in practice is that when you call, you speak to someone who has seen this before.","If you know someone who needs that, send them our way.","Steven"] }
] },
{ title: "Sequence two: new enquirers", intro: "Three emails over two weeks. Short and practical.",
emails: [
{ s: "Thanks for getting in touch", p: "What happens next", body: ["Hi [first name],","Thanks for getting in touch.","Next step is a conversation about what you are trying to do. Nothing is decided on a first call and there is no obligation.","Steven"] },
{ s: "Mortgage, protection and insurance together", p: "Why we look at all three", body: ["Hi [first name],","We look at the mortgage, the protection and the general insurance together rather than separately.","Not to sell you more, but because the three are connected and reviewing them in isolation is how gaps appear.","You told us clients ask most about what things cost and about the lenders and providers behind them. Both are fair questions and we will answer them plainly before you commit to anything.","Steven"] },
{ s: "Whenever you are ready", p: "No rush", body: ["Hi [first name],","No pressure with this one.","When you want to talk it through, get in touch and we will find a time.","Steven"] }
] }],
after: ["Quarterly for the back book, which suits a long standing list far better than anything more frequent.",
"Once you confirm your platform and goals we can extend this considerably. The back book sequence is where the value is in the meantime."],
footer: [FLAG("APPROVED REGULATORY WORDING AND FCA FIRM REFERENCE TO BE INSERTED. You are directly authorised so these exist. They were not supplied on your intake."),
FLAG("DO NOT SEND to the back book until the permission email has run and responses are recorded."),
P("Booking link: to be supplied. None was given on your intake.", { size: 18, color: GREY })]
}});

// -------- MARIGOLD FINANCE --------
C.push({ file: "Marigold Finance", gold: "D9A441",
audit: { name: "Marigold Finance", gold: "D9A441", sub: "A plain-English review, written while your site was offline",
opening: [
"When we checked marigold.finance the page returned said the website is temporarily offline. That may be short lived, but it is worth knowing that it was down at the point this was written, and it is the first thing to check.",
"We would have looked at it as a London borrower on High Street North needing well over half a million against a business income that does not fit a payslip. You told us your clients are London based even though you cover the country, which matters, because London above five hundred thousand is a different market with a different set of lenders.",
"You told us the problem clearly: you are struggling to find and develop leads. Everything else about the business sounds solid. Twenty five years in property, an estate agency, a regulated mortgage company and a commercial finance company, with the commercial arm being the most successful of the three.",
"That last detail is the most useful thing on your intake, and it points somewhere specific. You already have a commercial finance business that works and an estate agency. Those are two lead sources most brokers would pay a great deal for, and they are already inside your own group.",
"Your lead service is complex incomes and your ideal client borrows over half a million. That is not a volume audience, so the answer is unlikely to be more traffic. It is more likely to be better routes to a smaller number of the right people.",
"You also said you cannot pull off the pub advice persona and want to keep a team of professional, knowledgeable brokers. Taken seriously, that rules out most of what passes for mortgage content online, and it should."
],
rows: [
["Website availability", "1 / 10", "The site returned a temporarily offline message when we checked.", "Establish why, and whether it is a hosting issue or something more."],
["Lead generation", "2 / 10", "Your own stated problem. There is currently no system producing leads.", "Your own group is the answer. See the email plan."],
["Group cross referral", "2 / 10", "An estate agency and a successful commercial finance company sit alongside the mortgage business and are not feeding it.", "This is the highest value opportunity in your pack by a distance."],
["Positioning", "7 / 10", "Complex incomes, foreign income, borrowing over half a million, London based clients. Specific and valuable.", "Say exactly that once the site is back, in those words, and name London."],
["Booking route", "8 / 10", "A working Motion booking link for mortgage consultations.", "Keep it. Make sure it survives whatever happens to the site."],
["Brand", "3 / 10", "Your intake says you have a brand box and asked us to request it. We are requesting it.", "Send the brand assets and we will apply them."],
["Social footprint", "2 / 10", "No priority platforms confirmed and posting frequency answered as 'I don't know'.", "Given your audience and tone, LinkedIn alone would probably do more than four channels done thinly."],
["Compliance presentation", "5 / 10", "A Financial Conduct Authority reference appeared in the offline page. Approved status wording was not supplied.", "Supply the approved wording."]
],
wins: ["Find out why marigold.finance is offline and get it back.",
"Send us your brand box, which you offered on your intake.",
"Write down how many mortgage referrals your estate agency and commercial finance business sent last month. If the answer is none, that is where your leads are."],
plan: { "Week 1": ["Website restored and confirmed live.", "Brand assets supplied."],
"Week 2": ["Internal referral routes agreed between the three businesses.", "Approved regulatory wording obtained."],
"Week 3": ["Introducer sequence started with accountants and commercial contacts.", "Decide one social platform, most likely LinkedIn."],
"Week 4": ["Review internal referrals against the previous month.", "Complex income page drafted for the site."] },
checks: ["Website. Offline at the time of writing.",
"Brand assets. Your intake offered a brand box on request. Please send it.",
"Approved regulatory wording. Not supplied. You are an appointed representative so this comes from your principal.",
"Posting frequency and priority platforms. Not confirmed on your intake.",
"Sender address. Your intake gives an ore.uk.com address for Marigold Finance. Confirm which domain client email should come from.",
"Email goals. You asked for help setting realistic ones. See the email plan."]
},
email: { name: "Marigold Finance", gold: "D9A441", sub: "Complex incomes, and the leads already inside your group",
why: ["You asked us to help set realistic goals rather than stating your own, so we will be direct about what realistic looks like for your business.",
"Your ideal client is London based, borrowing over half a million, with complex or foreign income. That is a low volume, high value audience in the one part of the country where that lending is routine. A campaign that produces two good conversations a month is a success. Anyone promising you a flood of leads at that price point is selling something.",
"The fastest route is not cold. You already own an estate agency and a commercial finance company, and you told us the commercial arm is the most successful of the three. Every commercial client has a personal financial life, and every estate agency buyer needs a mortgage. If those two are not systematically feeding the mortgage business, that is the gap, and it is a much shorter path than building an audience from nothing.",
"So sequence one goes to your existing commercial finance clients. Sequence two goes to accountants, who are where complex income clients concentrate."],
before: ["Approved regulatory wording was not supplied and must be in place before sending.",
"You told us you have not communicated with your client base by email. Establish the permission position before contacting anyone who has not enquired directly.",
"The three businesses are separate and distinct with distinct branding, as you said. Take advice on how cross referral should be presented and consented to between them. That is a genuine question, not a formality.",
"Confirm the sending domain. Your intake gives an ore.uk.com address."],
seqs: [
{ title: "Sequence one: existing commercial finance clients", intro: "Four emails, monthly. Low volume, high value, patient.",
emails: [
{ s: "The other side of your finances", p: "A short note", body: ["Hi [first name],","We have worked together on the commercial side. This is a short note about something separate.","Marigold Finance is our regulated mortgage business, and it deals with exactly the kind of income structures that make personal borrowing difficult: multiple sources, company profits, foreign income.","If your own mortgage arrangements have been put off because they are complicated, that is what we do.","Ishbir"] },
{ s: "Why commercial clients struggle personally", p: "The pattern we see", body: ["Hi [first name],","The pattern is common enough to be predictable. Someone who can raise substantial commercial finance without difficulty finds their personal mortgage application stalls, because the same income that funds a business does not present neatly on a payslip.","It is a presentation problem more often than an affordability one.","Ishbir"] },
{ s: "Borrowing above half a million", p: "Where the market changes", body: ["Hi [first name],","Above around half a million the lender landscape changes. Private banks and specialist lenders come into play and the criteria become far more about the whole picture than a single multiple.","That is the part of the market we work in.","Ishbir"] },
{ s: "Whenever it is useful", p: "No rush", body: ["Hi [first name],","No agenda with this one.","When your personal borrowing is on the agenda, book a consultation using the link below and we will look at it properly.","Ishbir"] }
] },
{ title: "Sequence two: accountants", intro: "Weekly, four emails. Where complex income clients concentrate.",
emails: [
{ s: "Clients whose accounts work against them", p: "A specialist introduction", body: ["Hi [first name],","I am Ishbir Rakhra at Marigold Finance, based on High Street North in East London. We specialise in mortgages for clients with complex or multiple income sources, typically borrowing over half a million, mostly across London.","These are the clients whose accounts are structured perfectly sensibly and read badly to a mainstream lender.","Worth a short call?","Ishbir"] },
{ s: "Foreign income", p: "More common than lenders admit", body: ["Hi [first name],","Income earned in another currency, or from another country, narrows the lender list considerably and does not close it.","If you act for clients in that position, they are frequently told no by people who simply do not deal with it.","Ishbir"] },
{ s: "What we ask accountants for", p: "And why it is worth it", body: ["Hi [first name],","We keep the ask specific: usually the figures presented in a particular way, and occasionally projections where they are genuinely supportable.","Done well it changes what a client can borrow. We will not ask you to sign anything you are not comfortable with.","Ishbir"] },
{ s: "Last one from me", p: "My details, whenever", body: ["Hi [first name],","I will leave it there.","If a client's income structure ever becomes the reason they cannot borrow, my details are below.","All the best,","Ishbir"] }
] }],
after: ["Monthly for both. This audience is small and slow, and frequency will not help.",
"Judge this on conversations, not on open rates. Two good conversations a month at your average case size is a strong result."],
footer: [FLAG("APPROVED REGULATORY WORDING TO BE INSERTED. You are an appointed representative and no approved status wording was supplied on your intake."),
FLAG("TAKE ADVICE on cross referral between your three separate businesses before sequence one runs."),
P("Booking link: https://app.usemotion.com/meet/ishbir-rakhra/mortgage-consultation", { size: 18, color: GREY })]
}});

// -------- DANUBE FINANCIAL SOLUTIONS --------
C.push({ file: "Danube Financial Solutions", gold: "09E130",
audit: { name: "Danube Financial Solutions", gold: "09E130", sub: "A plain-English review of danubefs.co.uk",
opening: [
"We looked at danubefs.co.uk as if we were a Hungarian family in the UK buying a first home, which is close to the audience you described.",
"This is the best set of technical foundations in the batch. The site is correctly set to UK English, tag manager is installed, Organization schema is in place, the heading says Mortgage and Protection so a visitor knows immediately what they have found, and there are around 3,800 words behind it. Regulatory references appear three times on the home page. Somebody has done this properly.",
"So this audit is less about fixing and more about focus.",
"The clearest opportunity is the one you named yourself: particular expertise supporting the Hungarian community in the UK. That is a genuine advantage and almost nothing online is competing for it. Your site is at an en_gb path, which suggests other language versions are planned or possible. If Hungarian language content exists or could exist, that is the single highest value thing you could add, because it serves an audience that currently has almost nobody speaking to them.",
"The rest is straightforward. You post four to five times a week, you are somewhat comfortable on camera, and you have three advisers rather than one, which means the content burden is shared."
],
rows: [
["Technical basics", "9 / 10", "UK English set correctly, tag manager installed, Organization schema in place, clear page heading.", "Nothing urgent. This is the strongest technical setup in the batch."],
["Community niche", "4 / 10", "Hungarian community expertise is stated on your intake and barely visible on the site.", "Hungarian language content, if you can support it. Almost nobody is competing for that audience."],
["Site depth", "6 / 10", "Around 3,800 words. Reasonable, not comprehensive.", "A page each for first time buyers and for protection, which is what you lead with."],
["Booking route", "7 / 10", "A contact page is supplied as the destination for a free no obligation consultation.", "A direct booking link would remove one step."],
["Positioning", "7 / 10", "Mortgages and personal protection together, nationwide and online, family run by three advisers.", "The family run and nationwide online combination is worth stating more prominently."],
["Proof and trust", "5 / 10", "Three advisers who began under Primis, family run, nationwide. No reviews visible.", "Start collecting Google reviews. It is the fastest trust win available to you."],
["Social footprint", "6 / 10", "Four to five posts a week is realistic and you are somewhat comfortable on camera. Three advisers to share the load.", "Rotate who appears. Three faces is more interesting than one."],
["Compliance presentation", "8 / 10", "Regulatory references appear three times on the home page.", "Confirm the exact approved status wording so it can be used consistently in email and social."]
],
wins: ["Decide whether Hungarian language content is possible. It is your largest untapped advantage.",
"Start collecting Google reviews. You have three advisers and no visible reviews.",
"Add a direct booking link rather than routing everything through the contact page."],
plan: { "Week 1": ["Decision on Hungarian language content.", "Review requests sent to recent clients."],
"Week 2": ["Approved regulatory wording confirmed with Primis.", "First time buyer page drafted."],
"Week 3": ["Booking link added.", "Posting four to five times a week using the planner, rotating across all three advisers."],
"Week 4": ["Protection page drafted.", "Review which posts drove consultations booked."] },
checks: ["Approved regulatory wording. Not supplied on your intake. You are an appointed representative so this comes from your principal.",
"Primary phone route. Not confirmed on your intake.",
"Postcode. There is a mismatch between the location given and the postcode supplied. Confirm which is correct.",
"Acre and Brevo. Your intake mentions both Acre CRM and other tooling. Confirm which system sends marketing email and which holds client data, because the workflow depends on it.",
"Hungarian language content. Confirm whether you can produce and approve it, since the site path suggests multi language capability."]
},
email: { name: "Danube Financial Solutions", gold: "09E130", sub: "Mortgages and protection together, with the community advantage used properly",
why: ["You told us to lead with mortgages and personal protection together, and that your particular expertise is supporting the Hungarian community in the UK while also helping everyone else.",
"That combination shapes this plan. The general sequences work for any client. The community sequence is separate, because the concerns are genuinely different: first time buying in an unfamiliar system, understanding what protection means when you may have family in two countries, and wanting to deal with someone who understands both.",
"You were also clear that you prefer honest, direct and constructive feedback, so here is some. Your intake describes your audience as including people who completed a free insurance review or a buildings and contents review. Those people opted in for that specific thing. Treating them as a general marketing list is the most common way firms get this wrong, and it is worth checking exactly what each group agreed to before you send.",
"Otherwise your position is strong. Three advisers, nationwide, online, family run, and a community nobody else is serving properly."],
before: ["Approved regulatory wording was not supplied. Confirm it with your principal before sending.",
"Check what each segment of your list actually consented to. A free insurance review opt in is not consent for general marketing.",
"Confirm whether Acre or another platform sends this, and that unsubscribes are handled automatically.",
"If you run Hungarian language emails, they need the same approved regulatory wording, correctly translated and approved. Do not translate regulatory text without sign off."],
seqs: [
{ title: "Sequence one: first time buyers", intro: "Five emails, weekly. Written as a walkthrough.",
emails: [
{ s: "Buying your first home in the UK", p: "Part one: what you can borrow", body: ["Hi [first name],","Over the next few weeks we will walk you through buying your first home in the UK, in order and in plain English.","Part one is what you can borrow and why. Lenders look at income, outgoings and deposit, and different lenders reach different conclusions from the same information.","A proper decision in principle is where this starts.","The Danube team"] },
{ s: "Low deposits and what is possible", p: "Part two", body: ["Hi [first name],","One of the questions we are asked most is how small a deposit can be.","Options exist at lower deposits than most people assume. The trade off is usually the rate rather than eligibility, and it is worth understanding that trade off properly before ruling anything out.","The Danube team"] },
{ s: "The paperwork", p: "Part three", body: ["Hi [first name],","Payslips, bank statements, identification and proof of deposit. If any of your documents are from outside the UK, tell us early because it affects what a lender needs.","Getting everything together at the start is the single biggest thing you can do to avoid delay.","The Danube team"] },
{ s: "Protecting your family", p: "Part four", body: ["Hi [first name],","This is the part most people skip and the part that matters most if something goes wrong.","You are about to commit to payments for decades. Protection is simply the answer to what happens to those payments if your income stops. It does not have to be expensive and it should be a decision rather than an oversight.","The Danube team"] },
{ s: "Book a free consultation", p: "Part five", body: ["Hi [first name],","That is the process from start to finish.","When you want to talk about where you actually are, book a free no obligation consultation. We are nationwide and we work online, so wherever you are is fine.","The Danube team"] }
] },
{ title: "Sequence two: the Hungarian community", intro: "Four emails. Same rigour, different concerns. Translate only with approval.",
emails: [
{ s: "Buying a home in a system you did not grow up in", p: "We understand both", body: ["Hi [first name],","Buying a home is complicated enough in a country you grew up in.","We work with a lot of Hungarian families in the UK, and the questions that come up are consistent: what counts as credit history here, how long you need to have been working, and what lenders make of income earned before you arrived.","Those are answerable questions.","The Danube team"] },
{ s: "Credit history when you are new here", p: "It matters less than you fear", body: ["Hi [first name],","A short UK credit history is one of the most common worries and one of the most manageable.","Some lenders take a much more reasonable view than others. Knowing which is most of the work.","The Danube team"] },
{ s: "Protection when your family is in two countries", p: "Worth thinking about properly", body: ["Hi [first name],","Protection gets more complicated when family are in more than one country. Who is protected, who receives what, and what happens practically.","It is worth a proper conversation rather than a standard answer.","The Danube team"] },
{ s: "Talk to someone who understands both", p: "Free, no obligation", body: ["Hi [first name],","Whenever you are ready, book a free consultation.","We will talk through your situation properly, with no obligation and no pressure.","The Danube team"] }
] }],
after: ["Everyone moves to monthly. With four to five social posts a week already running, monthly email is the right weight so the two do not compete.",
"Rotate which adviser signs the monthly email. Three names builds a firm rather than a personality."],
footer: [FLAG("APPROVED REGULATORY WORDING TO BE INSERTED. You are an appointed representative and no approved status wording was supplied on your intake."),
FLAG("CHECK CONSENT per segment before sending. Free insurance review opt ins are not general marketing consent."),
FLAG("HUNGARIAN LANGUAGE: regulatory wording must be approved in translation, not translated by us."),
P("Consultation link: https://danubefs.co.uk/en_gb/contact/", { size: 18, color: GREY })]
}});

// -------- ONE AND ALL FINANCIAL SERVICES --------
C.push({ file: "One and All Financial Services", gold: "0E6E6E",
audit: { name: "One and All Financial Services", gold: "0E6E6E", sub: "A plain-English review, and an empty website",
opening: [
"When we requested oneandallfs.co.uk we got a page containing five words of readable content. Not a thin page, effectively an empty one.",
"That is worth checking urgently, because everything else about the business sounds substantial. Thirty years in the industry, directly authorised, mortgages, protection, pensions and investments, and a client base built largely through accountant relationships serving business owners and the self employed.",
"A firm with that profile and no functioning website is losing work it will never know about. Every time an accountant recommends you, the person they recommended you to looks you up. Right now they find nothing.",
"You are on the Without Website package, so a rebuild is not included in what you bought. Given how much of your business comes through referrals, it is worth a conversation, and there is a note further down about how.",
"The rest is more encouraging than the site suggests. You have a proper Microsoft Bookings link as your call to action, your list is subscribed, and you post daily. The foundations of the marketing are in better shape than the shop window."
],
rows: [
["Website", "1 / 10", "The site returned five words of readable content. Effectively empty.", "Establish why urgently. This is losing you referred business."],
["Referral support", "2 / 10", "Most of your business comes through accountants, and there is nothing online to reassure the people they refer.", "Even a single page with your credentials and a booking link would recover most of this."],
["Booking route", "8 / 10", "A working Microsoft Bookings link. Clean and low friction.", "Keep it. Make sure accountants have it directly."],
["Credibility", "3 / 10", "Thirty years, directly authorised, strong accountant relationships. None of it visible.", "The accountant relationships are the story. Say so once there is somewhere to say it."],
["Positioning", "6 / 10", "Limited company directors and the self employed, with mortgage and protection leading.", "Clear and correct. Everything should be written to that person."],
["Email readiness", "7 / 10", "All clients are immediately subscribers and you want weekly, potentially twice weekly.", "Your intake says all clients are automatically subscribed. Worth checking that stands up. See the email plan."],
["Social footprint", "4 / 10", "Daily posting is the stated ambition with limited camera use.", "Daily is achievable with written and graphic formats. LinkedIn suits your audience best."],
["Compliance presentation", "3 / 10", "We could not find a Financial Conduct Authority reference on the site. You are directly authorised so the details exist.", "Regulatory footer everywhere, once there is a site to put it on."]
],
wins: ["Find out why your website is returning an empty page. This is the most urgent item in your pack.",
"Send your Microsoft Bookings link directly to every accountant who refers to you, so referrals have somewhere to go while the site is down.",
"Supply your FCA firm reference and approved wording."],
plan: { "Week 1": ["Website status established.", "Booking link distributed to referring accountants."],
"Week 2": ["FCA reference and approved wording supplied.", "Decide whether to add a website. See the note above."],
"Week 3": ["Start the accountant sequence in the email plan.", "Begin posting daily on LinkedIn using the planner."],
"Week 4": ["Review referral volume against the previous month.", "Check the consent position on your client list."] },
checks: ["Website. Returning an effectively empty page.",
"Approved regulatory wording and FCA firm reference. Not supplied. You are directly authorised so these exist.",
"Email consent. Your intake says all clients are immediately subscribers. That needs checking rather than assuming, particularly for pension and investment clients.",
"Email platform. Your intake lists Outlook, Brevo and two CRM systems. Confirm which one sends marketing email.",
"Areas covered. Your intake says South East and Belfast while your location is Manchester. Confirm which is right."]
},
email: { name: "One and All Financial Services", gold: "0E6E6E", sub: "Mortgages and protection first, accountants at the centre",
why: ["You told us to lead with mortgage and protection, that your ideal clients are limited company directors and the self employed, and that a large share of your business already comes through accountant relationships.",
"So the main sequence goes to accountants. You are not building that channel from nothing, you are deepening one that already works, which is a considerably easier job and a more reliable one.",
"There is a second sequence for existing clients. One caution about it. Your intake says all clients are immediately subscribers. That may be exactly right and it is worth verifying rather than assuming, because it covers pension and investment clients as well as mortgage ones, and the standard for those is higher.",
"You said weekly and possibly twice weekly. For accountants that is too much. Weekly during a sequence and monthly after it is the right weight for professional relationships."],
before: ["Approved regulatory wording and FCA firm reference must be in place before sending.",
"Verify the consent position rather than relying on all clients being automatically subscribed.",
"Decide which of your systems sends this. Your intake lists Outlook, Brevo and two CRMs.",
"Your website is currently returning an empty page. Emails that link to it will lose people. Link to the booking page directly instead."],
seqs: [
{ title: "Sequence one: accountants", intro: "Weekly, five emails. Deepening a channel that already works.",
emails: [
{ s: "The clients we already share", p: "A note from a firm you may know", body: ["Hi [first name],","I am Nick Blunt at One and All Financial Services. We advise on mortgages, protection, pensions and investments, and we are directly authorised.","A large share of our clients come to us through accountants, because business owners and the self employed are exactly who we are set up for.","If we are not already working together, it is worth a conversation.","Nick"] },
{ s: "How much can I borrow?", p: "The question your clients ask you", body: ["Hi [first name],","The question we hear most is how much can I borrow, and for a company director the honest answer is that it depends entirely on which lender is asked.","Salary and dividends, net profit, retained profit. Three lenders, three answers, same accounts.","Nick"] },
{ s: "Thirty years of this", p: "Which mostly means fewer surprises", body: ["Hi [first name],","We have been doing this over thirty years, including at several of the large corporates before building our own firm.","What that means practically is that we have seen most situations before, which shortens things considerably.","Nick"] },
{ s: "Beyond the mortgage", p: "Pensions and protection for owners", body: ["Hi [first name],","Where we differ from a mortgage broker is that we also advise on pensions and investments.","For an owner managed business that matters, because the mortgage, the pension and the protection are one decision rather than three.","Nick"] },
{ s: "Last one from me", p: "My details, and a booking link", body: ["Hi [first name],","I will leave it there.","If a client's borrowing or planning ever needs someone who deals with business owners day in day out, my details and booking link are below. No fee to you.","All the best,","Nick"] }
] },
{ title: "Sequence two: existing clients", intro: "Monthly, once the consent position is verified.",
emails: [
{ s: "When your rate ends", p: "Start looking early", body: ["Hi [first name],","Know the date your fixed rate ends and start looking six months out.","Reply if you are not sure of yours and we will check.","Nick"] },
{ s: "The review most owners skip", p: "Worth half an hour", body: ["Hi [first name],","Business owners are the group most likely to have their own planning last on the list, because everything else is more urgent.","Half an hour once a year is usually enough to catch anything drifting.","Nick"] },
{ s: "Protection for the self employed", p: "There is no sick pay", body: ["Hi [first name],","If you work for yourself, there is no sick pay behind you. That is obvious and it is also the thing most often left unaddressed.","Worth knowing what would actually happen, even if you decide to do nothing.","Nick"] },
{ s: "If someone you know needs this", p: "Send them our way", body: ["Hi [first name],","Most of our work comes through recommendation.","If someone you know runs their own business and needs someone who understands that properly, pass on our details.","Nick"] }
] }],
after: ["Accountants move to monthly after the sequence. Weekly is too much for a professional audience.",
"Clients stay monthly. Judge the accountant sequence on replies and meetings, not on opens."],
footer: [FLAG("APPROVED REGULATORY WORDING AND FCA FIRM REFERENCE TO BE INSERTED. You are directly authorised so these exist. They were not supplied on your intake."),
FLAG("VERIFY CONSENT before sequence two. 'All clients are immediately subscribers' needs checking, particularly for pension and investment clients."),
P("Booking link: https://bookings.cloud.microsoft/bookwithme/user/899b49aadb9942648f7d8b945ddf3857%40oneandallfs.co.uk?anonymous&ismsaljsauthenabled", { size: 18, color: GREY }),
P("Link straight to that page rather than to your website, which is currently returning an empty page.", { size: 18, color: GREY })]
}});

(async () => { for (const c of C) { await write(`07 Online Presence Audit v0.7 - ${c.file}.docx`, buildAudit(c.audit)); await write(`05 Email Plan v0.7 - ${c.file}.docx`, buildEmail(c.email)); } console.log('batch4 done:', C.length * 2, 'files'); })();
