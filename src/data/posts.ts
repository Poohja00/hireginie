import type { Post } from "@/lib/supabase";

// The six launch articles. Formatting in "content": blank line between blocks, "## " heading, "- " bullets,
// "![description](/path)" picture on its own line. Pictures are in public/blog.
const base = { author: "Hireginie Team" };
const art = (slug: string, alt: string) => ({ slug, image_url: `/blog/${slug}.webp`, image_alt: alt });

export const SAMPLE_POSTS: Post[] = [
  {
    ...base, ...art("ai-reshaping-recruitment", "A recruiter reviewing candidate profiles on a laptop with glowing AI connections between people"),
    tag: "Hiring", created_at: "2026-05-28",
    title: "5 Ways AI Is Reshaping Modern Recruitment",
    excerpt: "Where AI helps in hiring, where it does not, and what your team should still own.",
    content: `Recruitment has always been part process and part judgement. AI is changing the process side quickly. It can read thousands of profiles in minutes, but it cannot tell you why a person will thrive in your team. Used well, it gives recruiters more time for the part that needs people.

![Infographic showing which parts of hiring AI can speed up and which parts people should own](/blog/ai-reshaping-recruitment-info.svg)

## 1. Sourcing that looks past keywords

Older searches matched exact words. Newer tools can recognise related skills and career paths, so someone who built payment systems may surface for a fintech role even if the word fintech is not in their profile. This widens the pool. It also means someone has to check that the matches make sense.

## 2. Faster first screening

Tools can sort applications against the must haves you define, such as years in a role, a certification or a location. The quality depends on the criteria. Vague requirements produce vague shortlists, so write down what is essential and what is merely nice to have before anything is filtered.

## 3. Better scheduling and communication

Interview slots, reminders and status updates are easy to automate. Candidates feel the difference when they are not left waiting, and recruiters get hours back every week.

## 4. More consistent assessment

Software can prompt interviewers to ask every candidate the same questions and score against the same points. Consistency makes comparisons fairer. The questions still need to be written by someone who understands the job.

## 5. Clearer hiring data

Most teams cannot say where good candidates drop out. Tracking each stage shows it: a slow reply, a confusing task, or an offer that arrives too late. Fix the stage with the biggest loss first.

## Where to be careful

- A tool trained on past decisions can repeat past bias. Check who is being filtered out.
- Do not reject people automatically without a way to review the decision.
- Tell candidates how their information is used, and keep only what you need.
- Treat a score as a suggestion. A person should make the call.

## The takeaway

Let tools handle volume and repetition. Keep people on judgement, trust and closing. A good recruiter with better tools will beat either one alone.`,
  },
  {
    ...base, ...art("building-teams-beyond-bias", "A diverse group of professionals collaborating around a table under balanced scales"),
    tag: "Diversity", created_at: "2026-05-20",
    title: "Building Teams Beyond Bias",
    excerpt: "Practical steps to make your hiring process fair, from the job post to the offer.",
    content: `Most unfairness in hiring is not deliberate. It comes from habits: a familiar college, an interview that turns into a friendly chat, a career break read as a lack of interest. Good intentions do not fix habits. A better process does.

![Infographic of a fair hiring process in five stages](/blog/building-teams-beyond-bias-info.svg)

## Write a job post that invites people in

List only what the role truly needs. Long wish lists discourage capable people who do not tick every box. Use plain language, avoid words that suggest only one kind of person fits, and state flexibility or remote options clearly.

## Search in more than the usual places

If every hire comes from the same networks, every team will look the same. Add returnship programs, community groups and referrals from a wider set of people. Women returning after a career break and specially abled professionals are often overlooked, and many are ready to contribute.

## Structure the interview

- Decide the questions and the scoring points before meeting anyone.
- Ask every candidate for the same role the same core questions.
- Have interviewers score on their own before they discuss.
- Judge evidence: what the person did, how, and what changed.

## Read a career break fairly

A gap may mean caring for family, health, study or a move. Ask what the person can do now. A short skills task or a trial project usually tells you more than the dates on a CV.

## Make joining easier

Flexible hours, a named mentor and a clear plan for the first 90 days help people who have been away from work settle quickly. These changes help everyone, not only returners.

## Measure and adjust

Look at who applies, who is shortlisted, who gets offers and who stays. Where a group drops sharply at one stage, study that stage. Small, honest reviews every quarter do more than a once a year statement.`,
  },
  {
    ...base, ...art("scaling-10-to-100", "A small team growing into a larger one on rising steps held together by a strong bridge"),
    tag: "Startups", created_at: "2026-05-12",
    title: "Scaling From 10 to 100 Without Breaking",
    excerpt: "A founder's guide to hiring fast while keeping quality and culture.",
    content: `At 10 people, hiring is personal. Founders meet everyone, and the culture spreads by itself. On the way to 100, that stops working. Roles multiply, interviewers change and speed pressure rises. A few habits keep quality intact.

![Infographic showing what to put in place at 10, 25, 50 and 100 people](/blog/scaling-10-to-100-info.svg)

## Plan roles a quarter ahead

Hiring after a team is already drowning leads to rushed choices. Each quarter, list the roles you expect to open, what each one must deliver in six months, and who will interview for it.

## Write the bar down

For every role, note three to five outcomes and the skills behind them. Interviewers who share a written bar disagree less and decide faster.

## Train your interviewers

Most new managers have never been taught to interview. Give them the questions, a scoring sheet and a short practice session. Candidates judge your company by these conversations.

## Protect culture on purpose

Culture is the behaviour you reward. Name two or three behaviours that matter, such as owning mistakes or helping across teams, and ask for real examples of them in every interview. Hiring only people who feel familiar is not culture fit.

## Move quickly without skipping steps

- Agree the interview stages before the role opens.
- Give feedback within a day of each interview.
- Keep one person responsible for each open role.
- Prepare the offer range early so approval does not delay you.

## Add capacity when hiring spikes

A funding round or a new product can triple hiring for a few months. Recruiters on demand can work inside your process for that period, so you avoid building a large permanent team for a temporary peak.

## Onboard like it matters

A new hire who lacks tools, context or a manager's time will struggle, however good they are. A first week plan and a monthly check in for the first quarter prevent most early exits.`,
  },
  {
    ...base, ...art("great-executive-search", "A golden chess king and a magnifying glass revealing a leader among many silhouettes"),
    tag: "Leadership", created_at: "2026-05-04",
    title: "What Great Executive Search Looks Like",
    excerpt: "How a careful leadership search runs, and the signals that separate a strong hire.",
    content: `A leadership hire shapes strategy, teams and money for years. The pool is small, the strongest people are usually busy in another job, and a wrong choice is expensive to undo. Good search is slow at the start so that it can be certain at the end.

![Infographic of the five stages of an executive search](/blog/great-executive-search-info.svg)

## Start with the mandate

Before any names, agree what the leader must change. Growing revenue in a new market needs a different person from fixing delivery or preparing for investment. Write the first year outcomes and have every decision maker sign off.

## Map the market

Strong candidates rarely apply. A search team lists the companies where the right experience is built, identifies people in those roles and approaches them directly. The map also tells you whether your expectations and budget match reality.

## Approach with discretion

Senior people take a risk by talking to you. Share information in stages, keep names confidential and never contact their current employer without consent.

## Assess evidence, not polish

- Ask for specific situations: the problem, their decision and the result.
- Separate what the person did from what the team or market did.
- Include a working session on a real business question.
- Notice how they speak about former teams.

## Reference with care

Formal referees are chosen by the candidate. Confidential conversations with former colleagues, with the candidate's knowledge, give a fuller picture of how someone leads on a hard day.

## Close and support

Discuss notice periods, counter offers and family considerations early. After joining, agree check points at 30, 90 and 180 days. The search is successful when the leader is effective, not when the offer is signed.`,
  },
  {
    ...base, ...art("candidate-experience", "A happy candidate walking a friendly path of milestones toward an open door"),
    tag: "Process", created_at: "2026-04-26",
    title: "Designing a Candidate Experience People Love",
    excerpt: "Your hiring process is your employer brand. Here is how to make it respectful.",
    content: `Every candidate leaves your process with a story. They tell friends, former colleagues and sometimes the internet. Most complaints are about simple things: silence, delay and confusion. All three are fixable.

![Infographic of the candidate journey with one promise at each step](/blog/candidate-experience-info.svg)

## Say what happens next

Share the stages, the rough timeline and who the person will meet. Update it if plans change. Knowing the wait is easier than guessing.

## Keep applying simple

Ask only for what you need to make the first decision. Long forms that repeat the CV lose good people. Confirm that the application arrived.

## Respect time

- Offer interview slots that work for people who are employed.
- Start on time and read the CV beforehand.
- Keep tasks short and relevant, and say how they will be judged.
- Avoid repeating the same questions across rounds.

## Make the interview a two way talk

Candidates are deciding too. Leave real time for their questions and answer honestly, including what is difficult about the role.

## Close every loop

Tell people the outcome, even when it is no. A short, kind and timely message keeps the door open. Where you can, add one useful point of feedback.

## Handle the offer and the wait

The weeks between offer and joining are when many candidates change their mind. Stay in touch, introduce the team and share what the first week will look like.

## Ask them

After the process, send two questions: what worked, and what should change. Read the answers every month and fix one thing at a time.`,
  },
  {
    ...base, ...art("india-talent-outlook-2026", "A stylised map of India with connected cities, skylines and rising trend arrows"),
    tag: "Trends", created_at: "2026-04-18",
    title: "The 2026 India Talent Outlook",
    excerpt: "Our view of where hiring is heading across technology, BFSI and beyond.",
    content: `India's hiring market is not moving in one direction. Some roles are crowded with applicants while others stay open for months. The pattern we see is a shift toward specific skills and faster decisions. This is our view as recruiters, not a statistical report.

![Infographic of hiring themes across five sectors](/blog/india-talent-outlook-2026-info.svg)

## Technology

Employers are asking for depth: data engineering, cloud platforms, security and applied machine learning. General roles still exist, but candidates who can show what they have shipped stand out.

## Banking, insurance and fintech

Growth in digital products brings demand for risk, compliance, product and technology talent who understand regulation. Domain knowledge shortens ramp up time.

## Consumer, D2C and commerce

Brands are hiring for performance marketing, supply chain, category management and retail operations. Roles often mix analysis with hands on execution.

## Healthcare and manufacturing

Quality, regulatory, operations and sales roles remain important, and many need people willing to work close to sites and customers.

## Capability centres

Global companies continue to build teams in India, which raises competition for senior engineers and team leads.

## What employers can do

- Be clear about essential skills and train for the rest.
- Shorten the time between interview and offer.
- Consider remote and flexible roles to reach talent in more cities.
- Welcome returners and career changers who can show ability.

## What candidates can do

Keep one skill current that is hard to find, collect proof of your work, and be ready to explain results in plain words.`,
  },
];

// The database may still hold the one line seed text for these slugs: show the full article until it is rewritten in the admin.
export function complete(p: Post): Post {
  const full = SAMPLE_POSTS.find((s) => s.slug === p.slug);
  if (!full || (p.content?.length ?? 0) >= 300) return p;
  return { ...p, excerpt: full.excerpt, content: full.content, image_url: p.image_url || full.image_url, image_alt: p.image_alt || full.image_alt };
}
