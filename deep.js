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
["Companies: private and public","A company is its own 'legal person', separate from its owners (the shareholders). Owners have limited liability: if it fails, they lose only what they put in, not their house or savings. A private limited company (Ltd) is owned by a few people and its shares are not sold to the public: owners keep control and privacy, but it is harder to raise big money. A public company (plc) can sell shares to anyone on a stock exchange: it can raise huge sums, but has strict rules, must publish its results and can be taken over."]],
qs:[
["Who owns a sole trader business?",["One person","Two partners","Thousands of shareholders","The government"],"Sole means one: a single owner runs and owns it."],
["A sole trader's shop owes $20,000 and closes. Who has to pay?",["The owner personally","Nobody","The customers","The bank pays it off"],"A sole trader has unlimited liability: business debts are the owner's debts."],
["What does 'limited liability' mean?",["Owners can only lose what they put in","The business can only earn a little","There is a limit on customers","Owners pay no tax"],"With limited liability, the owners' personal money is protected if the company fails."],
["What is one big plus of a partnership over a sole trader?",["More people bring money and skills","No one ever disagrees","There are no debts","It never pays tax"],"Sharing ownership means sharing the money, ideas and work."],
["Which kind of company can sell its shares to anyone, for example on a stock exchange?",["A public company (plc)","A private company (Ltd)","A sole trader","A partnership"],"Only public companies can offer shares to the general public. A private company (Ltd) keeps its shares among a few owners."]]},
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

/* ---------- The Grid (AI): a6 Safety, a7 Prompting, a8 How AI works inside, a9 AI, money & careers ---------- */
window.FF_DEEP.a=[
{id:"aisafe",ico:"🛡️",name:"AI safety & responsibility",what:"Using AI safely, fairly and within the rules",lessons:{
1:{t:"Staying safe with AI",cards:[
["AI can be wrong","AI sounds confident even when it is wrong. For anything important, like homework facts, health or money, check with a trusted source or a grown-up."],
["Keep personal info private","Never type your full name, address, school, passwords or photos of yourself into a chatbot. What you type may be stored by the company and used to train its AI."],
["Ask a grown-up","If an AI says something upsetting, asks you to keep secrets, or tells you to do something risky, stop and tell a trusted adult. Many AI apps also have age rules, often 13 or 18."]],
qs:[
["An AI tells you a 'fact' for your homework. Best next step?",["Check it in a trusted source","Copy it straight in","Assume AI is always right","Ask the AI if it is sure, and stop there"],"AI can be confidently wrong, so check important facts somewhere trusted."],
["Which is safe to type into a chatbot?",["A question about volcanoes","Your home address","Your password","Your school and full name"],"General questions are fine. Keep personal details private."],
["A chatbot asks you to keep a secret from your parents. What do you do?",["Stop and tell a trusted adult","Keep the secret","Give it more details","Carry on but use a fake name"],"Any app asking for secrets is a warning sign. Tell an adult."],
["Why can it be risky to type personal things into AI?",["It may be stored and used by the company","It vanishes instantly","Only you can ever see it","Typing deletes it"],"Chats can be saved and sometimes used to train future AI."],
["Many AI apps have...",["Minimum age rules","No rules at all","Free money for kids","A rule that children must use them"],"Check the age rules before using an AI app."]]},
2:{t:"Bias, made-up facts and deepfakes",cards:[
["Bias in, bias out","AI learns from data made by people. If the data mostly shows one group, the AI can treat others unfairly. For example, an image tool asked for 'a doctor' might only draw men."],
["Hallucinations","AI can invent facts, quotes, books and links that do not exist. This is called a hallucination. Ask for sources, then check those sources are real and really say that."],
["Deepfakes","AI can make fake photos, voices and videos of real people. Check where it came from, look for odd details, and think before sharing. Making fakes of real people can hurt them and may be illegal."]],
qs:[
["An image AI shows only men when asked for 'a doctor'. This is an example of...",["Bias from training data","A hallucination","Perfect fairness","A deepfake"],"The AI copied an unfair pattern from the data it learned from."],
["What is an AI 'hallucination'?",["Confidently made-up information","A scary dream","A computer virus","A cracked screen"],"The AI fills gaps with things that sound right but are not true."],
["An AI gives you a quote with a book as its source. You should...",["Check the book exists and really says that","Trust it because it has a source","Share it right away","Never read books again"],"AI sometimes invents sources, so check them."],
["A video shows a celebrity saying something shocking. Your first thought?",["Could this be a deepfake? Check the source","It must be real because it is a video","Share it quickly","Post an angry comment"],"Video can be faked now. Check before you believe or share."],
["Why can making a deepfake of a classmate be harmful?",["It can hurt them and may be illegal","It is always harmless fun","Using AI makes it okay","Nobody can ever tell"],"Fakes of real people can cause real harm."]]},
3:{t:"Privacy, copyright and judgement",cards:[
["Your data, your rights","In many places, such as the UK and the EU, laws like GDPR give people rights over their personal data: to see it, correct it and sometimes delete it. Many AI apps have a setting to stop your chats being used for training."],
["Who owns AI work?","AI is trained on books, art, music and code made by people, and courts are still deciding the copyright questions. Passing off AI work as your own can break rules: most schools treat undeclared AI work as cheating."],
["When AI should not decide","Decisions about people, such as jobs, loans, medical care or punishments, need a human who can explain the decision and be held responsible. Keep a human in the loop wherever mistakes are costly."]],
qs:[
["GDPR gives people the right to...",["See and correct their personal data","Use any app for free","Never pay tax","Read other people's messages"],"Data protection laws give you control over information about you."],
["Handing in an AI-written essay as all your own work is usually...",["Treated as cheating","Fine if the essay is good","Required by schools","Allowed because AI is legal"],"Be honest about when and how you used AI."],
["Why keep a human in the loop for loan decisions?",["Someone must explain and take responsibility","Humans are always faster","AI cannot do maths","It is cheaper"],"People affected deserve an explanation and someone accountable."],
["Why are AI and copyright debated?",["AI is trained on work made by people","AI never uses data","Copyright does not exist","Only AI can own art"],"Creators ask whether their work can be used to train AI without permission."],
["A good privacy habit with chatbots is to...",["Check settings that stop chats being used for training","Share your passwords","Upload all your photos","Use the same password everywhere"],"Settings can limit how your data is used."]]},
4:{t:"AI rules and company policies",cards:[
["Risk-based rules","The EU AI Act sorts AI by risk. Some uses are banned, like social scoring of citizens. High-risk uses, like hiring, exams and credit, need testing, records and human oversight. Chatbots must say they are AI. Low-risk tools face few rules. Other countries are writing their own laws."],
["Risk assessments","Before launching AI, responsible companies ask: what could go wrong, who could be harmed, how likely is it and how bad? They test for bias, security holes and misuse, then add safeguards and keep monitoring after launch."],
["Company AI policies","Organisations write AI policies: which tools are approved, what data must never go in, when AI use must be disclosed, and who checks the output. Good policies make AI useful while protecting customers, staff and secrets."]],
qs:[
["Under the EU AI Act, AI used to screen job applicants is...",["High-risk, needing testing and human oversight","Banned completely","Free of any rules","Allowed only at weekends"],"Hiring decisions affect lives, so they get strict rules."],
["What must a chatbot do under AI transparency rules?",["Tell people they are talking to AI","Pretend to be human","Charge a fee","Hide which company runs it"],"People have a right to know when they are talking to a machine."],
["A risk assessment asks...",["What could go wrong, who is harmed, how likely and how bad","How to sell more","Which logo to use","Nothing, it is just paperwork"],"It is a structured look at harms before they happen."],
["Why might a company ban staff from pasting customer data into public AI tools?",["It could leak private information","It makes the AI slower","Customers prefer it","The AI requires it"],"Data typed into outside tools can leave the company's control."],
["Which is an example of an AI use banned in the EU?",["Social scoring of citizens","Spam filters","Spell checkers","Film recommendations"],"Uses with unacceptable risk to people's rights are banned."]]}
}},
{id:"prompt",ico:"✍️",name:"Prompting & working with AI",what:"Getting great results from AI and using it at work",lessons:{
1:{t:"Asking AI well",cards:[
["Be clear","Say exactly what you want: the topic, the length and who it is for. 'Explain volcanoes to a 10-year-old in 5 sentences' works far better than just 'volcanoes'."],
["Give an example","Show the AI what good looks like: 'Write a riddle like this one...' Examples help it match the style and format you want."],
["Check and improve","Read the answer carefully. If it is wrong or not quite right, say what to change: 'shorter', 'simpler words', 'add an example'. Asking again is completely normal."]],
qs:[
["Which prompt will get the best answer?",["Explain rainbows to an 8-year-old in 4 sentences","rainbows","tell me stuff","colours in the sky?"],"Clear prompts say the topic, the audience and the length."],
["Why give the AI an example?",["It shows what good looks like","It makes the AI slower","Examples confuse AI","It is required"],"An example helps the AI copy your style and format."],
["The answer uses words that are too hard. What should you do?",["Ask it to use simpler words","Give up","Copy it anyway","Turn off the device"],"Tell the AI what to change and it will try again."],
["The first answer isn't quite right. This is...",["Normal: ask for changes","A sign AI is broken","A reason to stop","Your fault"],"Improving the answer step by step is how people use AI well."],
["A clear prompt includes...",["The topic, the length and who it is for","Only one word","Lots of emojis","Your password"],"The more precise you are, the better the result."]]},
2:{t:"Better prompts",cards:[
["Give it a role","Tell the AI who to be: 'You are a patient maths tutor' or 'You are a strict editor'. The role changes the tone, the detail and what it focuses on."],
["Step by step","For tricky problems, ask the AI to work step by step and show its working. You can spot mistakes, and you learn the method, not just the answer."],
["Sources and limits","Ask 'Where does this come from?' and 'What are you unsure about?', then check the sources yourself. Set limits too: 'Use only the text I pasted' or 'Answer in a table'."]],
qs:[
["'You are a patient maths tutor' is an example of...",["Giving the AI a role","A password","A hallucination","A limit on length"],"Roles shape how the AI answers."],
["Why ask the AI to work step by step?",["You can spot mistakes and learn the method","It makes answers shorter","It stops the AI thinking","It hides the working"],"Seeing the steps lets you check them."],
["'Use only the text I pasted' is a...",["Limit that reduces made-up facts","Role","Joke","Kind of virus"],"Limiting the AI to trusted text cuts errors."],
["Why ask 'What are you unsure about?'",["To find weak spots worth checking","To make it apologise","To end the chat","To get a longer answer"],"It points you to the parts to double-check."],
["After the AI gives sources you should...",["Check them yourself","Trust them all","Delete them","Never use AI again"],"AI can invent sources, so verify them."]]},
3:{t:"Prompt chains and quality checks",cards:[
["Break big jobs down","Big tasks work better as a chain: ask for an outline, then write each section, then review. Each step's output feeds the next, and you can fix problems early."],
["Judge the output","Check accuracy, completeness, tone, and whether it actually answers the question. Write a checklist, ask the AI to check its own work against it, then check it yourself."],
["Spot made-up facts","Be suspicious of exact numbers, quotes, names and links. Verify anything that matters. Pasting in trusted text and asking the AI to answer only from it reduces errors."]],
qs:[
["Why use a prompt chain for a long report?",["Each step builds on the last and errors are caught early","It uses fewer words","It avoids checking","AI cannot write reports"],"Splitting a big job keeps quality high."],
["Which parts of an AI answer deserve the most suspicion?",["Exact numbers, quotes and links","Common words","Full stops","The greeting"],"Specific details are where hallucinations hide."],
["A good way to judge AI output is to...",["Use a checklist of what a good answer needs","Count the emojis","Trust the first answer","Only check the length"],"A checklist makes quality checks consistent."],
["How can you reduce made-up facts?",["Paste trusted text and ask it to answer only from that","Ask it to be creative","Use more emojis","Ask the same thing faster"],"Grounding the AI in real text keeps it honest."],
["After the AI checks its own work, you should...",["Still check it yourself","Skip checking","Delete it","Publish it immediately"],"Self-checks help, but a human check is still needed."]]},
4:{t:"AI agents and real work",cards:[
["Agents and tools","An AI agent can take actions: search the web, run code, fill in forms, send emails. More power means more risk, so set limits, require approval for important actions, and keep a log of what it does."],
["What to automate","Good candidates are repetitive, rule-based, high-volume tasks with outputs that are easy to check: sorting emails, drafting routine reports, tagging data. Keep humans on judgement, relationships and high-stakes calls."],
["Does it really help?","Measure before and after: time saved, error rate, cost and customer satisfaction. Count the time spent checking and fixing AI output. Pilot on a small task before rolling it out widely."]],
qs:[
["Why should an AI agent need approval before sending money?",["Important actions need a human check","Agents cannot count","It is faster","Approval is just a habit"],"Limits and approvals stop costly mistakes."],
["Which task is the best fit for automation?",["Sorting support emails by topic","Firing an employee","Negotiating a merger","Comforting an upset customer"],"Repetitive, easy-to-check work suits automation."],
["When measuring AI's benefit, what is often forgotten?",["Time spent checking and fixing its output","The colour of the app","The day of the week","Nothing is ever forgotten"],"Real savings include the cost of review."],
["Before rolling AI out across a company, it is wise to...",["Run a small pilot","Skip testing","Replace everyone at once","Ban all feedback"],"A pilot shows what works before big bets."],
["Why keep a log of what an AI agent does?",["To check and fix its actions later","To slow it down","Because logs are pretty","To hide mistakes"],"Logs make the agent accountable."]]}
}},
{id:"inside",ico:"⚙️",name:"How AI works inside",what:"From patterns to models, chips and costs",lessons:{
1:{t:"Learning from examples",cards:[
["Rules vs examples","Old computer programs followed rules people wrote. Machine learning is different: the computer is shown lots of examples and finds the patterns itself, like learning what a cat looks like from thousands of cat photos."],
["Training and testing","Training is when the computer learns from examples. Testing checks it on new examples it has never seen. If it only works on the training examples, it has not really learned."],
["Good examples matter","More examples help, but variety matters too. If every cat photo is of a ginger cat in daylight, the AI may fail on a black cat at night."]],
qs:[
["How does machine learning usually learn?",["From lots of examples","From a single rule","By guessing randomly forever","By asking people every time"],"It finds patterns in many examples."],
["What is testing for?",["Checking the AI on new examples","Teaching it more","Making it faster","Choosing its colour"],"New examples show if it really learned."],
["An AI trained only on ginger cats in daylight may...",["Fail on a black cat at night","Recognise every animal","Never make mistakes","Become a dog"],"Narrow examples lead to narrow learning."],
["Which helps an AI learn better?",["Many varied examples","Only one example","Blurry, random photos","No examples at all"],"Variety helps it handle the real world."],
["What does an AI find in its training examples?",["Patterns","Feelings","Secrets","Passwords"],"Machine learning is pattern-finding."]]},
2:{t:"Models and next-word prediction",cards:[
["What is a model?","Training turns data into a model: a big set of numbers that captures the patterns. When you use an AI app, you are sending input to a model and getting its output back."],
["Tokens","Chatbots split text into tokens: whole words or pieces of words. 'Unbelievable' might become 'un', 'believ', 'able'. Prices and limits for AI are often counted in tokens."],
["Predicting the next token","A large language model writes by predicting the most likely next token, again and again. A setting called temperature adds randomness: low gives safe, predictable answers; high gives more creative, riskier ones."]],
qs:[
["What does training produce?",["A model: numbers that capture patterns","A new computer","A website","A password"],"The model is what you use when you run an AI app."],
["What is a token?",["A word or piece of a word","A coin for arcades","A type of chip","A user account"],"Text is split into tokens before the model reads it."],
["How does a chatbot write an answer?",["By predicting the next token, again and again","By copying one website","By asking a human each time","By picking random letters"],"It builds the answer one token at a time."],
["A high temperature setting makes answers...",["More creative and less predictable","Always correct","Shorter","In a different language"],"Temperature controls randomness."],
["AI usage limits and prices are often counted in...",["Tokens","Pages","Minutes of daylight","Photos"],"Longer prompts and answers use more tokens."]]},
3:{t:"Networks, weights and testing",cards:[
["Neurons and weights","A neural network is layers of simple units called neurons. Each adds up its inputs, with weights saying how much each input matters. Training nudges millions or billions of weights until the outputs get better."],
["Overfitting","A model that memorises its training data instead of learning general patterns is overfitting. It looks brilliant on old data and fails on new data, like learning the answers to one test without understanding the subject."],
["Train, validate, test","Data is split three ways: a training set to learn from, a validation set to tune settings, and a test set kept back until the end for an honest score."]],
qs:[
["What does a weight do in a neural network?",["Sets how much an input matters","Measures the computer's mass","Stores passwords","Draws pictures"],"Training adjusts weights to improve results."],
["A model scores 99% on training data and 60% on new data. This is...",["Overfitting","Perfect learning","Underpaying","A virus"],"It memorised instead of learning general patterns."],
["Why keep a test set back until the end?",["To get an honest score on unseen data","To save storage","Because it is boring","To train faster"],"Using it earlier would leak answers into the model."],
["What is the validation set used for?",["Tuning settings during development","Final marketing","Deleting data","Paying staff"],"It guides choices without touching the test set."],
["During training, the network...",["Nudges its weights to reduce errors","Deletes its neurons","Writes its own rules in English","Stops learning"],"Small adjustments, repeated many times, improve the model."]]},
4:{t:"Compute, costs and choices",cards:[
["Training vs running","Training a frontier model can take months on thousands of specialised chips (GPUs) and cost huge sums in hardware and electricity. Running it for users, called inference, costs a little every time someone asks a question, which adds up across millions of users."],
["Bigger is not always better","Bigger models trained on more data generally get better, but each improvement costs more. Small, specialised models can be cheaper, faster and good enough for a narrow job, and some run on a phone."],
["Open vs closed","Some companies release open-weight models anyone can download and adapt. Others keep models closed and offer them as a paid service. Open models give control and privacy; closed ones are often easier to use and more capable at the top end."]],
qs:[
["What is inference?",["Running a trained model to answer requests","Training a model from scratch","Buying chips","Writing the app's logo"],"Every user question has an inference cost."],
["Why might a company choose a small, specialised model?",["Cheaper and faster for a narrow job","It knows everything","It never needs testing","It cannot run on phones"],"Right-sizing saves money and time."],
["What do open-weight models allow?",["Downloading and adapting the model yourself","Unlimited free electricity","No need for computers","Only paid access"],"You can run and customise them on your own hardware."],
["What usually happens as models get bigger?",["Better results, but each gain costs more","They get cheaper to train","They stop working","Results always get worse"],"Scaling helps, with rising costs."],
["Which is a major part of AI training costs?",["Specialised chips and electricity","Printer paper","Office plants","Coffee only"],"Compute is the big expense."]]}
}},
{id:"aicareer",ico:"💼",name:"AI, money & careers",what:"How AI makes money and changes work",lessons:{
1:{t:"Jobs AI helps with",cards:[
["AI as a helper","AI already helps people at work: doctors use it to spot patterns in scans, farmers to check crops from drones, designers to sketch quick ideas, and scientists to search huge amounts of data."],
["People plus AI","AI is a tool, like a calculator. People who learn to use it well can do more and better work. The person still decides what is right."],
["New jobs","New technology changes some jobs and creates new ones. AI has created jobs like AI trainer, data labeller and prompt designer, and many jobs that do not exist yet."]],
qs:[
["How can AI help a doctor?",["By spotting patterns in scans","By replacing all hospitals","By feeling for the patient","By choosing their lunch"],"AI can flag things for the doctor to check."],
["In 'people plus AI', who makes the final decision?",["The person","The AI alone","Nobody","The computer company"],"The person stays responsible."],
["What often happens when new technology arrives?",["Some jobs change and new ones appear","Every job disappears","Nothing changes","Only robots work"],"Technology reshapes work over time."],
["Which job exists because of AI?",["Data labeller","Blacksmith","Town crier","Lamplighter"],"AI needs people to label and check data."],
["AI is best thought of as...",["A powerful tool","A magic wizard","A person","A pet"],"Tools are only as good as the people using them."]]},
2:{t:"How AI products make money",cards:[
["Subscriptions and usage","Many AI tools charge a monthly subscription. Others charge per use, often by tokens, especially when businesses connect through an API (a way for software to talk to software)."],
["Ads and features","Some AI products are free to users and paid for by advertisers. Many companies add AI features to products people already pay for, like email, photo or office apps, to keep customers or charge more."],
["Running costs","Every AI answer costs money to run. A business must make sure what it charges covers those costs, or it loses money on every customer."]],
qs:[
["What is an API?",["A way for software to talk to other software","A type of chip","A tax","An app store"],"Businesses connect AI into their own products through APIs."],
["'Pay per use' means you are charged...",["For each request or amount used","Once, forever","Nothing ever","Only on birthdays"],"Usage-based pricing grows with how much you use."],
["How can an AI app be free to users?",["Advertisers pay for it","Computers run for free","Electricity is free","It never answers"],"Someone always pays, sometimes advertisers."],
["Why do companies add AI to existing products?",["To keep customers or charge more","To make them slower","Because it is free to run","To confuse users"],"AI features add value to products people already use."],
["If an AI service charges less than each answer costs to run, it...",["Loses money on every customer","Gets rich faster","Breaks the internet","Pays no tax"],"Price must cover running costs."]]},
3:{t:"Building an AI business",cards:[
["Start with the problem","Strong AI start-ups solve a real, painful problem for a specific customer, then use AI to do it better or cheaper. 'AI for everything' is not a business; 'AI that checks invoices for small shops' might be."],
["Unit economics","Work out the cost of serving one customer (compute, support, sales) and compare it with what they pay. Healthy businesses earn more from each customer than they spend to win and serve them."],
["Your edge","If a product is just a thin layer on someone else's model, a big company can copy it fast. Lasting edges include special data, deep knowledge of an industry, trusted brands and being built into customers' daily work."]],
qs:[
["What should an AI start-up start with?",["A real customer problem","The coolest model","A big office","A famous logo"],"Solve a painful problem first."],
["'Unit economics' compares...",["What one customer pays with what they cost to serve","Two currencies","Office sizes","Team names"],"Each customer should be profitable over time."],
["Why is a thin layer on someone else's model risky?",["It is easy for others to copy","It is illegal","It never works","It costs nothing"],"Without an edge, competitors catch up quickly."],
["Which is a lasting edge for an AI company?",["Special data others do not have","A long product name","A bright website","Lots of emojis"],"Unique data is hard to copy."],
["Which is the stronger business idea?",["AI that checks invoices for small shops","AI for everything","A chatbot with no customers","An app nobody needs"],"Specific problems for specific customers win."]]},
4:{t:"Careers and investing in AI",cards:[
["Tasks, not whole jobs","AI usually changes tasks inside jobs rather than removing whole jobs at once. Routine tasks like summarising, formatting and first drafts are most exposed; judgement, relationships and responsibility are harder to automate."],
["Skills that last","Valuable skills include asking the right questions, judging quality, deep knowledge of a field, communication, leadership and using AI tools fluently. People who combine expertise with AI often outperform both people and AI alone."],
["Hype vs value","New technologies often go through hype cycles: excitement, over-investment, disappointment, then real value. Investors look for real revenue and profits, consider 'picks and shovels' suppliers like chip and cloud companies, and diversify instead of betting on one hot name."]],
qs:[
["Which task is most exposed to AI?",["Summarising long documents","Building trust with a client","Leading a team through a crisis","Deciding company strategy"],"Routine information tasks are easiest to automate."],
["Which skill is hardest for AI to replace?",["Judgement in messy, real situations","Formatting tables","Spell-checking","Translating simple text"],"Judgement and responsibility stay human."],
["What is a 'picks and shovels' AI investment?",["A supplier, like a chip or cloud company","A gold mine","A garden tool shop","A single start-up app"],"Suppliers can profit whoever wins the race."],
["What often follows the first wave of hype?",["Disappointment, then real value","Instant riches for all","Nothing ever changes","Every company succeeds"],"Hype cycles cool down before real gains arrive."],
["A smart way to invest in a hot trend is to...",["Diversify and look for real profits","Put everything in one name","Borrow heavily","Follow social media tips"],"Spreading risk protects you if one bet fails."]]}
}}];

/* ---------- Mind Games (critical thinking): t6 Misinformation, t7 Fallacies, t8 Decisions, t9 Problem-solving ---------- */
window.FF_DEEP.t=[
{id:"misinfo",ico:"🔍",name:"Spotting misinformation",what:"Checking what you see online before you believe or share it",lessons:{
1:{t:"Who made this, and why?",cards:[
["Ask who and why","Every post has a maker and a reason: to inform, to sell, to entertain or to persuade. Ask: who made this, and what do they want me to think or do?"],
["Ads in disguise","Influencers are often paid to praise products. Look for words like 'ad', 'sponsored' or 'gifted'. A paid opinion is not the same as an honest review."],
["Too good to be true","Free phones, miracle cures, 'secret tricks': if something sounds too good or too shocking, slow down and check before you believe it or share it."]],
qs:[
["What's the first question to ask about a post?",["Who made it, and why?","How many likes does it have?","Is it colourful?","Is it short?"],"Knowing the maker and their goal tells you a lot."],
["A video is marked 'gifted'. That means...",["The creator got the product free","It is a fact","It is a news report","Nobody paid anything"],"Gifts and payments can colour opinions."],
["'Win a free phone, just enter your details!' is probably...",["A scam: too good to be true","A great deal","From your school","Safe to click"],"Offers like this are often after your data."],
["Which post is mostly trying to sell?",["'Only 2 left, buy now!'","A weather forecast","A science encyclopedia entry","A dictionary definition"],"Pressure to buy now is a sales tactic."],
["When a post makes you feel shocked or angry, you should...",["Slow down and check it","Share it immediately","Comment fast","Believe it more"],"Strong feelings are a cue to check."]]},
2:{t:"Checking sources",cards:[
["Read sideways","Fact-checkers do not just read a page closely; they open new tabs to see what other trusted sources say about the site and the claim. This is called lateral reading."],
["Reverse image search","Old photos are often reused for new stories. A reverse image search shows where a picture appeared before, so you can see if it really shows what the post claims."],
["Headlines vs stories","Clickbait headlines exaggerate to get clicks. Read past the headline: the story often says something far less dramatic. Check the date too: old news gets shared as new."]],
qs:[
["What is lateral reading?",["Checking other sources about a site or claim","Reading sideways on your phone","Reading only headlines","Reading very fast"],"Leaving the page to check it is what professionals do."],
["A dramatic photo is shared as today's news. How can you check it?",["Do a reverse image search","Zoom in only","Count the likes","Trust it if it's clear"],"You may find the photo is years old."],
["Why read beyond the headline?",["The story may say something less dramatic","Headlines are always complete","It wastes time","Stories never differ from headlines"],"Headlines are written to grab attention."],
["An old news story is shared as new. What detail gives it away?",["The date","The font","The colours","The number of shares"],"Always check when it was published."],
["Which is the most trustworthy source for a health claim?",["A major health organisation's website","An anonymous meme","A comment section","A sponsored post"],"Look for sources with expertise and accountability."]]},
3:{t:"Misleading numbers and fake experts",cards:[
["Charts that trick","A chart whose axis does not start at zero can make tiny changes look huge. Choosing a convenient time range, called cherry-picking, can make any trend look up or down."],
["Relative vs absolute risk","'Doubles your risk!' sounds scary. But going from 1 in 10,000 to 2 in 10,000 is still tiny. Always ask: out of how many? What was the starting number?"],
["Real and fake experts","An expert in one field is not an expert in everything. Check what the person studied and whether most experts in that field agree. One outlier does not overturn the evidence."]],
qs:[
["A chart's axis starts at 95 instead of 0. The effect?",["Small changes look huge","Nothing at all","It becomes more accurate","It is required by law"],"A cut-off axis exaggerates differences."],
["Risk rises from 3 in 50,000 to 6 in 50,000. This is...",["Double the risk, but still tiny","A huge danger","No change","A 50% fall"],"Ask for the absolute numbers."],
["What is cherry-picking?",["Showing only the data that suits your point","Choosing fresh fruit","Using all the data","Checking every source"],"Leaving out data can flip a conclusion."],
["A famous actor gives medical advice. You should...",["Check what medical experts say","Trust them because they're famous","Share it widely","Stop seeing doctors"],"Fame is not expertise."],
["One scientist disagrees with thousands of others. This means...",["The main evidence still stands unless strong proof appears","Everyone else is wrong","Science is useless","Flip a coin"],"Consensus is built on lots of evidence."]]},
4:{t:"Propaganda, algorithms and the SIFT habit",cards:[
["Propaganda techniques","Propaganda uses repetition, fear, 'us versus them' stories, heroes and villains, and the bandwagon ('everyone agrees'). It aims at feelings, not careful thought, and often mixes truth with lies."],
["How feeds shape you","Recommendation algorithms show you more of what keeps you watching. Outrage and shock keep people watching, so they spread fast. Over time you can end up in a filter bubble that only shows one side."],
["The SIFT habit","A professional checking routine: Stop. Investigate the source. Find better coverage. Trace claims, quotes and images back to the original. It takes a minute and catches most misinformation."]],
qs:[
["Which is a classic propaganda technique?",["Us versus them stories","Citing many independent sources","Showing all the data","Admitting uncertainty"],"Dividing people into sides stirs emotion."],
["Why does outrage spread fast on social media?",["Algorithms reward content that keeps people watching","It is always true","Platforms check everything","People never react to it"],"Engagement drives what gets shown."],
["What is a filter bubble?",["A feed that only shows one side","A type of soap","A privacy setting","A video filter"],"Algorithms can narrow what you see."],
["In SIFT, the 'T' stands for...",["Trace claims to the original","Trust your feelings","Type faster","Tell everyone"],"Find where a claim really came from."],
["What is the first step in SIFT?",["Stop","Share","Scroll","Search for likes"],"Pausing is the most important step."]]}
}},
{id:"fallacy",ico:"🗣️",name:"Logical fallacies & arguments",what:"Building strong arguments and spotting weak ones",lessons:{
1:{t:"Claims and reasons",cards:[
["Claim and reason","An argument has a claim (what you think) and reasons (why). 'We should plant trees because they clean the air' has a claim and a reason. Without a reason, it is just an opinion."],
["Evidence","Strong reasons are backed by evidence: facts, data, examples or experiments. 'Studies of thousands of people show...' beats 'everyone knows...'"],
["Weak reasons","'Because I said so', 'because everyone does it' and 'because my friend thinks so' are weak reasons. They don't show that the claim is true."]],
qs:[
["In 'We should recycle because it saves resources', the reason is...",["It saves resources","We should recycle","Because","Recycling bins"],"The reason explains why the claim is true."],
["Which is the strongest reason?",["Because studies of 10,000 people show it","Because I said so","Because everyone knows","Because my friend thinks so"],"Evidence makes reasons strong."],
["An opinion with no reason is...",["Not yet an argument","Always true","A fact","A strong argument"],"Arguments need reasons."],
["Which counts as evidence?",["Results from an experiment","A loud voice","A popular meme","A guess"],"Evidence can be checked."],
["'Everyone does it' is a...",["Weak reason","Strong piece of evidence","Scientific law","Fact"],"Popularity doesn't prove truth."]]},
2:{t:"Common fallacies",cards:[
["Straw man and ad hominem","A straw man twists someone's argument into a weaker one that is easier to attack. Ad hominem attacks the person instead of their point: 'You're just a kid, what do you know?'"],
["Bandwagon","The bandwagon fallacy says something is right because lots of people do or believe it. Popularity is not proof: many people once believed the Earth was flat."],
["False choice","A false choice pretends there are only two options when there are more: 'Either you're with us or against us.' Ask: what other options are there?"]],
qs:[
["'You're just a kid, so your idea is wrong' is...",["Ad hominem","A strong argument","Bandwagon","A fact"],"It attacks the person, not the idea."],
["Sam says 'We need more parks.' Jo replies 'So you want to ban all buildings?' Jo used a...",["Straw man","Bandwagon","Good reason","False cause"],"Jo twisted Sam's point into something extreme."],
["'Millions of people buy it, so it must be good' is...",["Bandwagon","Evidence","A false choice","Ad hominem"],"Popularity doesn't prove quality."],
["'Either we cancel the trip or everyone will be bored' is...",["A false choice","A strong argument","Ad hominem","A fact"],"There are probably other options."],
["The best reply to an ad hominem attack is to...",["Bring it back to the argument itself","Insult them back","Give up","Agree with them"],"Focus on ideas, not people."]]},
3:{t:"Cause, slopes and survivors",cards:[
["False cause","Two things happening together does not mean one causes the other. Ice-cream sales and sunburn both rise in summer; ice cream does not cause sunburn. The sun causes both. Correlation is not causation."],
["Slippery slope","A slippery slope claims one small step will lead to disaster without showing each link: 'If we allow phones at lunch, soon nobody will ever study.' Ask for evidence of each step."],
["Survivorship bias","Looking only at winners misleads. 'Famous founders dropped out of university, so dropping out leads to success' ignores the many dropouts who did not succeed."]],
qs:[
["Ice-cream sales and sunburns rise together. The best explanation?",["Sunny weather causes both","Ice cream causes sunburn","Sunburn makes people buy ice cream","It is pure luck"],"A hidden third factor drives both."],
["'If we let one student retake a test, soon nobody will study' is...",["A slippery slope","A strong argument","Survivorship bias","Ad hominem"],"It jumps to disaster without evidence."],
["'Every successful app founder I've read about took big risks, so risk-taking guarantees success' shows...",["Survivorship bias","Good evidence","A false choice","Bandwagon"],"We don't hear about the risk-takers who failed."],
["Correlation means...",["Two things move together","One thing causes another","Nothing is related","Something is proven"],"Correlation alone doesn't show cause."],
["A strong argument about cause should...",["Rule out other explanations","Ignore other factors","Use only one example","Rely on feelings"],"Good reasoning checks alternatives."]]},
4:{t:"Debating like a pro",cards:[
["Steelmanning","The opposite of a straw man: state the other side's argument in its strongest form before you answer it. It builds trust and makes your case far more convincing."],
["Burden of proof","Whoever makes a claim must back it up. 'Prove I'm wrong' isn't evidence. Extraordinary claims need extraordinary evidence."],
["Structuring a case","Persuasive cases at consulting case-interview level start with the answer, give three key reasons, back each with evidence, address the strongest counter-argument, and end with a clear next step."]],
qs:[
["What is steelmanning?",["Stating the other side's best argument before answering it","Attacking someone personally","Making a statue","Ignoring the other side"],"It shows you have understood the other view."],
["Who has the burden of proof?",["The person making the claim","The person doubting it","Nobody","The audience"],"Claims need support from the person making them."],
["How should a persuasive case usually begin?",["With the answer","With a long history lesson","With a joke only","With the counter-argument"],"Leading with the answer helps busy listeners."],
["Why address the strongest counter-argument?",["It makes your case more convincing","To confuse people","It's never useful","To change the topic"],"Facing objections builds credibility."],
["'You can't prove aliens didn't build the pyramids, so they did' fails because...",["The burden of proof is on the claim maker","It's a strong argument","It uses lots of evidence","It's a false choice"],"Lack of disproof is not proof."]]}
}},
{id:"decide",ico:"⚖️",name:"Decision-making",what:"Making better choices, from pros and cons to uncertainty",lessons:{
1:{t:"Weighing choices",cards:[
["Pros and cons","For a decision, list the options, then the pros (good points) and cons (bad points) of each. Seeing them written down makes the choice clearer."],
["What matters most","Not all pros and cons are equal. Decide what matters most to you, like fun, cost or time, and give those more weight."],
["Sleep on big ones","Small choices, like a snack, can be quick. Big ones, like joining a team for a year, deserve time. Sleeping on it helps feelings settle."]],
qs:[
["What's a good first step for a decision?",["List the options","Pick the first idea","Flip a coin","Ask the loudest person"],"You can't choose well without seeing the options."],
["What are 'cons'?",["The bad points of an option","Clever tricks","Prizes","Questions"],"Pros are good points, cons are bad points."],
["Why decide what matters most?",["Some pros and cons count more than others","All points are equal","To make it slower","It never helps"],"Weighting helps you choose."],
["Which decision deserves the most time?",["Joining a team for a whole year","Choosing a snack","Picking a pen colour","Choosing a song for 3 minutes"],"Bigger decisions deserve more thought."],
["Why 'sleep on it'?",["Strong feelings settle and you think more clearly","Sleep makes decisions for you","It's always too late tomorrow","Dreams tell the answer"],"Time helps you see clearly."]]},
2:{t:"Trade-offs",cards:[
["Opportunity cost","Every choice gives something up. The opportunity cost of a choice is the best option you didn't take. Spending Saturday on a film means not spending it at the beach."],
["Weighted scoring","Pick criteria, give each a weight, score each option, then multiply and add. It turns a messy choice into numbers you can compare and discuss."],
["One-way and two-way doors","Some decisions are easy to undo (two-way doors): decide fast and learn. Others are hard to undo (one-way doors): slow down and gather more information."]],
qs:[
["What is opportunity cost?",["The best option you gave up","The price tag","A free gift","A shop discount"],"Choosing one thing means not choosing another."],
["Trying a new club for one week is...",["A two-way door, easy to undo","A one-way door","Impossible to undo","A huge risk"],"Easy-to-reverse choices can be made quickly."],
["Selling your family's business is...",["A one-way door: slow down","A two-way door","A tiny choice","Easy to undo"],"Hard-to-reverse decisions need care."],
["In weighted scoring you...",["Weight criteria, score options, multiply and add","Pick at random","Choose the cheapest every time","Count letters"],"It makes trade-offs visible."],
["You choose football over chess club. The opportunity cost is...",["What you'd have gained from chess club","Nothing","The football boots","Your homework"],"It's the value of the option not taken."]]},
3:{t:"Thinking traps",cards:[
["Anchoring","The first number you hear sways your judgement. If a jacket is 'was $200, now $120', $120 feels cheap even if it's worth $60. Make your own estimate first."],
["Sunk cost","Money or time already spent is gone whatever you do next. Sticking with a bad plan because 'we've already spent so much' is the sunk cost trap. Decide on what happens from now."],
["Confirmation bias and overconfidence","We notice evidence that agrees with us and ignore the rest, and we're often surer than we should be. Actively look for reasons you might be wrong."]],
qs:[
["'Was $150, now $90' makes $90 feel cheap. This is...",["Anchoring","Sunk cost","Fair pricing","Opportunity cost"],"The first number acts as an anchor."],
["You've spent 2 hours on a boring film. The smart move is to...",["Decide based on the rest of the film, not the 2 hours","Keep watching because you've invested","Watch it twice","Never watch films"],"The 2 hours are gone either way."],
["Only reading news that agrees with you is...",["Confirmation bias","Smart research","Anchoring","Being fair"],"Seek out other views too."],
["A good defence against overconfidence is to...",["Look for reasons you might be wrong","Ignore feedback","Decide faster","Avoid data"],"Challenging yourself improves accuracy."],
["A company keeps funding a failing project because it already spent $1m. This is...",["The sunk cost trap","Good strategy","Opportunity cost","Diversification"],"Past spending shouldn't decide future spending."]]},
4:{t:"Deciding under uncertainty",cards:[
["Second-order effects","First ask 'and then what?' A shop that halves prices sells more today (first effect), but rivals may cut prices too and everyone earns less (second-order effect). Good decision-makers think a few moves ahead."],
["The pre-mortem","Before starting, imagine it's a year later and the plan has failed. List every reason why. This uncovers risks people were too polite or too optimistic to mention, so you can fix them now."],
["Trees, base rates and journals","Decision trees map choices, chances and outcomes so you can compare expected values. Start from base rates: how often does this usually work? Keep a decision journal to learn whether you were right for the right reasons."]],
qs:[
["What is a second-order effect?",["A consequence of a consequence","The first result only","A mistake in maths","A second opinion"],"Thinking ahead reveals hidden costs and benefits."],
["In a pre-mortem, you imagine...",["The plan has already failed, and ask why","The plan was a huge success","Nothing at all","A different plan"],"It surfaces risks early."],
["Most new restaurants close within a few years. Using this to judge a new restaurant is using...",["A base rate","Anchoring","Sunk cost","A slippery slope"],"Base rates ground your estimate in reality."],
["Why keep a decision journal?",["To learn whether you were right for the right reasons","To show off","To avoid deciding","To remember birthdays"],"Good outcomes can come from luck; journals reveal that."],
["A decision tree helps you...",["Compare choices using chances and outcomes","Plant a forest","Avoid thinking","Pick at random"],"It structures complex choices."]]}
}},
{id:"solve",ico:"💡",name:"Problem-solving & creativity",what:"Cracking problems step by step and finding fresh ideas",lessons:{
1:{t:"Cracking problems",cards:[
["Say the problem clearly","Many problems stay stuck because nobody has said exactly what they are. 'Mornings are chaos' becomes 'We leave 10 minutes late most days'. A clear problem is half solved."],
["Break it into parts","Big problems are easier in pieces. Leaving late might be about waking up, breakfast, or finding things. Tackle one part at a time."],
["Brainstorm, then pick","First come up with lots of ideas without judging, even silly ones. Then pick the best, try it, and see if it works."]],
qs:[
["Which is the clearest problem statement?",["We leave 10 minutes late most days","Mornings are chaos","Everything is bad","Time is weird"],"Clear, specific problems are easier to solve."],
["Why break a problem into parts?",["Smaller pieces are easier to solve","It makes it bigger","To avoid solving it","Parts are more fun to ignore"],"Tackle one piece at a time."],
["During brainstorming you should...",["Get lots of ideas without judging","Criticise every idea","Stop after one idea","Only allow perfect ideas"],"Judging too early kills good ideas."],
["After choosing an idea, what's next?",["Try it and see if it works","Forget about it","Choose another","Complain"],"Testing shows what really works."],
["Which helps most with a messy problem?",["Saying exactly what the problem is","Hoping it goes away","Blaming others","Doing everything at once"],"Clarity comes first."]]},
2:{t:"Root causes and fresh ideas",cards:[
["The 5 whys","Ask 'why?' about five times to dig from the symptom to the root cause. Late for school? Why? We leave late. Why? We can't find our shoes. Why? There's no place for shoes. Fix: a shoe rack by the door."],
["No overlaps, no gaps","When you split a problem into parts, make sure the parts don't overlap and that together they cover everything. Consultants call this MECE: mutually exclusive, collectively exhaustive."],
["Fresh ideas on purpose","Creativity can be practised. Try combining two things, changing the size, removing a part, or using something for a new purpose. A suitcase plus wheels changed travel."]],
qs:[
["What is the 5 whys for?",["Finding the root cause of a problem","Asking for a raise","Counting to five","Writing poems"],"Digging past symptoms finds what to fix."],
["Splitting a class into 'girls', 'boys' and 'students who like football' breaks which rule?",["No overlaps","No gaps","It's perfect","Brainstorming"],"Football fans overlap with the other groups."],
["MECE means...",["No overlaps and no gaps","More energy, clever effort","Many easy choices everywhere","Make everything cheap"],"Mutually exclusive, collectively exhaustive."],
["Adding wheels to a suitcase is an example of...",["Combining two things to create something new","Removing a part","Doing nothing","Copying exactly"],"Combining ideas is a classic creative move."],
["Fixing only the symptom of a problem usually means...",["The problem comes back","It's solved forever","You found the root cause","Nothing happens"],"Root causes need fixing for lasting results."]]},
3:{t:"Hypotheses and data",cards:[
["Start with a hunch","A hypothesis is a testable guess about the answer: 'Sales fell because a new rival opened nearby.' Starting with a hypothesis focuses your work on what to check first."],
["Test it, and be ready to drop it","Decide what data would prove the hypothesis wrong, then collect it. If the evidence goes against you, change or drop the hypothesis quickly; that is progress, not failure."],
["The 80/20 rule","Often about 80% of results come from 20% of causes: a few customers bring most sales, a few bugs cause most crashes. Focus your effort where it matters most."]],
qs:[
["What is a hypothesis?",["A testable guess about the answer","A proven fact","A random opinion","A final report"],"Hypotheses guide what to test."],
["The data proves your hypothesis wrong. You should...",["Change or drop it","Hide the data","Keep it anyway","Stop working"],"Updating on evidence is good thinking."],
["Before collecting data, decide...",["What result would prove the hypothesis wrong","What answer you want","Which colour to use","Nothing"],"This keeps the test honest."],
["20% of customers bring 80% of sales. This is the...",["80/20 rule","Rule of 72","Sunk cost trap","Bandwagon"],"Focus on the vital few."],
["Why start with a hypothesis instead of collecting all possible data?",["It focuses effort on what matters","It's lazier","Data is always useless","It guarantees you're right"],"A hypothesis makes the work efficient."]]},
4:{t:"Solving like a consultant",cards:[
["Define the key question","Strong problem-solving starts with one precise question: 'How can the shop raise profit by 10% within a year?' It names the goal, the measure and the deadline, so everyone works on the same thing."],
["Structure, prioritise, analyse","Break the question into an issue tree with no overlaps or gaps (profit = revenue minus costs, and so on). Prioritise the branches with the biggest impact, then analyse those with data."],
["Synthesise and recommend","Finish with a clear answer, not a pile of findings: lead with the recommendation, support it with three key reasons, and give next steps. This is the standard at consulting case-interview level."]],
qs:[
["Which is the best key question?",["How can the shop raise profit by 10% within a year?","How do we make things better?","What's wrong?","Can we win?"],"It names the goal, the measure and the deadline."],
["What does an issue tree do?",["Breaks the question into parts with no overlaps or gaps","Grows apples","Lists employees","Shows the office layout"],"It structures the problem."],
["After structuring the problem, you should...",["Prioritise the biggest branches","Analyse everything equally","Stop","Pick at random"],"Focus where the impact is greatest."],
["A strong final answer...",["Leads with the recommendation","Lists every number found","Ends with no conclusion","Starts with methods"],"Busy decision-makers want the answer first."],
["'Synthesise' means...",["Combining findings into a clear message","Making music","Deleting data","Copying a report"],"Synthesis turns analysis into insight."]]}
}}];
Object.assign(window.FF_PLAY,{
'a6':['sort','Safe to share with a chatbot?',['Safe','Keep private'],[['A question about space',0],['Your home address',1],['A homework topic',0],['Your password',1],['Your school and full name',1],['Your favourite animal',0]]],
'a2-6':['match','Match each AI problem',[['Bias','Unfair patterns learned from data'],['Hallucination','Confident made-up facts'],['Deepfake','Fake media of a real person'],['Source check','Confirming the fact really exists']]],
'a3-6':['sort','Who should decide?',['AI can help','A human must decide'],[['Suggest spelling fixes',0],['Decide a prison sentence',1],['Sort holiday photos',0],['Approve a big loan',1],['Summarise notes',0],['Choose a patient\'s treatment',1]]],
'a4-6':['match','Match each EU AI Act risk level',[['Unacceptable risk','Banned, e.g. social scoring'],['High risk','Testing and oversight, e.g. hiring'],['Limited risk','Must say it is AI, e.g. chatbots'],['Minimal risk','Few rules, e.g. spam filters']]],
'a7':['sort','Strong prompt or weak prompt?',['Strong','Weak'],[['Explain photosynthesis to a 10-year-old in 4 sentences',0],['plants',1],['Give 3 cheap science fair ideas with steps',0],['do my homework',1],['Write a rain poem like this example: ...',0],['stuff about space',1]]],
'a2-7':['match','Match each prompting move',[['Role','You are a patient maths tutor'],['Step by step','Show your working'],['Limit','Use only the text I pasted'],['Sources','Where does this come from?']]],
'a3-7':['order','Run a prompt chain for a report',['Ask for an outline','Write each section','Check facts and sources','Review against a checklist','Polish the final draft']],
'a4-7':['sort','Automate it or keep a human?',['Good to automate','Keep a human'],[['Sorting support emails by topic',0],['Telling someone they lost their job',1],['Tagging photos',0],['Negotiating a big deal',1],['Drafting routine weekly reports',0],['Comforting an upset customer',1]]],
'a8':['match','Match the machine-learning words',[['Example','Data the computer learns from'],['Pattern','Something that repeats'],['Training','Learning from examples'],['Testing','Checking on new examples']]],
'a2-8':['order','How a chatbot answers',['You type a prompt','The text is split into tokens','The model predicts the next token','It repeats, token by token','The answer appears']],
'a3-8':['match','Match the neural-network words',[['Weight','How much an input matters'],['Overfitting','Memorising instead of learning'],['Test set','Data kept back for an honest score'],['Neuron','A unit that adds up its inputs']]],
'a4-8':['sort','Training cost or running cost?',['Training','Running (inference)'],[['Months of chip time to build the model',0],['Answering one user question',1],['Collecting and cleaning data',0],['Electricity for each chat',1],['Engineers tuning the training',0],['Serving millions of daily users',1]]],
'a9':['match','How AI helps at work',[['Doctor','Spots patterns in scans'],['Farmer','Checks crop health from drones'],['Designer','Sketches quick ideas'],['Teacher','Suggests practice questions']]],
'a2-9':['match','Match each way AI makes money',[['Subscription','Monthly fee for access'],['Pay per use','Charged for each request'],['Advertising','Free for users, paid by advertisers'],['Built-in feature','AI added to an existing product']]],
'a3-9':['order','Check an AI start-up idea',['Find a real customer problem','Test if people will pay','Compare cost per use with price','Find an edge others lack','Plan how to grow']],
'a4-9':['sort','Lasting skill or easy for AI?',['Lasting human skill','Easy for AI'],[['Judgement in messy situations',0],['Formatting a spreadsheet',1],['Building trust with clients',0],['Translating simple text',1],['Asking the right questions',0],['Summarising a long document',1]]],
't6':['sort','Inform, or sell and persuade?',['Inform','Sell or persuade'],[['News report with named sources',0],['Influencer "gifted" post',1],['Weather forecast',0],['Political advert',1],['Encyclopedia article',0],['"Only 2 left, buy now!"',1]]],
't2-6':['order','Check a viral photo',['Stop before sharing','Reverse image search it','Find where it first appeared','See what trusted sites say','Decide whether to share']],
't3-6':['match','Match each number trick',[['Truncated axis','Small changes look huge'],['Cherry-picking','Only convenient data shown'],['Relative risk','"Doubles the risk" with no base'],['Fake expert','Expert in a different field']]],
't4-6':['order','The SIFT checking habit',['Stop','Investigate the source','Find better coverage','Trace claims to the original']],
't7':['sort','Good reason or weak reason?',['Good reason','Weak reason'],[['Studies of 10,000 people show it',0],['Because I said so',1],['Last year\'s data shows it',0],['Everyone knows it',1],['The experiment was repeated',0],['My friend thinks so',1]]],
't2-7':['match','Match each fallacy',[['Straw man','Twisting an argument to attack it'],['Ad hominem','Attacking the person, not the point'],['Bandwagon','Popular, so it must be right'],['False choice','Only two options when there are more']]],
't3-7':['match','Match each thinking error',[['False cause','It came after, so it was caused by it'],['Slippery slope','One step must lead to disaster'],['Survivorship bias','Only looking at the winners'],['Correlation','Two things moving together']]],
't4-7':['order','Build a persuasive case',['State your answer first','Give three key reasons','Back each with evidence','Answer the best counter-argument','End with the next step']],
't8':['order','Make a good choice',['Name the decision','List the options','Write pros and cons','Pick what matters most','Choose, then review later']],
't2-8':['sort','Easy to undo, or hard to undo?',['Two-way door','One-way door'],[['Trying a new club for a week',0],['Getting a tattoo',1],['Choosing lunch',0],['Selling the family business',1],['Testing a new homework routine',0],['Signing a 5-year contract',1]]],
't3-8':['match','Match each thinking trap',[['Anchoring','First number sways your guess'],['Sunk cost','Sticking with it because you already spent'],['Confirmation bias','Only noticing agreeing evidence'],['Overconfidence','Surer than you should be']]],
't4-8':['order','Run a pre-mortem',['Agree the plan','Imagine it failed a year from now','List every reason it failed','Rank the biggest risks','Change the plan to prevent them']],
't9':['order','Solve a problem',['Say what the problem is','Break it into parts','Brainstorm lots of ideas','Pick the best idea','Try it and see']],
't2-9':['order','5 whys: why are we late for school?',['We are late for school','Because we leave late','Because we can\'t find our shoes','Because shoes have no set place','Fix: a shoe rack by the door']],
't3-9':['order','Test a hypothesis',['State the hypothesis','Decide what would prove it wrong','Collect the data','Compare results with the hypothesis','Keep, change or drop it']],
't4-9':['order','Structured problem-solving',['Define the key question','Build an issue tree','Prioritise the biggest branches','Analyse with data','Synthesise and recommend']]
});

/* ---------- Mind Games: t10 Logical thinking & biases ---------- */
window.FF_DEEP.t.push({id:"logic",ico:"🧩",name:"Logical thinking & biases",what:"Reasoning step by step, and why avoiding bias matters",lessons:{
1:{t:"Thinking logically",cards:[
["Step by step","Logical thinking means going one careful step at a time, where each step follows from the one before. If any step is wrong, the answer can be wrong, so check each one."],
["If... then...","Lots of logic uses 'if... then...' rules. 'If it is raining, then the ground gets wet.' If you know the rule is true and it is raining, you can be sure the ground is wet."],
["Why it matters","Logic stops you being fooled, helps you make fair choices and lets you explain your thinking to others. Feelings matter too, but they should not replace clear reasons."]],
qs:[
["What does logical thinking mean?",["Going step by step, each step following from the last","Guessing quickly","Following your mood","Agreeing with friends"],"Logic builds answers from careful steps."],
["Rule: if a shape has 3 sides, it is a triangle. A shape has 3 sides. So...",["It is a triangle","It is a square","We can't tell","It is a circle"],"The rule plus the fact give a sure answer."],
["Why check each step of your thinking?",["One wrong step can make the answer wrong","Steps don't matter","To go slower for fun","Only the last step counts"],"A chain is only as strong as its weakest link."],
["Which is a logical reason to choose a team captain?",["She organises practice and helps everyone improve","She has the coolest shoes","She is my friend","She shouted loudest"],"Good reasons connect to what the job needs."],
["How should feelings and logic work together?",["Feelings matter, but decisions need clear reasons too","Feelings should decide everything","Logic means having no feelings","Ignore both"],"Use both, but check your reasons."]]},
2:{t:"Deduction and induction",cards:[
["Deduction","Deduction starts from general rules and reaches a certain conclusion. 'All mammals breathe air. Whales are mammals. So whales breathe air.' If the rules are true, the conclusion must be true."],
["Induction","Induction starts from examples and reaches a likely conclusion. 'Every swan I have seen is white, so swans are probably white.' Useful, but one black swan proves it wrong."],
["Valid vs true","An argument is valid if the conclusion follows from the starting points. It can still be wrong if a starting point is false: 'All cats can fly. Tom is a cat. So Tom can fly' is valid but untrue."]],
qs:[
["'All birds have feathers. A robin is a bird. So a robin has feathers.' This is...",["Deduction","Induction","A guess","A fallacy"],"General rule to certain conclusion."],
["'The last 10 buses were late, so the next one will probably be late.' This is...",["Induction","Deduction","Proof","Impossible to judge"],"Examples to a likely conclusion."],
["Why can induction be wrong?",["One new example can break the pattern","It never uses evidence","It always uses rules","It's always certain"],"Patterns from examples are probable, not certain."],
["'All cats can fly. Tom is a cat. So Tom can fly.' The argument is...",["Valid, but the conclusion is false","Valid and true","Not logic at all","True because it is valid"],"The first statement is false, so the conclusion is too."],
["For a deduction to give a true conclusion, you need...",["True starting points and valid steps","Lots of feelings","Many opinions","A popular answer"],"Valid logic plus true facts gives true conclusions."]]},
3:{t:"Biases that bend logic",cards:[
["Availability bias","We judge how common something is by how easily examples come to mind. Plane crashes make big news, so flying feels dangerous, yet per journey it is far safer than driving. Check the actual numbers."],
["Framing effect","The same fact can feel different depending on wording. '90% survive' sounds better than '10% die', though they mean the same thing. Rephrase a choice both ways before deciding."],
["In-group and hindsight bias","We tend to favour people like us, and trust our own group's claims more than outsiders'. After something happens, we think 'I knew it all along' (hindsight bias), which stops us learning what was really predictable."]],
qs:[
["Flying feels more dangerous than driving because crashes are big news. This is...",["Availability bias","Framing","Deduction","Good statistics"],"Memorable examples distort our sense of risk."],
["'80% fat-free' sounds healthier than '20% fat'. This is the...",["Framing effect","Sunk cost trap","Bandwagon","Induction"],"Same facts, different wording, different feelings."],
["Trusting a claim more because someone from your team said it is...",["In-group bias","Logic","Evidence","Deduction"],"Judge the claim, not who said it."],
["'I knew all along that team would win' after the match is often...",["Hindsight bias","Proof you predicted it","Deduction","A base rate"],"Outcomes feel obvious only afterwards."],
["A good defence against framing is to...",["Rephrase the choice both ways","Decide instantly","Only read headlines","Trust the first wording"],"Seeing both frames reveals the real facts."]]},
4:{t:"Logic at work: beating bias",cards:[
["Logical traps","'If it rains, the ground is wet. The ground is wet, so it rained' is a trap called affirming the consequent: a sprinkler could have wet it. Leaders who spot traps like this avoid costly wrong conclusions."],
["Debiasing tools","Organisations fight bias on purpose: checklists, asking 'what would have to be true for the opposite?', a devil's advocate or red team to attack the plan, and judging CVs without names so in-group bias can't creep in."],
["Why it matters","Bias costs money and fairness: wrong hires, bad investments, unfair treatment. Logical, bias-aware thinking leads to better decisions, fairer workplaces and more trust, and it is a skill you can practise every day."]],
qs:[
["'If it rains, the ground is wet. The ground is wet, so it rained.' What's wrong?",["Something else could have wet the ground","Nothing, it's valid","Rain is never wet","The ground can't be wet"],"This is affirming the consequent, a classic logical trap."],
["What does a red team do?",["Attacks a plan to find its weaknesses","Wears red uniforms","Approves every plan","Handles the budget"],"Stress-testing plans exposes flaws early."],
["Why judge CVs without names?",["To reduce in-group and other biases","To save paper","Names are always fake","To hire faster"],"Hiding details that shouldn't matter makes judging fairer."],
["Asking 'what would have to be true for the opposite?' helps you...",["Challenge your own assumptions","Prove you are right","Avoid thinking","Agree with everyone"],"Considering the opposite breaks confirmation bias."],
["Why do organisations care about bias?",["It leads to costly and unfair decisions","It makes meetings shorter","It's required for fun","It never matters"],"Bias has real costs for money and fairness."]]}
}});
Object.assign(window.FF_PLAY,{
't10':['sort','Logical reason or not?',['Logical','Not logical'],[['She trains hardest, so she should start the match',0],['He has cool shoes, so he should be captain',1],['It has 3 sides, so it is a triangle',0],['Everyone says so, so it is true',1],['The map shows the shortest road, so take it',0],['I feel lucky, so I will win',1]]],
't2-10':['sort','Deduction or induction?',['Deduction (certain)','Induction (likely)'],[['All mammals breathe air; whales are mammals',0],['The last 10 buses were late',1],['Every triangle has 3 sides; this is a triangle',0],['Every swan I have seen is white',1],['All squares have 4 sides; this is a square',0],['It rained every Monday this month',1]]],
't3-10':['match','Match each bias',[['Availability bias','Judging by what comes to mind easily'],['Framing effect','Wording changes how a fact feels'],['In-group bias','Favouring people like us'],['Hindsight bias','"I knew it all along"']]],
't4-10':['order','Beat bias in a big decision',['Write down your conclusion','List the assumptions behind it','Ask what would make the opposite true','Get a red team to attack it','Check the data, then decide']]
});

/* ---------- Junior Club deep dives (ages 7-9): one gentle track per subject, 3 games that build up.
   Same lesson format as junior.js; the app adds them after each subject's 6 games. ---------- */
window.FF_DEEP_JR={
m:{name:"Money for later",ico:"🔐",lessons:[
{t:"Keeping money safe",ico:"🔐",
do:['sort','Who should look after it?',[['🧑‍🏫','Trusted grown-up'],['❓','Not safe']],[['🧓','Grandma',0],['👤','A stranger online',1],['👩','Mum or Dad',0],['📱','A pop-up message',1],['🏦','A bank',0],['🎭','Someone you just met',1]]],
lines:[['🎁','Sometimes people give children money to keep for when they are older.'],['🧑‍🏫','A trusted grown-up can look after it until you are ready. This is called a trust.'],['🔐','The grown-up must keep it safe and use it only for you.']],
qs:[['Who can look after money for you?',['A trusted grown-up','A stranger','A pop-up message'],'Only people you really trust!'],
['Money kept safe for you until you are older is in a...',['Trust','Bin','Puddle'],'A trust keeps money safe for later.'],
['The grown-up looking after it must use it...',['Only for you','For their sweets','For anything they like'],'It is your money, kept safe for you.']]},
{t:"Saving for a big goal",ico:"🎯",
do:['order','Put the saving steps in order!',[['🎯','Pick a goal'],['🫙','Get a jar'],['🪙','Add coins each week'],['🎉','Buy your goal']]],
lines:[['🎯','A goal is something big you want, like a bike.'],['🪙','Put a little money away every week.'],['🎉','Week by week it grows until you can buy it!']],
qs:[['What is the first saving step?',['Pick a goal','Buy it now','Spend it all'],'Know what you are saving for.'],
['How do savings grow?',['A little every week','By magic','By shaking the jar'],'Small amounts add up.'],
['You save 2 coins a week for 5 weeks. How many coins?',['10','7','2'],'2 + 2 + 2 + 2 + 2 = 10.']]},
{t:"Spend, save, share",ico:"🫙",
do:['sort','Which jar does it go in?',[['🛍️','Spend'],['🫙','Save']],[['🍦','An ice cream today',0],['🚲','A bike next year',1],['🎈','A balloon now',0],['🎮','A big game later',1],['🍬','Sweets today',0],['🎒','A new school bag later',1]]],
lines:[['🛍️','The spend jar is for small things now.'],['🫙','The save jar is for big things later.'],['💝','A share jar helps other people.']],
qs:[['A bike next year goes in the...',['Save jar','Spend jar','Bin'],'Big things later = save.'],
['Which jar helps other people?',['Share jar','Spend jar','No jar'],'Sharing is kind.'],
['Ice cream today goes in the...',['Spend jar','Save jar','Share jar'],'Small things now = spend.']]}]},
b:{name:"Running a business",ico:"🏪",lessons:[
{t:"Alone or together?",ico:"🤝",
do:['sort','One owner or many owners?',[['🧑','One owner'],['👥','Many owners']],[['🍋','Mia runs her lemonade stand alone',0],['🧁','Three friends run a cake stall',1],['🎨','Leo sells his own drawings',0],['🏢','A big company with lots of owners',1]]],
lines:[['🧑','Some businesses have one owner. They decide everything and keep the profit.'],['👥','Some have partners who share the work and the profit.'],['🏢','Big companies can have thousands of owners called shareholders.']],
qs:[['Mia runs her stand alone. How many owners?',['One','Two','A hundred'],'Just Mia!'],
['Partners share the work and the...',['Profit','Shoes','Homework'],'They share what they earn.'],
['Owners of a big company are called...',['Shareholders','Teachers','Neighbours'],'They each own a little share.']]},
{t:"Getting organised",ico:"📋",
do:['order','Plan a cake sale in order!',[['📝','Make a list'],['🛒','Buy what you need'],['🧁','Bake the cakes'],['🪧','Set up the stall'],['💰','Sell and count']]],
lines:[['📝','Organised people make a list of jobs.'],['🔢','They do the jobs in the right order.'],['✅','They tick each job off when it is done!']],
qs:[['What do you do first?',['Make a list','Sell the cakes','Count money'],'A list helps you plan.'],
['When a job is done, you...',['Tick it off','Forget it','Do it again'],'Ticking off feels great!'],
['Why do jobs in order?',['So nothing is missed','To be slow','For no reason'],'The right order makes it work.']]},
{t:"Being a good team",ico:"🧩",
do:['pick','Tap all the good team habits!',[['👂','Listen to each other',1],['🤝','Share the jobs',1],['😤','Shout at people',0],['🙌','Help when someone is stuck',1],['🙈','Ignore the plan',0]]],
lines:[['👂','Good teams listen to each other.'],['🤝','Everyone gets a job that suits them.'],['🙌','They help each other when things get tricky.']],
qs:[['Good teams...',['Listen to each other','Shout a lot','Never talk'],'Listening helps everyone.'],
['Your friend is stuck. You should...',['Help them','Laugh','Walk away'],'Teams help each other.'],
['Sharing jobs means...',['Everyone helps','One person does it all','Nobody works'],'Many hands make light work.']]}]},
t:{name:"Thinking tools",ico:"🧠",lessons:[
{t:"Is it real?",ico:"🔍",
do:['sort','Real or maybe fake?',[['✅','Probably real'],['🤔','Check first']],[['🐱','A cat sleeping in a basket',0],['🐘','A flying elephant',1],['🌧️','Rain on a window',0],['🎁','"You won a free tablet!"',1],['🌳','A tree in a park',0],['🦈','A shark in a swimming pool',1]]],
lines:[['🤔','Some pictures and messages online are not true.'],['🔍','If something looks too amazing, check it.'],['🧑‍🏫','Ask a grown-up if you are not sure.']],
qs:[['"You won a free tablet!" is probably...',['A trick','A real prize','From your teacher'],'Too good to be true!'],
['If something looks too amazing, you should...',['Check it','Share it fast','Believe it'],'Check before you believe.'],
['Who can help you check?',['A trusted grown-up','A stranger','A pop-up'],'Grown-ups can help.']]},
{t:"Good reasons",ico:"💬",
do:['pick','Tap all the good reasons!',[['☂️','Take a coat because it is raining',1],['🥕','Eat veg because it helps you grow',1],['😜','Because I said so',0],['😴','Sleep early because school is tomorrow',1],['👥','Because everyone says so',0]]],
lines:[['💬','A good reason explains WHY.'],['☂️','"Take a coat because it is raining" is a good reason.'],['😜','"Because I said so" is not a real reason.']],
qs:[['Which is a good reason?',['Because it is raining','Because I said so','Because'],'It explains why.'],
['A good reason tells you...',['Why','Nothing','A joke'],'Reasons explain.'],
['"Everyone says so" is...',['Not a good reason','A great reason','A fact'],'Lots of people can be wrong.']]},
{t:"Clever choices",ico:"⚖️",
do:['sort','Good or bad side of getting a puppy?',[['👍','Good side'],['👎','Bad side']],[['🐶','Cuddles and fun',0],['🚶','Walks every day, even in rain',1],['❤️','A new best friend',0],['🧹','Cleaning up messes',1]]],
lines:[['⚖️','Every choice has good sides and bad sides.'],['📝','List them both before you choose.'],['🤔','Then pick the one that is best for you.']],
qs:[['Before a big choice, you should...',['Think of good and bad sides','Pick quickly','Ask a stranger'],'Thinking helps you choose.'],
['Walking a puppy in the rain is a...',['Bad side','Good side','Not a side'],'Some sides are not fun!'],
['Every choice has...',['Good and bad sides','Only good sides','No sides'],'Weigh them up.']]}]},
a:{name:"AI helpers",ico:"🤖",lessons:[
{t:"Safe with AI",ico:"🛡️",
do:['sort','Okay to tell an AI?',[['✅','Okay'],['🔒','Keep secret']],[['🦕','Your favourite dinosaur',0],['🏠','Your home address',1],['🎨','Your favourite colour',0],['🔑','Your password',1],['🏫','Your school name',1],['🍕','Your favourite food',0]]],
lines:[['🤖','AI chat apps can be fun and helpful.'],['🔒','Never tell an AI your address, school or passwords.'],['🧑‍🏫','Use AI with a grown-up nearby.']],
qs:[['Is it okay to tell an AI your address?',['No, keep it secret','Yes','Only on Fridays'],'Keep personal things private.'],
['Who should be nearby when you use AI?',['A grown-up','Nobody','A stranger'],'Grown-ups keep you safe.'],
['Which is okay to tell an AI?',['Your favourite dinosaur','Your password','Your address'],'Fun facts are fine.']]},
{t:"Talking to AI clearly",ico:"🗣️",
do:['pick','Tap the clear questions!',[['🦁','What do lions eat?',1],['🌋','How do volcanoes work, for a 7-year-old?',1],['❓','Stuff?',0],['🌙','Why does the moon change shape?',1],['🤷','Things',0]]],
lines:[['🗣️','AI works best when you ask clearly.'],['🎯','Say exactly what you want to know.'],['🔁','If the answer is too hard, ask it to explain more simply.']],
qs:[['Which is a clear question?',['What do lions eat?','Stuff?','Things'],'Clear questions get clear answers.'],
['The answer is too hard. You can ask...',['Explain it more simply','Go away','Nothing'],'AI can try again.'],
['AI works best when you ask...',['Clearly','In secret code','Very quietly'],'Say exactly what you mean.']]},
{t:"Where AI helps",ico:"🌍",
do:['sort','AI helper or person needed?',[['🤖','AI can help'],['🧑','A person decides']],[['🗺️','Finding the quickest route',0],['🩺','Choosing medicine for you',1],['🎵','Suggesting a song',0],['🤗','Giving a friend a hug',1],['🌦️','Guessing tomorrow\'s weather',0],['⚖️','Deciding what is fair',1]]],
lines:[['🗺️','AI helps with maps, weather and finding songs.'],['🩺','Doctors use AI, but a person still decides.'],['🤗','Kindness and big choices need people.']],
qs:[['Which can AI help with?',['Finding the quickest route','Giving hugs','Being your friend'],'AI is good with maps.'],
['Who decides your medicine?',['A doctor','An AI alone','A game'],'People make big choices.'],
['Kindness needs...',['People','Only robots','Nothing'],'Kindness is a people thing.']]}]}
};
