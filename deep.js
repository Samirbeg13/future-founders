/* Deep dives: extra topic tracks inside a subject, with one lesson per stage that gets more detailed each stage.
   FF_DEEP[world] = [{id, ico, name, what, lessons:{1:lesson,2:...,4:...}}]. Each lesson: t, cards [title, text] x3, qs [question, options (correct first), explanation] x5.
   The app adds track j's lesson k to that subject's Stage k as level 6+j, and its mini-game to FF_PLAY (key m6, m2-6, ...).
   Tax and legal rules differ by country: the lessons teach the ideas and use clearly labelled country examples. */
window.FF_DEEP=window.FF_DEEP||{};
window.FF_DEEP.m=[{id:"trusts",ico:"📜",name:"Trusts",what:"Trusts, wills and passing on wealth",lessons:{
1:{t:"Trusts: the basics",cards:[
["What is a trust?","A trust is a promise with a guardian. One person hands money or things to someone they trust, who looks after them for somebody else. There are three roles: the settlor gives, the trustee looks after, and the beneficiary benefits."],
["Wills and trusts","A will is a letter of instructions that only works after someone dies: it says who gets what. A trust can start working straight away, while the person is still alive, and can keep looking after money for many years."],
["Why families use trusts","Families use trusts to look after money for children until they are old enough, to keep it safe, and to keep plans private. Trustees must follow the written rules, called the trust deed, and always act for the beneficiaries."]],
qs:[
["In a trust, who looks after the money for someone else?",["The trustee","The beneficiary","The settlor","The shopkeeper"],"The trustee looks after the money and follows the rules of the trust."],
["Grandma puts $10,000 into a trust for Leo. What is Leo?",["The beneficiary","The trustee","The settlor","The judge"],"Leo benefits from the trust, so he is the beneficiary. Grandma, who gave the money, is the settlor."],
["When does a will start to work?",["After the person dies","The day it is written","On the person's next birthday","When the bank decides"],"A will only takes effect after death."],
["Which one can start helping while the person is still alive?",["A trust","A will","Neither of them","Only a gift card"],"A trust can be set up and start working during the person's lifetime."],
["What must trustees do?",["Act in the beneficiaries' best interests","Spend the money on themselves","Keep the rules secret from the beneficiaries","Give everything away on day one"],"Trustees have a duty to look after the trust for the beneficiaries, following the trust deed."]]},
2:{t:"Trusts: the main kinds",cards:[
["Bare or discretionary","In a bare trust the beneficiary owns the money outright and can take it when they become an adult (18 in many countries). In a discretionary trust the trustees decide who gets what, and when, from a list of possible beneficiaries."],
["Revocable or irrevocable","A revocable trust can be changed or cancelled by the settlor, so they keep control. An irrevocable trust usually cannot be undone. Giving up control is the price of some benefits, such as protection from creditors and tax planning."],
["Living or will trusts","A living trust is set up during your lifetime. A will trust (also called a testamentary trust) is written into a will and only starts after death, for example to hold money for children until they are 25."]],
qs:[
["Which kind of trust lets the trustees choose who benefits, and when?",["A discretionary trust","A bare trust","A savings account","A shopping list"],"In a discretionary trust the trustees use their judgement, within the rules, to decide who gets what."],
["Mia's bare trust holds $5,000. What usually happens when she becomes an adult?",["She can take the money","The trustees keep it forever","It goes to the government","It turns into a will"],"In a bare trust the beneficiary owns the assets and can take them once they are an adult."],
["Why might someone choose a revocable trust?",["They want to be able to change it later","They never want to change it","It cannot hold money","It needs no trustee"],"Revocable means it can be changed or cancelled, so the settlor keeps control."],
["A trust written into a will that starts after death is called a...",["Will (testamentary) trust","Bare trust","Living trust","Business plan"],"Testamentary trusts are created by a will and begin after death."],
["What does a settlor usually give up with an irrevocable trust?",["Control over the assets","Their name","Their right to make a will","Nothing at all"],"With an irrevocable trust the settlor normally cannot take the assets back or change the terms."]]},
3:{t:"Trusts vs wills & tax",cards:[
["Probate and privacy","After a death, a will usually goes through probate: a court process that confirms the will. It can take months, costs fees, and in many countries makes the will public. Assets already held in a living trust usually pass to beneficiaries without probate, privately and faster."],
["Pros and cons","Pros: control over when and how money is used, protection for young or vulnerable beneficiaries, privacy, and sometimes tax savings. Cons: setup and legal fees, yearly paperwork and tax returns, trustee costs, and less control if it is irrevocable. You still need a will for anything outside the trust."],
["How tax can work","Rules differ by country. In the UK, inheritance tax is 40% on an estate above the tax-free allowance, and money put into many trusts can face a 20% entry charge plus up to 6% every 10 years. In the US, a revocable trust saves no estate tax, but an irrevocable one can move assets out of your estate. India has no inheritance tax."]],
qs:[
["Which usually passes to beneficiaries without probate?",["Assets held in a living trust","Assets left only by a will","A house with no paperwork","Money owed to a shop"],"Assets already owned by a living trust do not need probate, because the trust, not the person, owns them."],
["Which is a real downside of a trust?",["Setup fees and ongoing paperwork","Trusts are always illegal","They make all tax disappear","They can only hold toys"],"Trusts cost money to set up and run, and usually need yearly records and tax returns."],
["In the US, does putting assets in a revocable trust cut estate tax?",["No, the assets still count as yours","Yes, it always cuts it to zero","Only for houses","Only on weekends"],"Because the settlor can take the assets back, they still count as part of their estate for tax."],
["Why does someone with a trust still need a will?",["To cover anything not held in the trust","A trust cannot exist without a will","Banks will not open accounts without one","Wills replace trusts after 10 years"],"A will acts as a safety net for anything the trust does not own."],
["A UK estate is £100,000 above the tax-free allowance. Inheritance tax at 40% is...",["£40,000","£4,000","£400,000","£60,000"],"40% of £100,000 = £40,000. Tax is only charged on the part above the allowance."]]},
4:{t:"Trusts: advanced planning",cards:[
["Ownership vs control","Founders and wealthy families use trusts to separate ownership from control: trustees hold shares in a family company while beneficiaries receive income. Asset-protection trusts can shield assets from future creditors, but courts can undo transfers made to dodge debts that are already owed."],
["Tax mechanics","Trust income may be taxed inside the trust, often at high trust rates, or passed to beneficiaries and taxed at their own rates. A key idea is freezing an estate: put assets in an irrevocable trust while their value is low, so future growth builds up outside the estate. Charitable trusts can give tax relief. Anti-avoidance rules mean a trust needs a genuine purpose."],
["Choosing and running one","Advisers ask: what is the goal (control, protection, tax or privacy)? Who are suitable trustees, and is a professional trustee or a protector needed? Which country's law applies? What must be reported? Many countries now keep registers of trusts. Good trusts are reviewed every few years as laws and families change."]],
qs:[
["A founder moves company shares into an irrevocable trust while they are worth little. The main estate-planning benefit?",["Future growth builds up outside the founder's estate","The company never pays tax","The shares can never be sold","The founder keeps full ownership"],"This is an estate freeze: the growth belongs to the trust, not the founder's taxable estate."],
["Why might a court undo a transfer into a trust?",["It was made to dodge debts already owed","It was written in pen","The trustee is a relative","It holds company shares"],"Transfers designed to defeat existing creditors can be reversed. Asset protection must be planned before problems arise."],
["'Separating ownership from control' means...",["Trustees hold and manage the assets while beneficiaries benefit","Beneficiaries run everything themselves","Nobody owns the assets","The government controls the assets"],"Legal ownership sits with the trustees, while the benefit goes to the beneficiaries."],
["Which is a legitimate use of a charitable trust?",["Giving to good causes, with tax relief","Hiding income from the tax office","Avoiding all paperwork","Paying the trustees more"],"Charitable trusts exist to support good causes, and many countries reward that with tax relief."],
["Trust income that is passed out to a beneficiary is often taxed...",["At the beneficiary's own tax rate","Twice, at 100%","Never, anywhere","Only if it is paid in cash"],"In many systems income paid out is taxed on the beneficiary, often at a lower rate than the trust rate."]]}
}}];
Object.assign(window.FF_PLAY=window.FF_PLAY||{},{
'm6':['match','Match each trust role to its job',[['Settlor','Puts money into the trust'],['Trustee','Looks after it and follows the rules'],['Beneficiary','Gets the benefit'],['Trust deed','The written rulebook']]],
'm2-6':['match','Match each kind of trust',[['Bare trust','The beneficiary owns it outright'],['Discretionary trust','Trustees decide who gets what'],['Revocable trust','The settlor can change or cancel it'],['Will trust','Starts after death, set up in a will']]],
'm3-6':['sort','Will or trust? Sort each fact',['Will','Trust'],[['Only works after death',0],['Can start working straight away',1],['Usually goes through probate',0],['Can keep things private',1],['Quick and cheap to write',0],['Can hold shares for a business',1]]],
'm4-6':['order','Set up a trust the professional way',['Define the goal: control, protection, tax or privacy','Take advice on the type and which country\'s law applies','Choose trustees and write the trust deed','Transfer the assets into the trust','Register, report and review it every few years']]
});

/* ---------- Hustle Street: Company types (b6, b2-6, ...) and Organisation skills (b7, b2-7, ...) ---------- */
window.FF_DEEP.b=[
{id:"companies",ico:"🏛️",name:"Company types",what:"Sole trader to public company, and the pros and cons of each",lessons:{
1:{t:"Kinds of business: the basics",cards:[
["Sole trader","A sole trader (or sole proprietor) is one person running a business on their own. It is the simplest kind: easy to start, and the owner keeps all the profit. But the owner is personally responsible for every debt the business owes."],
["Partnership","A partnership is two or more people who own a business together and share the profit. More people bring more money and skills, but partners can disagree, and each can be responsible for the others' business debts."],
["Company","A company is its own 'legal person', separate from its owners. Owners (shareholders) have limited liability: if it fails, they lose what they put in, but not their house or savings. In return there are more rules and paperwork."]],
qs:[
["Who owns a sole trader business?",["One person","Two partners","Thousands of shareholders","The government"],"Sole means one: a single owner runs and owns it."],
["A sole trader's shop owes $20,000 and closes. Who has to pay?",["The owner personally","Nobody","The customers","The bank pays it off"],"A sole trader has unlimited liability: business debts are the owner's debts."],
["What does 'limited liability' mean?",["Owners can only lose what they put in","The business can only earn a little","There is a limit on customers","Owners pay no tax"],"With limited liability, the owners' personal money is protected if the company fails."],
["What is one big plus of a partnership over a sole trader?",["More people bring money and skills","No one ever disagrees","There are no debts","It never pays tax"],"Sharing ownership means sharing the money, ideas and work."],
["Which is the simplest kind of business to start?",["Sole trader","Public company","Big partnership","Bank"],"A sole trader can often start trading with very little paperwork."]]},
2:{t:"Partnerships and LLPs",cards:[
["Unlimited liability","Sole traders and ordinary partners have unlimited liability. In many countries partners are 'jointly liable': if one partner runs up a debt for the business, the others can be made to pay it too. A written partnership agreement sets out shares, roles and what happens if someone leaves."],
["The LLP","A limited liability partnership (LLP) keeps the flexibility of a partnership but gives each partner limited liability. LLPs are popular with law firms, accountants and consultancies. They must be registered and usually file accounts each year, which are often public."],
["Pros and cons so far","Sole trader: simple and private, but all the risk is yours. Partnership: shared skills and costs, but shared liability and possible arguments. LLP: limited liability and flexible profit sharing, but more paperwork, public filings and registration costs."]],
qs:[
["What does an LLP add to an ordinary partnership?",["Limited liability for the partners","A guarantee of profit","Free advertising","No need for any paperwork"],"An LLP protects each partner's personal money, like a company does."],
["Why write a partnership agreement?",["To set out profit shares, roles and exits","Because it removes all tax","To avoid having partners","To make the business public"],"The agreement prevents arguments by deciding the rules in advance."],
["Which kind of business is especially popular with law and accounting firms?",["LLP","Sole trader","Public limited company","Charity shop"],"Professional firms like LLPs because partners share profits flexibly with limited liability."],
["One partner borrows for the business and cannot repay. In an ordinary partnership, who may have to pay?",["The other partners too","Only the bank","No one","The customers"],"Ordinary partners are usually jointly liable for business debts."],
["What is a downside of an LLP compared with a sole trader?",["More paperwork and public accounts","Unlimited liability","It cannot have more than one owner","It cannot make profit"],"Limited liability comes with duties to register and file information."]]},
3:{t:"Private vs public companies",cards:[
["Private limited company","A private limited company (Ltd, or Pvt Ltd in India) is owned by shareholders and run by directors. Owners have limited liability. Its shares cannot be offered to the public, and selling them often needs the other owners' approval. It pays corporation tax on profits and must file accounts every year."],
["Public limited company","A public limited company (plc, or Public Ltd) can offer shares to anyone and may list on a stock exchange to raise large amounts of money. In the UK it needs at least £50,000 of share capital. It must publish much more information and follow stricter rules on directors, audits and meetings."],
["Comparing them","Private company: control stays with a few owners, more privacy, cheaper to run, but harder to raise big money. Public company: access to huge investment and easy-to-sell shares, but costly rules, public scrutiny, and the risk of losing control to new shareholders or a takeover."]],
qs:[
["Which kind of company can offer its shares to the general public?",["Public limited company","Private limited company","Sole trader","Ordinary partnership"],"Only public companies can sell shares to anyone, for example on a stock exchange."],
["Who runs a limited company day to day?",["The directors","The customers","The tax office","The suppliers"],"Shareholders own it; directors manage it."],
["What is a main reason to become a public company?",["To raise large amounts of money from investors","To avoid all rules","To keep everything private","To stop paying tax"],"Listing opens the company to many investors, at the cost of more rules."],
["A risk for founders when their company becomes public is...",["Losing control to new shareholders or a takeover","Unlimited liability","Not being allowed profits","Having to close in a year"],"When anyone can buy shares, control can shift."],
["What tax does a limited company pay on its profits?",["Corporation tax","Sales tax only","No tax at all","Inheritance tax"],"Companies pay corporation tax; owners may pay more tax when profits are paid out as dividends."]]},
4:{t:"Choosing and changing structure",cards:[
["Tax and money","Sole traders and partners are usually taxed on profits as personal income ('pass-through'). A company pays corporation tax, then owners pay tax again on dividends, though they can choose when to take money out. Investors such as venture capital funds usually need a company with shares to invest in."],
["Growing up","Many businesses move through stages: sole trader to test an idea, then a private company once profits or risks grow, then perhaps a public company through an IPO. Groups often use a holding company that owns subsidiaries, to separate risks and organise ownership. In the US the common forms are the LLC and the C corporation."],
["Governance","Bigger structures need stronger governance: a board of directors, shareholder votes on big decisions, audits, and directors' legal duties to act in the company's interest. Choosing a structure means weighing liability, tax, control, cost, privacy and how you plan to raise money."]],
qs:[
["Why do venture capital investors usually want a company rather than a sole trader?",["They need shares to own","Sole traders cannot make profit","Companies pay no tax","Sole traders cannot have customers"],"Investors buy a slice of ownership, which needs a company with shares."],
["What does 'pass-through' taxation mean?",["Profits are taxed as the owners' personal income","Profits are never taxed","Customers pay the tax","Tax passes to the next year"],"For sole traders and partnerships, profit flows straight to the owners' own tax bills."],
["Why might a group set up a holding company with subsidiaries?",["To separate risks and organise ownership","To avoid having any directors","To get unlimited liability","To make every company public"],"If one subsidiary fails, the others can be protected, and ownership is easier to manage."],
["What is a typical path for a fast-growing business?",["Sole trader → private company → public company","Public company → sole trader → partnership","Partnership → charity → sole trader","It must stay the same forever"],"Businesses often change structure as they grow and need more protection and money."],
["Which is part of good company governance?",["A board, audits and directors' duties","Hiding the accounts","One person making every decision in secret","Ignoring shareholders"],"Governance keeps a company accountable to its owners and the law."]]}
}},
{id:"organise",ico:"🗂️",name:"Organisation skills",what:"Planning your time, running projects and organising a company",lessons:{
1:{t:"Getting organised",cards:[
["Write it down","Your brain is for having ideas, not storing them. Put tasks on a to-do list, and dates in a calendar. Then nothing gets forgotten and your head feels calmer."],
["Small steps","Big jobs feel scary. Break them into small steps you can finish in one go. 'Do my project' becomes: pick a topic, find 3 facts, draw the poster, check spelling."],
["First things first","Not every task matters equally. Each day, pick your top 3 tasks and do the most important one first, before the easy fun ones."]],
qs:[
["Why write tasks on a list?",["So you don't forget them and feel calmer","So you can lose the list","Lists make tasks bigger","Teachers like paper"],"Writing tasks down frees your brain to focus."],
["What is the best way to handle a big school project?",["Break it into small steps","Do it all the night before","Wait until you feel ready","Ask someone else to do it"],"Small steps are easier to start and finish."],
["You have homework, a game to play and a tidy room to do. What first?",["The most important task","Whatever is most fun","Nothing","Everything at the same time"],"Do the important thing first, then enjoy the rest."],
["Where should you put a date like 'football match on Saturday'?",["In a calendar","In your head only","On a sweet wrapper","Nowhere"],"A calendar keeps dates where you can see them."],
["How many top tasks is a good daily focus?",["About 3","50","0","Every task you can think of"],"A short list of top tasks is easier to actually finish."]]},
2:{t:"Planning and time",cards:[
["Urgent vs important","Sort tasks into four boxes: urgent and important (do now), important but not urgent (plan a time), urgent but not important (keep short or hand over), neither (drop). Most growth comes from the important-but-not-urgent box."],
["SMART goals","A good goal is SMART: Specific, Measurable, Achievable, Relevant and Time-bound. 'Get better at maths' becomes 'Score 80% on the algebra test on 15 March by practising 20 minutes a day'."],
["Time blocking","Give each important task a block of time in your calendar, like a meeting with yourself. Work without your phone, then take a short break. Always add a buffer: things take longer than you expect."]],
qs:[
["Revising for an exam in three weeks is best described as...",["Important but not urgent","Urgent and not important","Neither","Not a task"],"It matters a lot but has time, so plan when you will do it."],
["Which goal is SMART?",["Read 2 chapters a week until 30 June","Read more","Be a better reader one day","Try harder"],"It is specific, measurable and has a deadline."],
["What is time blocking?",["Booking calendar time for a task","Blocking people from your calendar","Stopping all clocks","Doing tasks at random"],"You decide in advance when each task gets done."],
["Why add a buffer to your plans?",["Things usually take longer than expected","Buffers make plans look longer","To have less time","Teachers require it"],"A buffer stops one delay from wrecking the whole plan."],
["A task is neither urgent nor important. What should you usually do?",["Drop it","Do it first","Do it twice","Spend all day on it"],"Dropping low-value tasks frees time for what matters."]]},
3:{t:"Running projects and teams",cards:[
["Project plans","A project has a goal, a deadline and a budget. Break it into tasks, put them in order, and set milestones: checkpoints that show progress. The critical path is the chain of tasks that sets the finish date: delay one of those and the whole project is late."],
["Delegating","Leaders get more done by delegating: giving a task to the right person, with a clear outcome, deadline and the authority to do it. A RACI chart shows who is Responsible, Accountable, Consulted and Informed for each task, so nothing falls between the cracks."],
["Meetings that work","Every meeting needs a purpose and an agenda, the right people only, and a finish time. End by writing down the actions: who will do what, by when. A meeting without actions was just a chat."]],
qs:[
["What is the critical path?",["The chain of tasks that sets the finish date","The quickest route to school","The most expensive task","A list of team members"],"If any task on the critical path slips, the whole project slips."],
["What should good delegation include?",["A clear outcome, deadline and authority","Only the word 'help'","No deadline at all","Doing the task yourself afterwards"],"People do their best work when they know exactly what success looks like."],
["In a RACI chart, what does 'A' stand for?",["Accountable","Available","Advertising","Absent"],"The Accountable person owns the result; usually there is just one."],
["What should happen at the end of a meeting?",["Agree actions: who does what by when","Everyone leaves without notes","Schedule another meeting to discuss the meeting","Vote on lunch"],"Written actions turn talk into progress."],
["What is a milestone?",["A checkpoint that shows progress","The final bill","A team member","A kind of meeting"],"Milestones break a long project into visible stages."]]},
4:{t:"Organising a company",cards:[
["Structures","Companies organise people in different ways. Functional: teams by skill (sales, finance). Divisional: by product or region. Matrix: people report to both a function and a project. Flat: few layers, fast decisions. Each trades speed, control and clarity differently."],
["Goals and measures","Strategy becomes action through goals and measures. OKRs set an Objective and 3 to 5 measurable Key Results. KPIs track the health of the business, such as cash, sales growth or customer satisfaction. What gets measured gets managed, so choose measures carefully."],
["Processes and decisions","As companies grow, they write down repeatable work as processes, such as standard operating procedures, so quality does not depend on one person. Clear decision rights say who decides what. Span of control is how many people one manager leads: too many and people are neglected, too few and there are too many layers."]],
qs:[
["In a matrix structure, people usually...",["Report to both a function and a project","Report to no one","Work alone","Only work in sales"],"Matrix structures mix functional and project lines, which is flexible but can confuse."],
["What is an OKR?",["An Objective with measurable Key Results","A type of company","A tax form","A meeting room"],"OKRs link a big aim to specific, measurable results."],
["Why do growing companies write standard operating procedures?",["So quality doesn't depend on one person","To make work slower","To replace all staff","Because it is fun"],"Written processes let many people do the work consistently."],
["What is 'span of control'?",["How many people one manager leads","How far the office stretches","How much a company spends","The CEO's salary"],"Getting the span right balances support for staff with fast decisions."],
["A start-up of 12 people wants fast decisions. Which structure suits it best?",["Flat","A tall structure with many layers","A large matrix","One division per person"],"Few layers mean quicker communication and decisions."]]}
}}];
Object.assign(window.FF_PLAY,{
'b6':['sort','Who pays the debts if it fails?',['The owner personally','Only what owners put in'],[['Sole trader',0],['Ordinary partnership',0],['Private limited company',1],['Public limited company',1],['LLP',1]]],
'b2-6':['match','Match each business type to its feature',[['Sole trader','One owner, unlimited liability'],['Partnership','Shared owners, shared debts'],['LLP','Partnership with limited liability'],['Partnership agreement','The rules partners agree in advance']]],
'b3-6':['sort','Private or public company?',['Private (Ltd)','Public (plc)'],[['Shares can be sold on a stock exchange',1],['A few owners keep control',0],['Must publish lots of information',1],['Selling shares needs other owners\' approval',0],['Can raise huge sums from investors',1],['Cheaper and more private to run',0]]],
'b4-6':['order','A typical growth path for a business',['Start as a sole trader to test the idea','Form a private limited company as risk grows','Raise investment by selling shares','Set up a board and audits','List on a stock exchange (IPO)']],
'b7':['order','Plan a school project, step by step',['Write down the task and the due date','Break it into small steps','Pick the most important step','Do it first','Tick it off and start the next']],
'b2-7':['sort','Plan it or drop it?',['Plan a time','Drop it'],[['Revise for next month\'s exam',0],['Watch a 10th video in a row',1],['Practise piano for the concert',0],['Scroll through old messages',1],['Start the science project early',0]]],
'b3-7':['match','Match the project words',[['Milestone','A checkpoint showing progress'],['Critical path','Tasks that set the finish date'],['Delegate','Hand a task to the right person'],['Action','Who does what by when']]],
'b4-7':['match','Match each idea to its meaning',[['Functional structure','Teams grouped by skill'],['OKR','Objective with key results'],['KPI','Measure of business health'],['Span of control','People per manager']]]
});
