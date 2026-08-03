const { P, FLAG, buildAudit, buildEmail, write, GREY } = require('../lib');
const C = [];

// -------- RJE MORTGAGE ADVISORY --------
C.push({ file: "RJE Mortgage Advisory", gold: "2C3E50",
audit: { name: "RJE Mortgage Advisory", gold: "2C3E50", sub: "A plain-English review, written while your site said Launching Soon",
opening: [
"We should start with what we found, because it changes what this document is for. rjemortgageadvisory.co.uk currently displays a heading that reads Launching Soon.",
"So there is no site to audit yet. That is not a failure, it is a stage. You told us you are new to the mortgage industry after twenty years in banking, and a placeholder is a perfectly normal thing to have at this point. But it does mean everything in this pack is arriving slightly ahead of where the business is.",
"That is worth saying plainly rather than pretending otherwise. You submitted the intake form nine times before it went through, and several sections came back blank: no social media goals, no posting frequency, no camera preference, no booking link, and the email platform field filled in with an email address. That is not carelessness, it is a form asking questions that do not have answers yet.",
"Here is the honest recommendation. Before we produce social content and email campaigns for you, the useful sequence is to get the site live, decide the booking route, and separate your business identity from your personal Gmail. Those three things take days rather than weeks and they make everything else in this pack work.",
"What follows is written for that. It is a build list rather than an optimisation list, because you are building rather than optimising."
],
rows: [
["Website", "1 / 10", "The site shows a Launching Soon placeholder. There is nothing live to review.", "Get the site live. Nothing else in this pack functions without a destination."],
["Booking route", "0 / 10", "No booking or enquiry link supplied on your intake, and no site to host one.", "Set up a booking tool and give us the link."],
["Business email", "2 / 10", "Your intake gives a personal Gmail address as both the sender and the email platform.", "Use an address on your own domain. It costs a few pounds a month and it changes how you are perceived."],
["Positioning", "6 / 10", "Professional borrowers between 300 and 800 thousand with room for protection in the budget. That is a clear and sensible target.", "Say exactly that on the site when it goes live."],
["Credibility", "5 / 10", "Twenty years in banking dealing with complex financial reporting is a real asset. Being new to broking is a real gap.", "Lead with the banking background. It answers the experience question before anyone asks it."],
["Social footprint", "2 / 10", "Only a personal LinkedIn profile. No business presence on any platform.", "LinkedIn first, given your audience is professional borrowers in London."],
["Content plan", "1 / 10", "No social goals, posting frequency or camera preference were given on your intake.", "Decide these three things. The planner in this pack is ready once you have."],
["Compliance presentation", "TBC", "No approved regulatory wording supplied, and no live site to display it.", "See the setup checks below."]
],
wins: ["Get the website live, even as a single page. Launching Soon converts nobody.",
"Set up an email address on your own domain and stop using Gmail for business.",
"Create a booking link and send us the URL."],
plan: { "Week 1": ["Site live with who you help, what you do and how to contact you.", "Business email address set up on rjemortgageadvisory.co.uk."],
"Week 2": ["Booking link created.", "Approved regulatory wording obtained from your principal and added to the site."],
"Week 3": ["Business LinkedIn presence set up and first posts published using the planner.", "Decide a realistic posting frequency and stick to it."],
"Week 4": ["Add a page speaking directly to professional borrowers.", "Review what the site is doing now it exists."] },
checks: ["Website. Currently a Launching Soon placeholder.",
"Booking or enquiry link. None supplied.",
"Business email. Your intake lists a personal Gmail as sender, reply-to and email platform.",
"Approved regulatory wording. Not supplied. You are an appointed representative, so this comes from your principal.",
"Social goals, posting frequency and camera preference. All left blank on your intake. We need these before a content plan means anything.",
"Areas covered. Your intake answered this with 'Mortgage Advice, protection', which appears to be a services answer rather than a geography one."]
},
email: { name: "RJE Mortgage Advisory", gold: "2C3E50", sub: "Ready for September, when you said you want to start",
why: ["You told us you want to start at the beginning of September, and beyond that the email sections of your intake were largely blank. So this plan is built on what you did tell us rather than on assumptions.",
"What you told us is specific and useful: professional borrowers between 300 and 800 thousand, in London, who can afford protection alongside the mortgage. Their concerns are high rates at high loan to value and complex chain purchases. And you spent twenty years in banking dealing with complex financial reporting before this.",
"That last point is the whole plan. Almost every broker writing to professional borrowers sounds the same. You can credibly say you spent two decades on the other side of the lending decision, and that is worth more to a lawyer borrowing 600 thousand than any amount of friendly copy.",
"One sequence, for new enquiries, plus a short introducer sequence. Nothing here needs a back book, because you do not have one yet."],
before: ["Approved regulatory wording was not supplied. It must be in place before September.",
"Move off Gmail before you send anything. Emails from a personal Gmail address to professional borrowers undermine the positioning these emails are built on.",
"Choose an email platform. Your intake gave an email address rather than a platform.",
"You have no existing list, so everything here goes to people who have contacted you. Keep it that way."],
seqs: [
{ title: "Sequence one: new enquiries", intro: "Four emails over about three weeks. Stop when they book.",
emails: [
{ s: "Thanks for getting in touch", p: "And what I will need from you", body: ["Hi [first name],","Thanks for getting in touch.","So we can use the first call properly rather than gathering paperwork on it, it helps to have three months of payslips and bank statements, identification, and details of any existing borrowing.","If your income is more complicated than a monthly salary, tell me now rather than later. That is usually where the interesting work is.","Richard"] },
{ s: "Twenty years on the other side of this", p: "Why that matters to you", body: ["Hi [first name],","Before I advised on mortgages I spent twenty years in banking working on complex financial reporting.","That is not a credential I mention to impress anyone. It matters because I know how a lender reads a set of figures, which shapes how a case should be presented in the first place.","Richard"] },
{ s: "High loan to value and the rate you are offered", p: "The honest explanation", body: ["Hi [first name],","If you are borrowing at a high loan to value, the rate you are offered will be worse than the headline ones, and there is a reason rather than a conspiracy.","What is worth knowing is how close you are to the next threshold, because a relatively small change in deposit can move you into a materially better bracket. That is a calculation worth doing before you commit to anything.","Richard"] },
{ s: "Complex chains", p: "Where these actually go wrong", body: ["Hi [first name],","Long chains fail for predictable reasons. Someone's mortgage offer expires, a valuation comes back short, or a party goes quiet at the wrong moment.","Most of that is manageable if someone is watching it properly. That is a large part of what I do.","Book a time whenever you want to talk it through.","Richard"] }
] },
{ title: "Sequence two: introducers", intro: "Solicitors, accountants and estate agents in London. Weekly, four emails.",
emails: [
{ s: "A broker who came from the lending side", p: "A short introduction", body: ["Hi [first name],","I am Richard Ewels at RJE Mortgage Advisory in London. I advise on residential mortgages and protection, mostly for professionals borrowing between three and eight hundred thousand.","Before this I spent twenty years in banking on complex financial reporting, which is a slightly unusual route into broking and a useful one.","Worth a short call?","Richard"] },
{ s: "The cases I am most useful on", p: "So you know when to think of me", body: ["Hi [first name],","Where I add most is where the numbers need explaining rather than simply entering. Income made of several parts, borrowing at the upper end of affordability, and chains with more moving parts than anyone wants.","Richard"] },
{ s: "How a referral works", p: "Short version", body: ["Hi [first name],","You pass on my details, or ask your client whether they mind me calling. No fee to you and no obligation on them. I keep you posted on whether the case is moving without sharing anything about their finances.","Richard"] },
{ s: "Last one from me", p: "Leaving my details", body: ["Hi [first name],","I will stop there.","If a mortgage question ever lands with you and you would rather send it to someone who will actually work the case, my details are below.","All the best,","Richard"] }
] }],
after: ["Introducers who do not reply move to a monthly note. Enquirers who do not book move to a monthly email about the London market.",
"Given you are starting in September, the first three months are about building a list rather than converting one. Judge it on replies and conversations, not on completions."],
footer: [FLAG("APPROVED REGULATORY WORDING TO BE INSERTED. You are an appointed representative and no legal entity name, FCA number, principal name or approved status wording was supplied on your intake."),
FLAG("MOVE OFF GMAIL before sending. Your intake lists richewels@gmail.com as sender, reply-to and platform."),
P("Booking link: to be supplied. None was given on your intake.", { size: 18, color: GREY })]
}});

// -------- OB MORTGAGES --------
C.push({ file: "OB Mortgages", gold: "1B5E9E",
audit: { name: "OB Mortgages", gold: "1B5E9E", sub: "A plain-English review, and the name problem",
opening: [
"You told us the main problem your clients have is reaching you, because you are not visible online. That is an unusually honest answer and it is correct, so this audit takes it at face value.",
"There is a bigger issue underneath it though. Your business is OB Mortgages Ltd. Your website is rightclickfinance.co.uk, and the site itself is titled Rightclick Finance. Those are two different names, and neither of them appears alongside the other anywhere a client would see.",
"That is not a small branding niggle. It means a client who is given your business name and searches for it finds nothing, and a client who lands on your site sees a name they have never heard. Being invisible is not the whole problem. Being invisible under two names at once is.",
"The site is also very light, at around 1,300 words. Analytics is installed, which is genuinely useful and better than several firms on this programme. But there is very little on the site for anyone to read or for search to rank.",
"You are number two broker in the Primis network with fifteen years of broking behind you. The gap between how good you are and how findable you are is the widest of anyone in this batch."
],
rows: [
["Name consistency", "2 / 10", "The business is OB Mortgages Ltd, the site is Rightclick Finance. Neither references the other.", "Decide which name is the business, and make everything match it. This is the first decision, not the fifth."],
["Site depth", "3 / 10", "Around 1,300 words in total. Very little for a broker with your track record.", "A page each for first time buyers, remortgages and limited company buy to let."],
["Visibility", "2 / 10", "Your own assessment, and we agree. No social presence at all on any platform.", "Google Business Profile first, then one social channel done properly."],
["Measurement", "6 / 10", "Google Analytics is installed and running, which puts you ahead of several firms here.", "Now give it something to measure."],
["Booking route", "2 / 10", "Your stated call to action is 'enquire' with no link supplied.", "Add a booking link and send it to us."],
["Proof and trust", "3 / 10", "Number two broker in the Primis network and fifteen years broking. Not visible anywhere.", "Put it on the home page. It is a straightforward credibility claim and you have earned it."],
["Specialism", "4 / 10", "Limited company buy to let is a genuine specialism and a valuable one. Nothing online says so.", "One page on limited company buy to let would likely earn its keep within months."],
["Compliance presentation", "5 / 10", "A Financial Conduct Authority reference appears on the site. Approved status wording was not supplied on your intake.", "Supply the approved wording."]
],
wins: ["Decide the name. OB Mortgages or Rightclick Finance. Everything else waits on this.",
"Set up a Google Business Profile. It is free and it is the single fastest fix for being invisible.",
"Send us a logo. Your intake had none, so we cannot produce branded artwork."],
plan: { "Week 1": ["Name decision made and applied to the site title and business listings.", "Google Business Profile created."],
"Week 2": ["Logo supplied and brand colours confirmed beyond 'blue'.", "Booking link created."],
"Week 3": ["Limited company buy to let page drafted.", "Start posting on one channel using the planner, every two to three days as you said is realistic."],
"Week 4": ["Ask recent clients for Google reviews.", "Check analytics to see whether anything has moved."] },
checks: ["Business name. OB Mortgages Ltd versus Rightclick Finance. Nothing consistent can be built until this is resolved.",
"Logo. None uploaded on your intake. Branded artwork cannot be produced without one.",
"Brand colours and fonts. Given as 'Blue' and 'None'. We need specifics.",
"Booking or enquiry link. None supplied.",
"Approved regulatory wording. Not supplied. You are an appointed representative, so this comes from Primis."]
},
email: { name: "OB Mortgages", gold: "1B5E9E", sub: "Mortgages first, built for a broker nobody can find yet",
why: ["You told us the problem is that clients cannot reach you because you are not visible online. Email is the one channel where that does not apply, because it goes to people directly rather than waiting to be found.",
"So this plan matters more for you than for most firms in this batch. It is the fastest route to work while the visibility problem gets fixed properly.",
"Two sequences. The first goes to your past clients, because after fifteen years of broking you have a lot of them and being number two in the Primis network means you have done a great deal of business. The second goes to introducers, focusing on limited company buy to let, because that is your stated specialism and accountants and letting agents are where those clients already are.",
"Your intake did not confirm a permission basis for your existing contacts, so the client sequence opens by asking rather than assuming."],
before: ["Resolve the name question first. Emails from a business name that does not match your website will confuse people.",
"Approved regulatory wording was not supplied and must be in place before sending.",
"Choose an email platform. Your intake gave your own email address rather than a platform, which suggests there is not one yet.",
"Permission basis is marked unsure. The client sequence below starts by asking for consent."],
seqs: [
{ title: "Sequence one: past clients", intro: "Starts with a permission ask, then a monthly rhythm.",
emails: [
{ s: "Would you like to hear from me?", p: "One click, or ignore it entirely", body: ["Hi [first name],","I have arranged a mortgage for you at some point, and I have not been good at keeping in touch since.","I would like to send the occasional useful email, mostly about when rates end and what is worth knowing before they do. But only if you want it.","Click below if you do. Ignore this if you do not, and you will not hear from me again.","Liam"] },
{ s: "When your fixed rate ends", p: "Start six months out", body: ["Hi [first name],","The most useful thing you can do is know the date your fixed rate ends and start looking six months before it.","If you are not sure of your date, reply and I will check.","Liam"] },
{ s: "If you are thinking about a rental property", p: "The limited company question", body: ["Hi [first name],","If you are considering a buy to let, one of the first questions is whether to buy it personally or through a limited company. It changes the tax position and the mortgage options.","It is not a decision to take from an article. It depends on your circumstances and it is worth a proper conversation.","Liam"] },
{ s: "If someone you know is stuck", p: "Send them my way", body: ["Hi [first name],","Most of my work comes through recommendations.","If someone you know is struggling to find a broker who will actually answer the phone, pass on my details.","Liam"] }
] },
{ title: "Sequence two: accountants and letting agents", intro: "Weekly, four emails. Limited company buy to let is the way in.",
emails: [
{ s: "Limited company buy to let", p: "A broker who actually does these", body: ["Hi [first name],","I am Liam O'Brien, a mortgage broker in Liverpool covering Merseyside and the North West. Fifteen years broking and currently number two broker in the Primis network.","Limited company buy to let is a specialism of mine rather than something I occasionally do, which is a meaningful difference when a case gets awkward.","Worth a short call?","Liam"] },
{ s: "Where these cases go wrong", p: "Usually the same three places", body: ["Hi [first name],","Limited company buy to let cases stall in predictable places. The company structure, the personal guarantees, and stress testing that catches people out at the last minute.","All three are manageable if someone knows to look early.","Liam"] },
{ s: "Portfolio landlords", p: "Where it gets complicated", body: ["Hi [first name],","Once a landlord has four or more properties they are treated differently, and the paperwork changes significantly.","If you act for landlords at that stage, it is worth knowing someone who deals with it regularly.","Liam"] },
{ s: "Last one from me", p: "My details, whenever", body: ["Hi [first name],","I will stop there rather than keep writing.","If a buy to let question ever lands with you, my details are below. No fee to you.","All the best,","Liam"] }
] }],
after: ["Both audiences move to monthly. For clients, keep it about rates ending. For introducers, keep it about what you are seeing in the buy to let market.",
"Given the visibility problem, treat email as your main channel for the next quarter rather than a supporting one."],
footer: [FLAG("APPROVED REGULATORY WORDING TO BE INSERTED. You are an appointed representative and no legal entity name, FCA number, principal name or approved status wording was supplied on your intake."),
FLAG("RESOLVE FIRST: business name. OB Mortgages Ltd versus Rightclick Finance."),
P("Booking or enquiry link: to be supplied. None was given on your intake.", { size: 18, color: GREY })]
}});

// -------- CRAIG MORTGAGES AND PROTECTION --------
C.push({ file: "Craig Mortgages and Protection", gold: "16704A",
audit: { name: "Craig Mortgages and Protection", gold: "16704A", sub: "A plain-English review of craigmortgages.co.uk",
opening: [
"A note on method first. When we requested craigmortgages.co.uk we got a response that returned no readable page content. That usually means the site is built in a way that only renders in a browser, or that something is blocking automated requests. It is not necessarily a fault, but it does mean we could not review the site's content directly and we are not going to pretend otherwise.",
"What we can work from is what you told us, and you told us something more useful than most. You said the market in Northern Ireland is crowded and the thing you need to build is trust. You also said that anything generic or corny does not sit well with clients there.",
"That is the whole strategy in two sentences. You have been advising three years and you recently started your own trading style under an existing appointed representative. You are not going to win on being the biggest or the longest established. You win on being visibly, specifically local and straightforward.",
"So the recommendations here point in one direction: local proof. Google reviews from Bangor and Newtownards clients, content that names actual places, and a face people recognise. Daily posting was your stated ambition and you are somewhat comfortable on camera, which makes this achievable.",
"One thing to fix immediately. Your intake lists your sender name as 'Google', which we assume is a mis-keyed field. We have not guessed at what it should say."
],
rows: [
["Site accessibility", "TBC", "The site returned no readable content to an automated request. We could not review it directly.", "Check the site loads properly on mobile and desktop from outside your own network."],
["Local proof", "3 / 10", "Trust is your stated challenge and local proof is the fastest route to it. Nothing visible is doing that work yet.", "Ten Google reviews naming local areas would move this more than anything else on the list."],
["Positioning", "6 / 10", "First time buyers, remortgages, buy to let and protection across Bangor, Newtownards, Belfast and Lisburn.", "Name those towns explicitly in your content. Local search rewards it and so do local clients."],
["Booking route", "6 / 10", "A contact page is supplied as your call to action, which works but is a step short of a booking link.", "A booking link removes one step and one excuse."],
["Social footprint", "5 / 10", "Daily posting is your stated ambition and you are somewhat comfortable on camera.", "Daily is ambitious but the format suits you. Short pieces to camera about local buying beat written posts here."],
["Brand", "3 / 10", "Your intake says you are unsure of your exact colours and fonts and refers us to the website, which we could not read.", "Send us your colour codes and font names directly."],
["Experience framing", "5 / 10", "Three years advising, newly trading under your own style. That is a real position and it is not a weakness.", "Do not pretend to be older than you are. Straightforward and local beats borrowed authority."],
["Compliance presentation", "TBC", "Approved status wording was not supplied and we could not read the site to check what is displayed.", "See the setup checks below."]
],
wins: ["Check that your website loads properly from a phone on mobile data, not on your own wifi.",
"Ask your last ten clients for a Google review and ask them to mention the town they bought in.",
"Send us your exact brand colours and fonts rather than pointing at the site."],
plan: { "Week 1": ["Site loading confirmed from outside your network.", "Review requests sent to recent clients."],
"Week 2": ["Brand colours and fonts supplied.", "Approved regulatory wording obtained from your principal."],
"Week 3": ["Start posting daily using the planner, including short pieces to camera.", "Name Bangor, Newtownards, Belfast and Lisburn explicitly in your content."],
"Week 4": ["Add a booking link.", "Review which posts generated messages rather than just likes."] },
checks: ["Website accessibility. The site returned no readable content to our request. Confirm it loads properly for real visitors.",
"Approved regulatory wording. Not supplied. You are an appointed representative under an existing AR, so confirm the exact wording that applies to your trading style.",
"Brand colours and fonts. Your intake refers us to the website rather than giving values.",
"Sender name. Your intake lists this as 'Google', which appears to be an error.",
"Email goals and permission basis. Both marked unsure. See the email plan, which is built accordingly."]
},
email: { name: "Craig Mortgages and Protection", gold: "16704A", sub: "Mortgages first, trust before anything else",
why: ["You told us two things that shaped this entirely. The service to lead with is mortgages, and the challenge is trust in a crowded Northern Ireland market where generic or corny content does not land.",
"So this plan does not try to be clever. It is written the way someone actually speaks, it names real places, and it does not make claims you would be embarrassed to make in a room.",
"Your email goals and permission basis were both marked unsure, so this is deliberately modest. Two short sequences: one for new enquiries, one for people who enquired and went quiet. No back book campaign, because we do not know what basis your contacts sit on and guessing would be the wrong call for a newly trading firm.",
"Once the permission position is clear we can extend it. Starting small and correct beats starting big and wrong."],
before: ["Approved regulatory wording was not supplied. Confirm the exact wording that applies to your trading style under your existing AR.",
"Fix the sender name. Your intake currently says 'Google'.",
"Establish your permission basis before emailing anyone beyond people who have directly enquired.",
"Your intake gives Outlook and Acre. Confirm which one sends these and that it handles unsubscribes."],
seqs: [
{ title: "Sequence one: new enquiries", intro: "Four emails over three weeks. Stop when they book.",
emails: [
{ s: "Thanks for getting in touch", p: "Here is what happens next", body: ["Hi [first name],","Thanks for getting in touch.","Next step is a conversation about where you are and what you are trying to do. No pressure and nothing decided on the first call.","If you want to get ahead of it, dig out three months of payslips and bank statements and your identification. That is most of what I will ask for.","Ryan"] },
{ s: "What I will actually do for you", p: "Plainly", body: ["Hi [first name],","There are a lot of brokers to choose from around here, so it is fair to ask what any of us actually do.","I look at what you can borrow, work out which lenders suit your situation, handle the application, and chase it when it needs chasing. If something is not going to work I tell you early rather than let you find out in week six.","Ryan"] },
{ s: "The protection conversation", p: "Short and honest", body: ["Hi [first name],","At some point I will ask what happens to your mortgage if your income stops.","It is not a sales pitch, it is the question that matters most and the one most people never get asked. You can say no. But you should be asked.","Ryan"] },
{ s: "Whenever suits you", p: "No rush from me", body: ["Hi [first name],","No pressure with this one.","Whenever you want to talk it through properly, get in touch and we will find a time.","Ryan"] }
] },
{ title: "Sequence two: enquirers who went quiet", intro: "Three emails, spread over about two months.",
emails: [
{ s: "Still here if you need me", p: "No chasing", body: ["Hi [first name],","We spoke a while back and things went quiet, which is completely normal. House buying stops and starts.","Nothing has changed at my end. When you are ready, get in touch.","Ryan"] },
{ s: "If something got in the way", p: "It is usually fixable", body: ["Hi [first name],","If you paused because of affordability, a credit issue, or not having enough deposit yet, those are all things worth talking about rather than waiting out.","Sometimes the answer is genuinely wait. But it is better to know than to guess.","Ryan"] },
{ s: "Last one from me", p: "My details, whenever", body: ["Hi [first name],","I will stop emailing about this now.","If anything changes, or someone you know needs a hand, my details are below.","All the best,","Ryan"] }
] }],
after: ["Everyone moves to a monthly email once these have run. Keep it local and specific. Something about what is happening in the Bangor or Belfast market beats anything generic about interest rates.",
"When your permission position is settled, we can add a back book sequence."],
footer: [FLAG("APPROVED REGULATORY WORDING TO BE INSERTED. Confirm the exact wording that applies to your trading style under your existing appointed representative."),
FLAG("FIX: sender name. Your intake lists this as 'Google'."),
P("Contact link: https://craigmortgages.co.uk/contact/", { size: 18, color: GREY })]
}});

// -------- DCR FINANCIAL SERVICES --------
C.push({ file: "DCR Financial Services", gold: "1B4F8C",
audit: { name: "DCR Financial Services", gold: "1B4F8C", sub: "A plain-English review, and two things that must be settled first",
opening: [
"This one needs two things resolved before anything else in the pack can be finished, and we would rather say so at the top than bury it.",
"The first is your regulatory status. Your intake selected 'Neither', meaning neither directly authorised nor an appointed representative, while your business name reads DCR Financial Services Ltd RI of Britannia Financial Services. RI normally means registered individual, which is a specific status. We are not going to guess at what applies to you, because getting this wrong in published material is the single most damaging mistake available in this industry.",
"The second is your website. No web address was given on your intake, so there is nothing for us to review and nowhere for anything to point.",
"Underneath both of those, what you told us is clear and quite specific. You want introducers. You said the reason you took this course was to secure more introducers and get more referrals, and that your clients do not really have objections, they just struggle to find the right property. That is a firm with a distribution problem rather than a service problem, which is a much better problem to have.",
"So this pack points almost entirely at introducers, and specifically at estate agents, since finding properties is what your clients need most."
],
rows: [
["Regulatory status", "TBC", "Your intake selected 'Neither' while your business name references being an RI of Britannia Financial Services.", "Confirm your exact status and the approved wording. Nothing regulated publishes until this is settled."],
["Website", "0 / 10", "No web address was supplied on your intake.", "You need somewhere to send people. Even a single page changes the picture."],
["Introducer channel", "3 / 10", "You told us this is your main goal. There is nothing currently built to serve it.", "The email plan in this pack is built almost entirely around this."],
["Booking route", "1 / 10", "No booking or enquiry link supplied.", "A booking link is quick and free with most calendar tools."],
["Positioning", "6 / 10", "Residential through to commercial, bridging and development finance, plus protection and wills. Broad but coherent.", "Lead with what you told us to lead with: mortgages from residential to commercial."],
["Social footprint", "2 / 10", "No social presence supplied, and you prefer not to be on camera.", "Written and graphic formats only. That is entirely workable."],
["Brand", "3 / 10", "Blue and gold given as colours. The fonts field contains a note about needing a separate social account under the Britannia name.", "That note points back at the regulatory question. Settle that first."],
["Experience framing", "5 / 10", "Advising since 2023 and you say yourself you have not put yourself out there.", "Do not overstate it. Clear, responsive and available beats claimed seniority."]
],
wins: ["Confirm your regulatory status in writing with Britannia. This is the blocker for everything regulated in your pack.",
"Get a web address, even a one page site. There is currently nowhere to send anyone.",
"List the ten estate agents you most want to receive work from. That list is the start of the email plan."],
plan: { "Week 1": ["Regulatory status and approved wording confirmed in writing.", "Decision made on the website."],
"Week 2": ["Introducer list built, starting with estate agents in Loughborough, Leicester and Nottingham.", "Booking link created."],
"Week 3": ["Introducer sequence started once the regulatory wording is in place.", "Begin posting using the planner."],
"Week 4": ["Follow up personally with any introducer who replied.", "Review what came back and adjust the list."] },
checks: ["Regulatory status. Your intake selected 'Neither' while your business name references an RI arrangement with Britannia Financial Services. This must be confirmed before anything regulated is published.",
"Approved regulatory wording. Not supplied.",
"Website. No web address given.",
"Social media account. Your intake notes that your DA has advised you must create a new account under Britannia Financial Services. Confirm which name social content should be published under.",
"Booking or enquiry link. None supplied.",
"Email platform. Your intake mentions Outlook, Finova and a possible move to Mailchimp. Confirm which one will send."]
},
email: { name: "DCR Financial Services", gold: "1B4F8C", sub: "Introducers first, because that is what you asked for",
why: ["You were unusually direct about what you want, and it is worth repeating back. You said the reason for doing this was to secure more introducers and get more clients when you ask for a referral. Your clients do not have objections, they struggle to find the right property.",
"So this plan is almost entirely an introducer plan, and the primary target is estate agents. If your clients' main difficulty is finding property, the people who control property are the people you need relationships with, and they need a broker who answers the phone and turns work around quickly.",
"Your stated advantage suits that exactly. You said you already deliver fast paced applications. Estate agents do not care about lender panels, they care about whether a sale will proceed and how quickly you can tell them.",
"There is also a short referral sequence for existing clients, because you told us you want more of them coming back and referring."],
before: ["Your regulatory status must be confirmed before any of this sends. This is not a formality, it is the largest open item in your pack.",
"Approved regulatory wording must be in place.",
"Confirm which business name these emails go out under, given the note about needing a separate Britannia account.",
"Decide your email platform. Your intake mentions three."],
seqs: [
{ title: "Sequence one: estate agents", intro: "Weekly, five emails. This is the priority sequence in your pack.",
emails: [
{ s: "A broker who turns things round quickly", p: "A local introduction", body: ["Hi [first name],","I am Dharma Raniga, a mortgage broker covering Loughborough, Leicester, Nottingham and the surrounding area.","I am writing because the thing agents tell me they need most is a straight answer quickly. Whether a buyer is genuine, whether the money is there, and how long it will take.","I turn decisions in principle and applications around in twenty four hours.","Worth a short call?","Dharma"] },
{ s: "Qualifying a buyer properly", p: "Before you take a property off the market", body: ["Hi [first name],","There is a difference between a buyer who has used an online calculator and one who has a proper decision in principle behind them.","If you want a buyer checked before you commit to them, send them over and I will tell you honestly where they stand.","Dharma"] },
{ s: "The buyers I can usually help", p: "Including the awkward ones", body: ["Hi [first name],","Worth knowing what I cover, because it is broader than most: residential, buy to let, adverse credit, foreign nationals, second charges, commercial, bridging and development finance.","So when a buyer looks difficult, it is worth asking before assuming they cannot proceed.","Dharma"] },
{ s: "Keeping you informed", p: "Without breaching anyone's privacy", body: ["Hi [first name],","When you send someone to me, you hear back about whether the case is progressing and roughly when. Not their finances, which are theirs, but enough that you are not chasing blind.","Dharma"] },
{ s: "Last one from me", p: "My details, whenever", body: ["Hi [first name],","I will stop there rather than keep filling your inbox.","If you need a buyer checked or a sale rescued, my details are below. No fee to you.","All the best,","Dharma"] }
] },
{ title: "Sequence two: existing clients and referrals", intro: "Quarterly. Short, and built around asking properly.",
emails: [
{ s: "How is the house?", p: "A genuine question", body: ["Hi [first name],","Just a note to see how you are getting on since we sorted your mortgage.","If anything has changed, or you have questions about rates, get in touch. There is never a charge for a conversation.","Dharma"] },
{ s: "When your rate ends", p: "Worth diarising now", body: ["Hi [first name],","Know the date your fixed rate ends and start looking six months before.","Reply if you are not sure of yours and I will check.","Dharma"] },
{ s: "If someone you know is looking", p: "A straightforward ask", body: ["Hi [first name],","Most of my work comes from people passing my name on.","If someone you know is buying, remortgaging or has been told no somewhere, send them to me. I will look after them the same way.","Dharma"] }
] }],
after: ["Estate agents who do not reply move to a monthly note. Keep it short and practical, and make it about their problem rather than yours.",
"The most valuable follow up is not an email. Once an agent replies, get in front of them."],
footer: [FLAG("REGULATORY STATUS UNCONFIRMED. Your intake selected 'Neither' while your business name references an RI arrangement with Britannia Financial Services. Nothing here sends until this and the approved wording are confirmed in writing."),
FLAG("CONFIRM: which business name these emails are sent under."),
P("Booking or enquiry link: to be supplied. None was given on your intake.", { size: 18, color: GREY })]
}});

(async () => { for (const c of C) { await write(`07 Online Presence Audit v0.7 - ${c.file}.docx`, buildAudit(c.audit)); await write(`05 Email Plan v0.7 - ${c.file}.docx`, buildEmail(c.email)); } console.log('batch3 done:', C.length * 2, 'files'); })();
