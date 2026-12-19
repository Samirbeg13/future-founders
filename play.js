/* Future Founders: the final challenge inside each level's maze mission.
   ['sort', instruction, [bin0, bin1], [[item, bin], ...]]
   ['match', instruction, [[term, meaning], ...]]
   ['order', instruction, [first, second, ...]]   (shown shuffled) */
window.FF_PLAY={
/* ---------- The Vault, Foundation ---------- */
m0:['sort','Sort each spend before it hits the floor',['Need','Want'],[['Rent for a home',0],['Concert tickets',1],['Weekly groceries',0],['A gaming skin',1],['School shoes',0],['Designer hoodie',1],['Water bill',0]]],
m1:['order','$100 left alone for 10 years. Line them up from smallest to biggest pot',['Under the mattress (0%)','Savings account at 2%','Invested at 5%','Invested at 8%']],
m2:['match','Link each investment to what it really is',[['Share (stock)','A tiny slice of a company'],['Bond','A loan you give that pays interest'],['Fund','A basket of many investments'],['Dividend','Profit a company pays to owners']]],
m3:['sort','Riskier or safer? Sort them fast',['Riskier','Safer'],[['All savings in one new company',0],['Government savings bond',1],['Global index fund',1],['Borrowing to buy one hot stock',0],['Spread across 500 companies',1],['A "guaranteed 50%" scheme',0]]],
m4:['sort','Smart habit or trap?',['Smart habit','Trap'],[['Invest a little every month',0],['Panic-sell when prices drop',1],['Check the fees first',0],['Buy because it is trending',1],['Think in years, not days',0],['Everything in one "sure thing"',1]]],
m5:['order','Build a starter money plan in the right order',['Make a budget that covers needs','Build an emergency fund','Pay off high-interest debt','Invest regularly in a spread-out fund']],
/* ---------- Hustle Street, Foundation ---------- */
b0:['match','Link each word to its meaning',[['Customer','The person who pays'],['Product','What you sell'],['Profit','Money left after costs'],['Entrepreneur','Person who starts a business']]],
b1:['sort','Cupcake stall: money in or money out?',['Revenue','Cost'],[['Selling 50 cupcakes',0],['Buying flour and sugar',1],['Stall rental fee',1],['Online orders paid',0],['Paying a helper',1],['Catering a party',0]]],
b2:['sort','What happens to the price?',['Price rises','Price falls'],[['Heatwave: fans sell out',0],['Ten lemonade stands on one street',1],['Only 1,000 consoles made',0],['Winter coats in July',1],['Concert sells out in minutes',0],['Old phone after the new one launches',1]]],
b3:['order','Walk a shopper down the funnel',['Sees your ad (awareness)','Checks your page (interest)','Decides it fits (desire)','Buys (action)','Tells friends (loyalty)']],
b4:['match','Link each growth move to what it means',[['Scale','Serve far more customers, costs grow slower'],['Franchise','Others pay to run your brand elsewhere'],['Investor','Gives cash for a share of the business'],['Reinvest','Put profits back into the business']]],
b5:['order','Launch like a founder: put the steps in order',['Spot a real problem','Talk to possible customers','Build a simple test version','Get feedback and improve','Grow what works']],
/* ---------- Mind Games, Foundation ---------- */
t0:['sort','Fact or opinion?',['Fact','Opinion'],[['Water boils at 100°C at sea level',0],['Pizza is the best food',1],['Paris is the capital of France',0],['Maths is boring',1],['The match ended 2–1',0],['That film was too long',1]]],
t1:['sort','Which sources can you trust more?',['Trust more','Check carefully'],[['Study checked by experts',0],['Anonymous viral post',1],['Official statistics office',0],['Advert: "doctors love it"',1],['Article with named sources',0],['Screenshot with no source',1]]],
t2:['match','Name the trick',[['Straw man','Twisting a point into a weaker one'],['Ad hominem','Attacking the person, not the idea'],['Bandwagon','Everyone does it, so it is right'],['False choice','Pretending there are only two options']]],
t3:['match','Name the thinking trap',[['Confirmation bias','Only noticing what agrees with you'],['Anchoring','Stuck on the first number you hear'],['Sunk cost','Carrying on because you already spent a lot'],['Overconfidence','Surer than the evidence allows']]],
t4:['sort','Fair number or sneaky number?',['Can mislead','Fair'],[['Graph axis starts at 95',0],['"Sales up 300%" (1 sale to 4)',0],['Survey of 1,000 random people',1],['Bar chart starting at zero',1],['"4 out of 5 agree" (5 asked)',0],['Percent with the real numbers shown',1]]],
t5:['order','Make a strong decision, step by step',['Define the problem clearly','Gather facts from good sources','List options and trade-offs','Decide and explain why','Check how it went']],
/* ---------- The Grid, Foundation ---------- */
a0:['sort','AI or not AI?',['Uses AI','Not AI'],[['Face unlock on a phone',0],['A light switch',1],['Email spam filter',0],['A paper map',1],['Video recommendations',0],['A kitchen timer',1]]],
a1:['order','How a machine learns: put it in order',['Collect lots of examples','Label the examples','Train: find the patterns','Test on new examples','Use it and keep improving']],
a2:['match','Link the chatbot words',[['Prompt','What you type to the AI'],['Large language model','Trained on huge amounts of text'],['Hallucination','A confident answer that is made up'],['Generative AI','Creates new text, images or audio']]],
a3:['sort','Strong prompt or weak prompt?',['Strong','Weak'],[['Explain photosynthesis for a 12-year-old in 5 bullets',0],['Tell me stuff',1],['Act as a running coach: 3 tips for my 5k',0],['Make it better',1],['Summarise this article in 3 sentences',0],['Write something',1]]],
a4:['sort','Safe or not safe with AI?',['Safe','Not safe'],[['Ask how volcanoes work',0],['Type in your password',1],['Check facts with a second source',0],['Upload a friend\'s photo without asking',1],['Say when you used AI for homework',0],['Share your home address',1]]],
a5:['match','Link each AI strategy word',[['Automate','AI handles the repetitive tasks'],['Augment','AI helps a person do the job better'],['Human review','A person checks important AI output'],['Data privacy','Protecting what people share']]],
/* ---------- The Vault, Builder ---------- */
'm2-0':['order','Inflation is 3%. Rank by REAL return, lowest first',['Cash at 0% (−3% real)','Savings at 2% (−1% real)','Bond at 4% (+1% real)','Shares at 7% (+4% real)']],
'm2-1':['sort','Good debt habit or debt trap?',['Good habit','Trap'],[['Pay the card in full every month',0],['Only ever pay the minimum',1],['Compare APRs before borrowing',0],['Payday loan for new trainers',1],['Borrow for a course that lifts your pay',0],['New card to pay off the old card',1]]],
'm2-2':['order','Follow the payslip from top to bottom',['Gross pay','Tax-free allowance applied','Income tax taken off','Other deductions (NI, pension)','Net pay lands in your account']],
'm2-3':['match','Link each company number to its meaning',[['Revenue','Total money from sales'],['Net income','Profit after all costs and tax'],['P/E ratio','Share price ÷ earnings per share'],['Market cap','Share price × number of shares']]],
'm2-4':['sort','Lower cost or higher cost for an investor?',['Lower cost','Higher cost'],[['Index fund, 0.1% fee',0],['Active fund, 1.5% fee',1],['Trading every day',1],['Buy and hold for years',0],['ETF tracking the whole market',0],['5% entry fee',1]]],
'm2-5':['order','Set up a portfolio in the right order',['Set your goal and time horizon','Decide how much risk you can take','Choose the mix: shares, bonds, cash','Pick low-cost funds','Rebalance once a year']],
/* ---------- Hustle Street, Builder ---------- */
'b2-0':['order','Build a P&L from top to bottom',['Revenue','Cost of goods sold','Gross profit','Operating expenses','Net profit']],
'b2-1':['match','Link the unit economics terms',[['CAC','Cost to win one new customer'],['LTV','Profit a customer brings over time'],['Contribution margin','Price minus variable cost per unit'],['Payback period','Time to earn back the CAC']]],
'b2-2':['sort','Does cash come in or go out?',['Cash in','Cash out'],[['Customer pays an old invoice',0],['Buying stock in advance',1],['Bank loan arrives',0],['Paying suppliers early',1],['Selling old equipment',0],['Paying a year\'s rent upfront',1]]],
'b2-3':['sort','Strong or weak pricing power?',['Strong','Weak'],[['A brand fans love',0],['Same product sold by 100 shops',1],['Hard to switch away from',0],['Prices compared in seconds online',1],['Patent-protected medicine',0],['Plain bottled water',1]]],
'b2-4':['match','Link each of the five forces',[['Rivalry','How hard current rivals fight'],['New entrants','How easily new players join'],['Supplier power','Can suppliers push your costs up?'],['Buyer power','Can customers push your prices down?'],['Substitutes','Different products that do the same job']]],
'b2-5':['sort','Scales well or hard to scale?',['Scales well','Hard to scale'],[['App sold online',0],['Hand-made custom furniture',1],['Subscription software',0],['Founder tutors every student',1],['Marketplace for buyers and sellers',0],['Celebrity chef cooks every dish',1]]],
/* ---------- Mind Games, Builder ---------- */
't2-0':['sort','MECE or not? (no overlaps, no gaps)',['MECE','Not MECE'],[['Ages: under 18 / 18–64 / 65+',0],['Costs: fixed / variable',0],['Cars: red / fast / electric',1],['Revenue: price × volume',0],['Students: girls / athletes',1],['Weather: sunny / rainy / sometimes',1]]],
't2-1':['order','Break down "Why is profit falling?" from top to bottom',['Profit is falling','Revenue or costs?','Revenue: price or volume?','Volume: fewer customers or fewer buys each?','Test each branch with data']],
't2-2':['order','Size the UK dog-food market step by step',['Start with the population (~67m)','Turn it into households (~28m)','Share with a dog (~1 in 4)','Food spend per dog per year','Multiply it out']],
't2-3':['match','Name the data trap',[['Correlation is not causation','Ice cream and sunburn rise together: heat drives both'],['Survivorship bias','Only studying the winners'],['Small sample','Judging from five people'],['Cherry-picking','Showing only the data that helps you']]],
't2-4':['order','Rank the bets by expected value, lowest first',['10% chance of $40','A sure $5','50% chance of $12','25% chance of $40']],
't2-5':['order','Build an answer-first reply',['Lead with the answer','Give three key reasons','Back each reason with data','Finish with the next step']],
/* ---------- The Grid, Builder ---------- */
'a2-0':['match','Link each way machines learn',[['Supervised','Learns from labelled examples'],['Unsupervised','Finds groups in unlabelled data'],['Reinforcement','Learns by trial, error and rewards'],['Training data','The examples a model learns from']]],
'a2-1':['sort','Good test or bad test of a model?',['Good test','Bad test'],[['Test on data it never saw',0],['Test on its own training data',1],['Check precision and recall',0],['Only accuracy when 99% are one class',1],['Compare with a simple baseline',0],['Judge it on three examples',1]]],
'a2-2':['match','Link the model problems and fixes',[['Overfitting','Memorises training data, fails on new data'],['Underfitting','Too simple to catch the pattern'],['Data bias','Training data does not represent everyone'],['Validation set','Held-back data to catch overfitting']]],
'a2-3':['order','What happens when you send a prompt?',['Text is split into tokens','Tokens become numbers','Attention weighs the context','The model predicts the next token','Repeat until the answer is done']],
'a2-4':['sort','Great or poor use of AI in a business?',['Great use','Poor use'],[['Sort support emails by topic',0],['AI fires staff with no review',1],['Forecast stock from sales data',0],['Publish AI legal advice unchecked',1],['Draft ad ideas for people to edit',0],['Diagnose patients with no doctor',1]]],
'a2-5':['match','Link the AI ethics principles',[['Transparency','Saying how and when AI is used'],['Accountability','A person answers for AI decisions'],['Fairness','Outcomes do not disadvantage groups'],['Privacy','Personal data is protected']]]
};
