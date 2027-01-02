/* Tier 2 · Builder. Each level: t (title), cards [title, text] x3, qs [question, options (correct first), explanation] x5. */
window.FF_TIERS=window.FF_TIERS||{};
window.FF_TIERS[2]={
m:[
{t:"Inflation & real returns",cards:[
["Inflation eats money","Prices rise over time. If inflation is 4%, something costing $100 today costs $104 next year. Cash under the bed slowly loses buying power."],
["Real return","Real return ≈ your return minus inflation. Savings paying 3% while inflation is 5% gives a real return of about −2%: your money buys less each year."],
["Nominal vs real","Nominal is the raw number. Real is adjusted for inflation. If a company says sales grew 6% in a year with 6% inflation, real growth was about zero. Always ask: real or nominal?"]],
qs:[
["Inflation is 5%. A $20 pizza will cost about how much next year?",["$21","$25","$20.50","$19"],"$20 × 1.05 = $21."],
["Savings pay 2% and inflation is 6%. Real return?",["About −4%","About +8%","About +4%","Exactly 2%"],"2% − 6% ≈ −4%. Your balance grows, but it buys less."],
["Historically, what has best protected buying power over 20+ years?",["A diversified share fund","Cash in a drawer","A current account paying 0%","Gift cards"],"Over long periods diversified shares have usually beaten inflation. Cash has not."],
["Sales rose 8% in a year when prices rose 10%. Roughly what happened to the number of items sold?",["It fell by about 2%","It rose by 8%","It rose by 18%","It stayed the same"],"Real growth ≈ 8% − 10% = −2%. The rise came from higher prices, not more items."],
["Using the rule of 72, at 3% inflation about how long until prices double?",["24 years","3 years","72 years","12 years"],"72 ÷ 3 = 24 years. The rule of 72 works for anything that compounds, including prices."]]},
{t:"Debt, credit & APR",cards:[
["Borrowing costs money","Interest is the price of using someone else's money now. APR (annual percentage rate) includes interest and fees, so it is the fairest way to compare loans."],
["Compounding works against you","Credit card APRs are often 20–30%. A $1,000 balance at 2% a month grows to about $1,270 in a year if you pay nothing. Compounding helps savers and hurts borrowers."],
["Good debt vs bad debt","Debt that raises your earning power or buys something that grows can be sensible. Debt for things that lose value fast costs you twice. Your credit score tracks how reliably you repay."]],
qs:[
["What does APR show?",["The yearly cost of borrowing, including fees","How much you are allowed to borrow","Your monthly salary","The price of a share"],"APR rolls interest and fees into one yearly rate so loans can be compared fairly."],
["You borrow $500 at 10% simple interest for one year. Total to repay?",["$550","$510","$500","$600"],"Interest = 10% of $500 = $50. Total = $550."],
["Which is usually the most sensible kind of debt?",["A reasonable loan for a course that raises your earnings","A loan for a holiday","Card debt for new trainers","A payday loan for a concert ticket"],"Debt that increases future income can pay for itself. The others buy things that are gone quickly."],
["Why is paying only the minimum on a credit card risky?",["Interest keeps compounding on what you still owe","The bank closes your account","It improves your score too fast","Minimum payments are illegal"],"The unpaid balance keeps growing with interest, so the debt can last for years."],
["On a $1,000 one-year loan: Loan A is 8% APR. Loan B is 6% interest plus a $100 fee. Which is cheaper?",["Loan A: $80 vs $160","Loan B, because 6% is lower","They cost the same","Impossible to tell"],"Loan B costs $60 + $100 = $160. The fee makes it far more expensive, which is exactly why APR includes fees."]]},
{t:"Pay, tax & take-home",cards:[
["Gross vs net pay","Gross pay is what you earn before deductions. Net (take-home) pay is what reaches your account after income tax and other deductions such as social insurance or pension."],
["Tax brackets","Many countries use progressive tax: higher slices of income are taxed at higher rates. Only the money inside each slice gets that slice's rate, so a raise never lowers your take-home pay."],
["Tax wrappers","Tax-advantaged accounts (ISAs, Roth IRAs, pensions and similar) let investments grow without yearly tax. Same investment, different wrapper, a very different result after 30 years."]],
qs:[
["Gross pay is $2,000 and deductions are $400. Net pay?",["$1,600","$2,400","$2,000","$400"],"Net = gross − deductions = $1,600."],
["Tax is 0% on the first $10,000 and 20% above that. Tax on $15,000?",["$1,000","$3,000","$1,500","$0"],"Only the $5,000 above $10,000 is taxed: 20% × $5,000 = $1,000."],
["True or false: a raise that moves you into a higher bracket can lower your take-home pay.",["False: only the extra slice is taxed at the higher rate","True: all your income gets the higher rate"],"Brackets apply slice by slice. More gross pay always means more take-home pay."],
["Why use a tax-advantaged account for long-term investing?",["Returns compound without being taxed each year","It guarantees higher returns","It removes all risk","It lets you skip paying bills"],"Avoiding yearly tax drag lets more of your money keep compounding."],
["Same rules (0% up to $10,000, 20% above). Someone earns $30,000. Their average tax rate?",["About 13%","20%","30%","0%"],"Tax = 20% × $20,000 = $4,000. $4,000 ÷ $30,000 ≈ 13%. Your average rate is always below your top rate."]]},
{t:"Reading a company",cards:[
["Revenue vs profit","Revenue is all the money from sales. Profit is what's left after costs. A company can have huge revenue and still lose money."],
["Market cap","Market capitalisation = share price × number of shares. It's what the stock market says the whole company is worth. $50 × 10 million shares = a $500 million company."],
["The P/E ratio","Price-to-earnings = share price ÷ yearly profit per share. A P/E of 20 means investors pay $20 for each $1 of yearly profit. High P/E means high growth expectations; low P/E means cheap or troubled. Compare within one industry."]],
qs:[
["Share price $40, 1 million shares. Market cap?",["$40 million","$40,000","$1 million","$400 million"],"$40 × 1,000,000 = $40 million."],
["Share price $30, earnings per share $2. P/E?",["15","60","32","28"],"$30 ÷ $2 = 15."],
["A high P/E usually signals…",["Investors expect strong future growth","The company has no debt","The share is guaranteed to rise","The company pays big dividends"],"Investors pay up today for profits they expect tomorrow. If growth disappoints, high-P/E shares can fall hard."],
["Revenue $10m, costs $11m. Which is true?",["It made a $1m loss","It made a $10m profit","It made a $1m profit","Revenue equals profit"],"Profit = revenue − costs = −$1m."],
["Shoe maker A: P/E 10, profits shrinking. Shoe maker B: P/E 25, profits growing 30% a year. Most sensible view?",["Neither is automatically better: compare price with growth and risk","A is always better because it's cheaper","B is always better because growth never stops","P/E tells you everything you need"],"Cheap can be a trap and expensive can be justified. Analysts weigh valuation against growth, quality and risk."]]},
{t:"Index funds & fees",cards:[
["Index funds","An index fund buys every company in an index, like the S&P 500 or a world index. No star manager picking shares, so fees are tiny."],
["Fees compound too","$10,000 growing 7% a year for 30 years becomes about $76,000. Take a 1% yearly fee and it's about $57,000. That small fee cost around $19,000. Fees are one thing you control."],
["Active vs passive","Active investing tries to beat the market; passive investing matches it cheaply. Over 15+ years most active funds trail their index. Frequent trading adds costs, taxes and emotional mistakes."]],
qs:[
["What does an index fund do?",["Buys all the companies in an index","Picks only the 3 best shares","Guarantees a profit","Only buys bonds"],"It tracks the whole index, so you own a slice of the entire market."],
["Why are index fund fees usually low?",["No expensive team picking stocks","The government pays them","They never trade anything","They only hold cash"],"Tracking an index is cheap to run, and the saving is passed on."],
["Fund A charges 0.1% a year, Fund B 1.5%. Same holdings. Over 30 years…",["A will very likely leave you with more","B, because higher fees mean better quality","They end the same","Fees don't compound"],"With identical holdings, every extra fee comes straight out of your return, compounding year after year."],
["Investing $100 every month whatever the price is called…",["Dollar-cost averaging","Day trading","Market timing","Short selling"],"You buy more when prices are low and less when high, and you don't need to guess the perfect moment."],
["Over 15+ years, how many active fund managers typically fail to beat their benchmark index?",["Most of them, often 80–90%","About 10%","None","Exactly half"],"Long-term studies such as S&P's SPIVA reports show most active funds lag their index after fees."]]},
{t:"Build a portfolio",cards:[
["Asset allocation","How you split money between shares, bonds and cash matters more than which single shares you pick. Longer horizon and steadier nerves mean you can hold more shares."],
["Rebalancing","Over time winners grow and your mix drifts. Rebalancing means trimming what grew and topping up what fell, back to your target. It makes you sell high and buy low."],
["Match money to goals","Money for next year: cash. Money for 5–10 years: a mix. Money for 30+ years: mostly diversified shares. And first, an emergency fund of 3–6 months' spending."]],
qs:[
["Which decision drives most of a portfolio's long-run behaviour?",["The split between shares, bonds and cash","Which weekday you buy","The colour of the app","How often you check prices"],"Asset allocation sets most of your risk and return."],
["Target 60% shares / 40% bonds. After a great year it's 70/30. Rebalancing means…",["Sell some shares and buy bonds to return to 60/40","Buy more shares","Never touch it","Sell everything"],"You bring the mix back to target, locking in some gains."],
["What should come before investing?",["An emergency fund for surprises","A sports car","A second credit card","Nothing"],"Without a cash cushion, a surprise bill can force you to sell investments at a bad time."],
["Why can a 16-year-old saving for retirement usually hold more shares than a 64-year-old?",["They have decades to recover from drops","Shares are safer for young people","Bonds are banned for teens","Older people can't buy shares"],"Time horizon is the key. Short-term crashes matter less when you won't need the money for 40+ years."],
["$10,000: 60% shares, 40% bonds. Shares rise 50%, bonds stay flat. New share weight?",["About 69%","90%","60%","75%"],"Shares $6,000 → $9,000. Bonds $4,000. Total $13,000. $9,000 ÷ $13,000 ≈ 69%. Time to rebalance."]]}],
b:[
{t:"The P&L statement",cards:[
["Top to bottom","A P&L (profit and loss statement, also called an income statement) is a report of money in and money out over a period, such as a year. It runs top to bottom: revenue − cost of goods sold (COGS) = gross profit. Gross profit − operating costs (rent, salaries, marketing) = operating profit. Then interest and tax give net profit."],
["Margins","Margin = profit ÷ revenue. Gross margin shows how profitable each sale is; operating margin shows how efficient the whole business is. Software often has 80% gross margins; supermarkets about 25%."],
["Fixed vs variable costs","Variable costs rise with each unit (ingredients). Fixed costs stay the same whatever you sell (rent). High fixed costs mean extra sales boost profit a lot, and lost sales hurt a lot. That's operating leverage."]],
qs:[
["Revenue $100k, COGS $40k. Gross profit?",["$60k","$140k","$40k","$100k"],"$100k − $40k = $60k."],
["Revenue $200k, operating profit $30k. Operating margin?",["15%","30%","6.7%","85%"],"$30k ÷ $200k = 15%."],
["Which is a variable cost for a pizza shop?",["Cheese","Rent","The manager's salary","Insurance"],"Cheese use rises with every pizza. The others stay the same however many pizzas are sold."],
["Gross margin tells you…",["How much of each sale is left after the direct cost of making it","Total cash in the bank","How many customers you have","The share price"],"It measures the basic profitability of the product itself."],
["Café: fixed costs $5,000 a month. Coffee sells for $4 and costs $1.50 to make. Break-even coffees per month?",["2,000","1,250","3,334","5,000"],"Each coffee contributes $4 − $1.50 = $2.50. $5,000 ÷ $2.50 = 2,000 coffees."]]},
{t:"Unit economics",cards:[
["CAC","CAC (customer acquisition cost) is how much it costs to win one new customer. CAC = sales and marketing spend ÷ new customers won. Spend $10,000 on ads, win 200 customers: CAC = $50."],
["LTV","LTV (lifetime value) is the total profit one customer brings you over the whole time they stay. Simple version: monthly profit per customer × months they stay. $10 × 20 months = $200."],
["Contribution margin and the golden ratio","Contribution margin is what one sale adds after its own costs: the price minus the variable cost of that one unit. Sell a T-shirt for $20 that costs $8 to make and post, and the contribution margin is $12. Healthy businesses usually want LTV at least 3× CAC. The payback period is how long it takes to earn back the CAC: ideally within about a year. If LTV is below CAC, growing faster just loses money faster."]],
qs:[
["$6,000 of marketing wins 300 customers. CAC?",["$20","$200","$1,800","$6"],"$6,000 ÷ 300 = $20."],
["A customer pays $15 a month, costs $5 a month to serve and stays 12 months. LTV (profit)?",["$120","$180","$60","$15"],"Profit $10 a month × 12 = $120."],
["LTV $90, CAC $120. What happens as this company grows?",["It loses more money with every customer added","It becomes very profitable","Nothing changes","CAC drops to zero"],"Each customer costs $120 to win and only returns $90. Scale makes the hole bigger."],
["Payback period means…",["Months of profit needed to earn back the cost of winning a customer","When a loan is due","Time to build the product","How long customers stay"],"Short payback means cash comes back fast and can be reinvested in growth."],
["Gym app: CAC $40, profit $5 per user per month. Payback period?",["8 months","5 months","40 months","2 months"],"$40 ÷ $5 = 8 months."]]},
{t:"Cash vs profit",cards:[
["Cash is king","Profit is an accounting idea; cash pays the wages. A business can be profitable on paper and still run out of cash, usually because customers pay late or stock sits on shelves."],
["Working capital","Money tied up in stock and unpaid customer invoices (receivables), minus money you owe suppliers (payables). Selling more on 60-day credit can drain cash as you grow."],
["Three statements","A business keeps three main money reports. The income statement shows the profit made over a period, like a year. The balance sheet is a snapshot of one day: what the business owns (its assets) and what it owes to others (its liabilities). What is left over belongs to the owners, and is called equity. So assets = liabilities + equity. The cash flow statement shows the real cash coming in and going out. Analysts read all three together."]],
qs:[
["Why can a profitable company go bust?",["It runs out of cash to pay its bills","Profit is always fake","Banks ban profitable firms","Too many customers pay upfront"],"Bills are paid with cash, not profit. Timing gaps kill businesses."],
["Balance sheet rule: assets = ?",["Liabilities + equity","Revenue − costs","Cash + profit","Debt × interest"],"Everything a company owns was funded either by borrowing (liabilities) or by owners (equity)."],
["Which improves cash flow?",["Getting customers to pay faster","Letting customers pay in 120 days","Buying lots of extra stock","Paying suppliers early for no discount"],"Faster collection brings cash in sooner."],
["Receivables are…",["Money customers owe you","Money you owe suppliers","Your shares","Your rent"],"They're sales you've made but haven't been paid for yet."],
["A toy maker sells $50k of toys to shops in December, but the shops pay in March. Rent and wages are due in January. Main risk?",["A cash crunch despite a profitable December","Too much cash","Profit is too high","No risk"],"The sale is profit on paper, but January bills need cash the maker hasn't received yet."]]},
{t:"Pricing power",cards:[
["Three ways to price","Cost-plus (cost + markup), competitor-based (around rivals' prices) and value-based (what customers think it's worth). Great companies price on value and sense-check against cost and rivals."],
["Price elasticity","Elasticity measures how much demand changes when price changes. Medicine: people still buy if the price rises (inelastic). A crisp brand with many rivals: people switch (elastic)."],
["Price moves profit fast","If your profit margin is 10%, a 1% price rise with the same sales lifts profit by about 10%, because the extra money drops straight to the bottom line."]],
qs:[
["Value-based pricing means…",["Pricing on what customers believe it's worth","Always being cheapest","Adding 10% to cost","Copying rivals exactly"],"It captures the value you create, not just your costs."],
["Which product is most price inelastic?",["Life-saving medicine","A brand of crisps","A streaming service with many rivals","A chocolate bar"],"People need it and have few substitutes, so demand barely moves with price."],
["Cost $8, 25% markup on cost. Price?",["$10","$8.25","$12","$2"],"25% of $8 = $2. $8 + $2 = $10."],
["A firm raises its price 10% and sells 20% fewer units. Demand is…",["Elastic: customers are price-sensitive","Inelastic","Perfectly fixed","Unaffected"],"Sales fell by more (in %) than the price rose."],
["Price $10, variable cost $6, sells 1,000. Raise price to $11 and sales drop to 900. Contribution profit?",["Rises from $4,000 to $4,500","Falls to $3,600","Stays at $4,000","Falls to $900"],"Before: $4 × 1,000 = $4,000. After: $5 × 900 = $4,500. Fewer sales, more profit."]]},
{t:"Moats & five forces",cards:[
["Moats","A moat stops rivals stealing your profits: brand, network effects (more users make it better), switching costs (hard to leave), cost advantages from scale, or patents."],
["Porter's five forces","How profitable can an industry be? Check rivalry between competitors, threat of new entrants, threat of substitutes, power of buyers and power of suppliers. Strong forces squeeze profits."],
["Pick a lane","Most winning strategies either have the lowest cost (budget airlines) or are different enough that customers pay more (luxury brands). Stuck in the middle is dangerous."]],
qs:[
["A messaging app gets more useful as more friends join. This moat is…",["A network effect","A patent","Cheap rent","A low price"],"Each new user adds value for everyone else, which makes it hard for rivals to catch up."],
["Which is NOT one of Porter's five forces?",["The CEO's personality","Threat of substitutes","Power of buyers","Threat of new entrants"],"The forces describe the industry, not the people running one company."],
["Many rivals, identical products, customers switch easily. Industry profits are likely…",["Low","Very high","Guaranteed","Unaffected"],"High rivalry and powerful buyers push prices, and profits, down."],
["A budget airline mainly competes on…",["Lowest cost","A luxury experience","Network effects","Patents"],"Cost leadership: strip out extras to offer the lowest fare."],
["A local bakery chain faces a new supermarket bakery. Best moat to build?",["A loyal brand with unique products and a membership perk","Prices below cost forever","Copy the supermarket exactly","Nothing: moats are only for tech"],"Differentiation plus switching costs (a perk) gives customers reasons to stay. Pricing below cost just burns cash."]]},
{t:"Growth & scaling",cards:[
["TAM, SAM, SOM","Total addressable market = everyone who could buy. Serviceable available market = the part your product and channels can reach. Serviceable obtainable market = the share you can realistically win soon. Investors trust bottom-up SOMs."],
["Four growth paths","Sell more to existing customers, win new customers in your market, launch new products, or enter new markets (the Ansoff matrix). Risk rises as you move to new products and new markets."],
["Scaling","Scaling means revenue grows faster than costs. Watch what breaks as you grow: quality, cash, team, service. Many startups die from growing too fast."]],
qs:[
["SOM means…",["The share of the market you can realistically win soon","Everyone on Earth","The size of your office","Total sales of all rivals"],"SOM is the grounded, near-term number."],
["Selling a brand-new product in a brand-new country is…",["The riskiest growth path (diversification)","The safest growth path","The same as cutting costs","Market penetration"],"Both the product and the market are unknown, so risk is highest."],
["Revenue grows 50% but costs grow 80%. The company is…",["Not scaling well: margins are shrinking","Scaling perfectly","About to be cash-rich","Lowering its CAC"],"Scaling means costs grow slower than revenue."],
["A founder says: ‘The food market is $8 trillion, so if we get 1% we're huge.’ Biggest problem?",["A top-down 1% guess ignores whether you can actually reach and win those customers","The number is too small","Food isn't a market","1% is hard maths"],"This is the classic ‘1% of a huge market’ fallacy. Build the number bottom-up instead."],
["Bottom-up SOM: 200 gyms in your city, you can reach half, expect to win 20% of those, each pays $1,200 a year. Annual SOM?",["$24,000","$240,000","$120,000","$48,000"],"200 × 50% = 100. × 20% = 20 gyms. × $1,200 = $24,000."]]}],
t:[
{t:"MECE thinking",cards:[
["MECE","Mutually Exclusive, Collectively Exhaustive. Split a problem into buckets that don't overlap (ME) and together cover everything (CE). It's the number one habit of top consultants."],
["Example","Why are profits down? MECE split: revenue is down, or costs are up (or both). Then revenue = price × volume. Nothing missing, nothing counted twice."],
["Spot the overlap","‘Teens, students, adults’ overlaps: a teen can be a student. ‘Under 18, 18–64, 65+’ is MECE. Test every list: could something fit two buckets? Could something fit none?"]],
qs:[
["MECE stands for…",["Mutually Exclusive, Collectively Exhaustive","Most Efficient Cost Estimate","Market Entry, Competitor Evaluation","Many Easy Choices Everywhere"],"No overlaps, no gaps."],
["Which split of a school's students is MECE?",["By year group","Sporty, clever and creative","Tall, funny and new","Kids who like maths, kids who like art"],"Each student is in exactly one year group, and every student has one."],
["The classic MECE starting split for profit is…",["Revenue − costs","Price × cost","Customers + products","Sales ÷ staff"],"Every profit problem is a revenue problem, a cost problem or both."],
["‘Ways to get to school: car, bus, walking.’ What's wrong?",["Not collectively exhaustive: bikes, trains and more are missing","The buckets overlap","It's perfectly MECE","Too many buckets"],"Gaps break the CE half. Adding ‘other’ is a quick fix."],
["Revenue fell. Best MECE next split?",["Units sold × price per unit","Marketing, weather, the economy","Online vs mobile vs younger customers","Good products and bad products"],"Volume × price covers every possible cause with no overlap. The others overlap or have gaps."]]},
{t:"Issue trees & hypotheses",cards:[
["Issue trees","An issue tree breaks one big question into smaller MECE questions, level by level, until each branch can be answered with data. It turns ‘Why are we failing?’ into a checklist."],
["Hypothesis first","Consultants don't boil the ocean. They form an early best guess (‘Profits fell because a rival cut prices’) and test it with data. Wrong? Drop it fast and test the next."],
["The 80/20 rule","Often 80% of results come from 20% of causes (the Pareto principle). Find the few branches that matter most and dig there first."]],
qs:[
["The purpose of an issue tree is to…",["Break a big problem into smaller answerable questions","Draw a family tree","Plan a tree-planting event","List every idea in no order"],"Each branch becomes a question data can answer."],
["A good hypothesis is…",["A specific, testable best guess","A fact you already know","A vague feeling","A final answer you never change"],"If it can't be tested, it can't guide your work."],
["The data proves your hypothesis wrong. You should…",["Drop it and test the next most likely one","Ignore the data","Change the data","Give up the project"],"Killing wrong ideas quickly is a feature, not a failure."],
["Which is an 80/20 example?",["20% of products make 80% of profit","Everything matters equally","Profit is always 20%","80% of customers are new"],"A few causes usually explain most of the effect."],
["Hypothesis: ‘Cinema ticket sales fell because a new streaming service launched.’ Which data tests it best?",["Sales before vs after launch, compared with cinemas where the service isn't available","The popcorn recipe","A survey of the owner's friends","Last summer's weather"],"A before/after comparison with a control group separates the streaming effect from everything else."]]},
{t:"Market sizing",cards:[
["Estimate anything","Interviewers ask things like ‘How many pizzas are eaten in the UK each year?’ to test structure, not trivia. Break it into guessable pieces: population × share who eat pizza × pizzas each per year."],
["Top-down vs bottom-up","Top-down starts from a big total and narrows it. Bottom-up builds from units (shops × sales per shop). Doing both and comparing is a strong sanity check."],
["Round smartly","Use friendly numbers and say your assumptions out loud. Being within 2–3× of the truth with clear logic beats a lucky exact guess."]],
qs:[
["In a market-sizing question the interviewer mostly cares about…",["Your structure and assumptions","The exact number","Using a calculator","How fast you guess"],"Clear, sensible logic is the skill being tested."],
["60m people, half eat pizza, each eats about 25 pizzas a year. Pizzas per year?",["750 million","1.5 billion","30 million","25 million"],"60m × 50% = 30m eaters. × 25 = 750 million."],
["Bottom-up sizing of a city's coffee sales starts with…",["Number of cafés × cups sold per café","The world coffee market","The price of a coffee bean","The history of coffee"],"Bottom-up builds from countable units."],
["Your estimate is 10× bigger than a quick top-down check. You should…",["Recheck your assumptions for an error","Ignore the check","Pick the bigger one","Average them without thinking"],"A 10× gap usually means one assumption is badly off."],
["Piano tuners in a city of 1 million: 2.5 people per household, 1 piano per 20 households, each tuned once a year, a tuner does 4 a day for 250 days. About how many tuners?",["About 20","About 2,000","About 200","About 2"],"400,000 households ÷ 20 = 20,000 pianos = 20,000 tunings a year. One tuner does 1,000 a year, so about 20 tuners."]]},
{t:"Data traps",cards:[
["Read the axes first","The y-axis is the line of numbers up the side of a chart. If it starts at 90 instead of 0, a 2% gap looks huge. Check the axis, units and time period before reacting."],
["Averages hide things","The mean (average) adds every value and divides by how many there are. The median is the middle value when they are in order. An outlier is one value far from the rest: it drags the mean, but not the median. Nine people earn $30k and one earns $3m: mean $327k, median $30k."],
["Percent vs percentage points","A rate rising from 2% to 3% is up 1 percentage point, but up 50%. Both are true; headlines choose whichever sounds bigger."]],
qs:[
["A chart's y-axis starts at 98 instead of 0. Risk?",["Small differences look dramatic","Nothing","The numbers become wrong","It turns into a pie chart"],"The data is right but the picture exaggerates it."],
["Four houses at $200k and one at $5m. Best measure of a ‘typical’ house?",["Median","Mean","Maximum","Sum"],"The median is $200k. The mean ($1.16m) is pulled up by one mansion."],
["Unemployment goes from 4% to 5%. That's a rise of…",["1 percentage point (a 25% relative increase)","1%","5 percentage points","25 percentage points"],"5 − 4 = 1 point; 1 ÷ 4 = 25% relative."],
["A survey of 10 people at a gym finds ‘90% of people exercise daily’. Main problem?",["A tiny, biased sample","Too many people were asked","Percentages aren't allowed","Gyms are always right"],"People at a gym aren't typical, and 10 is far too few."],
["Sales grow from 200 to 300 units, then fall back from 300 to 200. In percentages?",["+50% then −33%: back where it started","+50% then −50%","+100% overall","−33% overall"],"100 ÷ 200 = +50%. 100 ÷ 300 = −33%. Percentage changes depend on the starting point."]]},
{t:"Expected value",cards:[
["Expected value","EV = probability × payoff, added up across outcomes. A 50% chance of $100 and a 50% chance of $0 has an EV of $50. Investors, poker players and consultants compare risky options this way."],
["Risk appetite","Same EV can mean different risk. A sure $50 vs a coin flip for $100: same EV, but many people and firms rightly prefer the sure thing if losing would hurt badly."],
["Sunk costs","Money already spent and unrecoverable shouldn't drive future decisions. ‘We've spent $2m, we can't stop now’ is a classic trap. Judge only future costs and benefits."]],
qs:[
["20% chance of $500, 80% chance of $0. EV?",["$100","$500","$400","$0"],"0.2 × $500 = $100."],
["A sunk cost is…",["Money already spent that you can't get back","A future cost","A tax refund","A boat repair"],"Because it's gone whatever you do next, it shouldn't change the decision."],
["Option A: a certain $70. Option B: 40% chance of $200, 60% chance of $0. Higher EV?",["B, at $80","A, at $70","They're equal","Can't tell"],"0.4 × $200 = $80 beats $70. Whether to take the risk is a separate question."],
["You paid $15 for a film; after 30 minutes it's awful. Rational choice?",["Leave if your time is worth more than the rest of the film: the $15 is gone either way","Stay because you paid","Buy another ticket","Ask friends to refund you"],"The ticket is a sunk cost. Only the next 90 minutes are still your choice."],
["A launch costs $1m. 30% chance it earns $5m; 70% chance it earns $0.5m. Expected profit?",["$0.85m","$1.85m","$4m","−$0.5m"],"Expected revenue = 0.3 × 5 + 0.7 × 0.5 = $1.85m. Minus $1m cost = $0.85m."]]},
{t:"Answer first",cards:[
["The pyramid principle","Leaders want the answer, then the reasons. Lead with your recommendation, support it with about three key arguments, and back each with data. This structure is called the pyramid principle, developed by Barbara Minto."],
["So what?","Every sentence must pass the ‘so what?’ test. ‘Sales fell 12%’ is a fact. ‘Sales fell 12% because our biggest store lost its parking; fixing it recovers most of the loss’ is an insight."],
["Synthesis","Don't list ten findings. Tell the one story they add up to, then the risks and next steps."]],
qs:[
["In the pyramid principle, what comes first?",["The main recommendation","All the data","The company history","Your method"],"Answer first, then support."],
["Which is an insight rather than a fact?",["Sales fell 12% because a rival opened next door; matching their delivery offer could win back half","Sales fell 12%","We have 40 stores","The CEO likes blue"],"An insight explains why and what to do about it."],
["How many key supporting points is a good rule of thumb?",["About three","One hundred","Zero","Always exactly seven"],"Three is easy to remember and usually enough to make the case."],
["The CEO has 30 seconds. You say…",["We should close the 5 loss-making stores: it adds $2m profit and frees cash to grow online","Let me walk you through our 40-slide method","We found lots of interesting data","It depends"],"Recommendation + impact + reason, in one breath."],
["Best structure for a final recommendation?",["Recommendation → three reasons with data → risks → next steps","Data → more data → no conclusion","Risks only","A joke, then the data"],"This is the classic consulting close: answer, support, risks, action."]]}],
a:[
{t:"How machines learn",cards:[
["Supervised learning","Learn from labelled examples, like thousands of emails marked spam or not. The model links inputs to labels, then predicts labels for new data."],
["Unsupervised learning","No labels. The model finds structure by itself, like grouping shoppers into clusters with similar habits. Great for finding groups you didn't know existed."],
["Reinforcement learning","Learn by trial and reward. An agent tries actions, gets points for good outcomes and improves, like learning a game. Also used to tune chatbots with human feedback."]],
qs:[
["Training on photos labelled ‘cat’ or ‘dog’ is…",["Supervised learning","Unsupervised learning","Reinforcement learning","Not machine learning"],"The labels supervise the learning."],
["Grouping customers into similar segments without labels is…",["Unsupervised learning (clustering)","Supervised learning","Reinforcement learning","Data entry"],"The model finds the groups on its own."],
["An AI learns a racing game by gaining points for speed and losing points for crashes. This is…",["Reinforcement learning","Supervised learning","Clustering","Copying"],"Rewards and penalties shape its behaviour."],
["Predicting house prices from size and location using past sales is…",["Supervised learning (regression)","Unsupervised learning","Reinforcement learning","Random guessing"],"Past sale prices are the labels; the output is a number, so it's regression."],
["A bank wants to catch fraud but has very few labelled fraud cases. Smart first approach?",["Use unsupervised anomaly detection to find unusual transactions, then have experts label them","Wait 10 years for more fraud","Label everything as fraud","Use reinforcement learning on customers"],"Unsupervised methods surface oddities; human labels then make a supervised model possible."]]},
{t:"Is the model any good?",cards:[
["Accuracy can lie","If 99% of emails aren't spam, a model that always says ‘not spam’ is 99% accurate and useless. With rare events, accuracy alone misleads."],
["Precision and recall","Precision: of everything flagged, how much was right? Recall: of all real cases, how many were caught? A cancer test wants high recall; a spam filter wants high precision."],
["Every model trades off","True positives, false positives, true negatives, false negatives. Models trade false alarms against misses. Choose based on what each mistake costs."]],
qs:[
["A model flags 10 emails as spam; 8 really are. Precision?",["80%","10%","8%","20%"],"8 ÷ 10 = 80%."],
["There are 20 real spam emails and the model caught 8. Recall?",["40%","80%","8%","20%"],"8 ÷ 20 = 40%."],
["For airport security screening, what matters most?",["High recall: don't miss real threats","High precision: never bother anyone","Accuracy only","Speed only"],"A miss is far costlier than an extra bag check."],
["A false positive is when…",["The model says yes, but the truth is no","The model says no and the truth is no","The model says yes and the truth is yes","The computer breaks"],"A false alarm."],
["1,000 patients, 10 sick. A model says everyone is healthy. Accuracy and recall?",["99% accuracy, 0% recall","99% accuracy, 99% recall","1% accuracy, 100% recall","50% each"],"990 of 1,000 are right (99%), but it catches 0 of the 10 sick patients."]]},
{t:"Data: bias & overfitting",cards:[
["Garbage in, garbage out","Models learn whatever is in the data, including human bias. A hiring model trained on past hires who were mostly men may learn to favour men."],
["Overfitting","A model that memorises training data scores brilliantly in training and badly on new data, like memorising last year's exam answers. Fix it with held-out testing, simpler models and more data."],
["Train/test split","Keep some data the model never sees in training and test on that. If test data or future information sneaks into training (data leakage), results look amazing and are fake."]],
qs:[
["99% on training data, 60% on new data. Likely problem?",["Overfitting","Underfitting","A perfect model","Too much test data"],"It memorised instead of learning general patterns."],
["Why keep a separate test set?",["To check performance on data the model has never seen","To train faster","Because the law says so","For backups"],"It's the honest exam."],
["A face-recognition system trained mostly on one skin tone works worse on others. Cause?",["Biased, unrepresentative training data","Faces are random","The computer is old","Too much testing"],"The model never learned enough from under-represented groups."],
["Data leakage means…",["Information from the test set or the future sneaks into training","Hackers steal the data","The dataset is too small","Water damage"],"It inflates scores in ways that disappear in real use."],
["A model predicts which students will fail using ‘extra-help sessions attended this term’, which is only known after term ends. Problem?",["Leakage: it uses information not available when predicting","Bias against teachers","Overfitting to the weather","Nothing: more data is better"],"Only use data you'd actually have at the moment you make the prediction."]]},
{t:"Inside an LLM",cards:[
["Next-token prediction","A large language model (LLM) like Claude is trained on huge amounts of text to predict the next token, a chunk of a word. At massive scale this produces writing, coding and reasoning skills."],
["Hallucinations","Because LLMs generate likely-sounding text, they can state false things confidently, like inventing a source. Verify important facts, numbers and citations."],
["Prompting well","Give context, a clear goal, examples and the format you want. Ask it to show reasoning, check its work, or say when it's unsure. Better input, better output."]],
qs:[
["At its core, an LLM is trained to…",["Predict the next token of text","Search a database of correct answers","Copy one website","Think exactly like a human brain"],"Everything else emerges from that one training goal at huge scale."],
["An AI gives you a confident quote with a book reference. You should…",["Check that the source exists and says that","Trust it: AI never errs","Assume it's always fake","Post it immediately"],"Trust, but verify."],
["Which prompt is best?",["Explain compound interest to a 14-year-old in 3 bullet points with one example using $100","Money?","Tell me stuff","Write"],"Audience, length, format and an example: clear instructions."],
["A token is…",["A chunk of text, often part of a word","A coin in a game","A password","A whole book"],"Models read and write in tokens."],
["Why might an LLM botch a long multiplication but explain the method well?",["It predicts plausible text rather than calculating, unless it uses a tool or careful steps","It's lazy","Maths is banned","It has no number data"],"Language skill isn't a calculator. Tools and step-by-step working help."]]},
{t:"AI in business",cards:[
["Find the right problem","Good AI projects target a costly, repetitive task with plenty of data, like sorting support tickets. Bad ones start with ‘we need AI’ and hunt for a problem."],
["Build vs buy","Buying a tool is fast and cheap to start. Building is slower and costlier but can become a moat if it uses your unique data. Most firms should buy first and build only where it creates an edge."],
["AI ROI","Return on investment = (benefit − cost) ÷ cost. Count hidden costs: data cleaning, training staff, checking outputs and fixing errors. Pilot small, measure, then scale what works."]],
qs:[
["Best first AI project?",["Automating a repetitive, high-volume task with good data","Replacing the CEO","Anything with ‘AI’ in the name","A task done once a year"],"High volume + good data = real, measurable value."],
["A project costs $50k and saves $150k. ROI?",["200%","300%","100%","50%"],"($150k − $50k) ÷ $50k = 200%."],
["When might building your own AI make sense?",["When your unique data could give an edge rivals can't copy","Always","Never","When you have no data"],"Proprietary data is what turns AI into a moat."],
["Before rolling AI out company-wide you should…",["Run a small pilot and measure results","Fire all staff","Skip testing","Buy every tool available"],"Pilots reveal real benefits and hidden costs cheaply."],
["AI handles 60% of 10,000 monthly support tickets. A human-handled ticket costs $5. The AI costs $12,000 a month. Monthly saving?",["$18,000","$30,000","$50,000","$12,000"],"6,000 tickets × $5 = $30,000 saved, minus $12,000 = $18,000."]]},
{t:"AI risk & ethics",cards:[
["Who's accountable?","AI doesn't remove responsibility. If an AI unfairly denies someone a loan, the company using it is accountable. Keep a human in the loop for high-stakes decisions."],
["Privacy and security","Don't paste secrets or personal data into tools that aren't approved for it. Data can be stored, leaked or used for training. Ask: who sees this, and where does it go?"],
["Fairness and transparency","Test models for bias across groups, explain how decisions are made and let people challenge them. Laws such as the EU AI Act set stricter rules for high-risk uses like hiring and credit."]],
qs:[
["An AI tool wrongly rejects a loan applicant. Who is responsible?",["The company using the AI","Nobody","The applicant","The electricity provider"],"Using a tool doesn't hand off accountability."],
["Safest habit with AI chat tools at work?",["Don't paste confidential or personal data unless the tool is approved for it","Paste everything for better answers","Share passwords to save time","Turn off security"],"Treat what you paste as potentially shared."],
["‘Human in the loop’ means…",["A person reviews or can override important AI decisions","A human lives in the computer","The AI watches humans","Humans are removed"],"It keeps judgement and accountability with people."],
["Which AI use is high-risk and needs the most care?",["Deciding who gets a job interview","Suggesting a playlist","Fixing typos","Picking a wallpaper"],"It affects people's lives and can embed bias."],
["A school wants AI to mark essays. Best plan?",["Pilot it, compare with teacher marks, check for bias, keep teachers reviewing final grades","Let AI decide all grades immediately","Ban all technology","Let students mark themselves"],"Pilot, measure, check fairness and keep a human in the loop."]]}]
};
