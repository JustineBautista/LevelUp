const CATS={body:['💪','Body'],mind:['🧠','Mind'],money:['💰','Finance'],talk:['🗣️','Communication'],career:['💻','Career'],earn:['💼','Earn']};
const GUIDES={body:'Warm up 5 minutes, follow the timer, then stretch.',mind:'Pick the smallest step first. Do it for 2 minutes, then continue.',money:'Write every expense right after paying.',talk:'Think, then speak: Point, Reason, Example, Point.',career:'Choose one small task, finish it, then commit it.',earn:'Send a short, polite message with a sample. Follow up once after a few days.'};
const TIMES=['06:30','21:30','20:00','12:30','15:00','17:00'];
const MISSIONS=[
 ['body','Move for 20 minutes','Follow today\'s plan in Body. On rest days, walk or stretch.'],
 ['mind','Write a short reflection','What went well, what did not, and tomorrow\'s one priority.'],
 ['money','Log today\'s spending','Add each expense in Finance, even small ones.'],
 ['talk','Answer one speaking question','Say it aloud, then type it and check the feedback.'],
 ['career','Code for 30 minutes','Build or fix one small thing and commit it.'],
 ['earn','Message 2 possible clients','Add each one to your Earn tracker.']];
const PLAN=['Rest','Full body A','Walk and mobility','Full body B','Rest or stretch','Full body C','Light activity']; // Sunday first
const ROUTINES={
 'Full body A':'Goblet squat 3x8-12\nFloor press 3x8-12\nOne-arm row 3x8-12 each\nPlank 3x20-30 sec',
 'Full body B':'Romanian deadlift 3x8-12\nOverhead press 3x6-10\nReverse lunge 2x8 each\nDead bug 3x8 each',
 'Full body C':'Split squat 3x8 each\nPush-up 3 sets, stop 2 reps before failure\nTwo-arm row 3x10\nGlute bridge 3x12'};
const EXERCISES=[
 ['Goblet squat','Hold one dumbbell at your chest. Sit down between your hips, heels flat.','Easier: bodyweight squat to a chair.'],
 ['Floor press','Lie down, press up, lower until upper arms touch the floor.','Easier: wall push-up.'],
 ['One-arm row','Support one hand, keep back flat, pull elbow toward hip.','Easier: backpack row.'],
 ['Romanian deadlift','Soft knees, push hips back, keep the weight close and back flat.','Easier: hip hinge with no weight.'],
 ['Overhead press','Brace, press straight up without arching.','Easier: a filled water bottle in each hand.'],
 ['Reverse lunge','Step back, lower gently, push up through the front foot.','Easier: hold a wall.'],
 ['Plank','Elbows under shoulders, body in a line, keep breathing.','Easier: knees down.']];
const CONFIDENCE=['Ask one question in class or a chat','Give someone a specific compliment','Record yourself speaking for 30 seconds','Say your opinion first in one discussion','Politely decline something you cannot do','Message one person about an opportunity','Share one thing you built'];
const WEEKLY=['Complete 3 workouts','Record 3 speaking answers','Track spending for 7 days','Finish one small coding feature','Write 4 reflections','Learn 10 new words','Improve one portfolio page'];
const QUOTES=['Small steps done often beat big plans.','You do not need to be perfect to continue.','Missed a day? Start again today.','Practice makes explaining easier.','Progress you can see keeps you going.'];
const QUESTIONS=['What is one skill you want to improve, and why?','Explain what a database is to a friend.','Describe a project you made and one problem you solved.','Is online learning better than classroom learning?','What did you do today?','Why should a client hire you?','Explain the difference between front end and back end.','What is a habit you want to build?'];
const INTERVIEW=['Tell me about yourself.','Describe a bug that was hard to fix.','How do you handle a deadline you might miss?','What are your strengths and weaknesses?','How do you protect a PHP app from SQL injection?','Why do you want to work from home?'];
const TALKS=['Give a 1-minute talk on your favorite game.','Teach how to make a simple HTML page.','Persuade someone to start saving.','Introduce your capstone to a non-technical person.'];
const CONVO=['A client says: "The website looks wrong on my phone."','A classmate asks: "Can you finish this by tonight?"','An interviewer asks: "Do you have any questions for us?"','A new friend asks: "What do you usually do for fun?"'];
const EXAMPLES={
 PREP:'Point: I think learning Git is important.\nReason: Because it keeps a history of my code.\nExample: For example, I can go back when a change breaks my page.\nPoint: So Git makes me a safer developer.',
 WWH:'What: A database is an organized place to store information.\nWhy: It lets an app find and update records quickly.\nHow: It keeps data in tables that you can search with queries.'};
const GRAMMAR=[
 ['She ___ to school every day.',['go','goes','going'],1],
 ['I have ___ here since 2023.',['study','studied','studying'],1],
 ['There ___ many reasons.',['is','are','be'],1],
 ['He is good ___ coding.',['in','at','on'],1],
 ['If I ___ time, I will help.',['have','will have','had'],0],
 ['I ___ the bug yesterday.',['fix','have fix','fixed'],2],
 ['We need more ___.',['informations','information','an information'],1]];
const LESSONS=[
 ['Budget first','Before spending, decide amounts for needs, wants and savings. 50/30/20 is only a starting example.'],
 ['Pay yourself first','Set aside savings as soon as money arrives, even a small amount.'],
 ['Emergency fund','Money kept for surprises. Start with a small target, then grow toward a few months of expenses.'],
 ['Needs and wants','Wait a day before buying a want. Many urges pass.'],
 ['Business money','Keep business and personal money separate, so you can see real profit.'],
 ['Scams','Be careful with promises of guaranteed or very fast returns.']];
const SKILLS={HTML:['Semantic tags','Forms','Accessibility basics'],CSS:['Box model','Flexbox and Grid','Responsive design'],JavaScript:['Variables and functions','DOM and events','Fetch and JSON'],PHP:['Forms and validation','Sessions and passwords','PDO'],MySQL:['Table design','Joins','Indexes'],'Git and GitHub':['Commit and push','Branches','Pull requests'],'CRUD apps':['Create and read','Update and delete','CSRF protection'],'Full-stack projects':['Plan features','Connect front and back end','Deploy a demo'],Portfolio:['3 project pages','README with screenshots','Contact details'],'Interview prep':['Self introduction','Explain a project','Common technical questions']};
const CHALLENGES=['Reverse a string without using reverse()','Validate an email form in JavaScript','Build a to-do list with localStorage','Write a SQL join for students and courses','Hash and verify a password in PHP','Make a responsive card grid','Count word frequency in a paragraph'];
const ROADMAP=[
 ['Foundation','Start the daily missions','Set up a simple budget','Finish HTML, CSS and JavaScript review'],
 ['Skill development','Build a CRUD app','Practice 2 interview answers a week','Add weight or reps only with good form'],
 ['Independence','Publish your portfolio','Apply for freelance work weekly','Build up an emergency fund'],
 ['Mastery and maintenance','Deliver a full project','Explain topics confidently without notes','Review the year and set new goals']];
