---
layout: post
title: "From Twelve Years at One Company to a Pre-Offer in 5 Weeks: Building an AI-Assisted Job Search"
description: "An engineering leader shares how he built an AI-assisted job search, analyzed interviews, and reached a pre-offer in five weeks."
date: "2026-12-13"
thumbnail: "/assets/images/job-search-thumbnail.webp"
tags: [job-search, ai-engineering, engineering-management, interview-preparation, career]
---

On November 4, I learned that my position was being eliminated. I had spent twelve years at the same company. During that time, I occasionally spoke with other companies to understand the market, but I wasn't seriously looking to leave: I was happy where I was.

I had begun exploring opportunities before November 4. The five weeks in this story are counted from the day I learned my position was being eliminated.

Five weeks later, I had a pre-offer. As of December 13, it still needed approval; it was not a final offer. Along the way, I also had rejections, missed opportunities, and interviews where I struggled to explain work I knew well.

I began treating the search as a problem I could learn from. I built tools to collect and evaluate opportunities, reconstructed my experience, and reviewed interviews for mistakes. Here is what worked for me, what did not, and what one search cannot prove.

## The job description was only the beginning

![A job listing surrounded by possible factors: team growth, changing priorities, challenges, role transitions, and workload.](/assets/images/job-search-role-context.webp)

Twelve years at one company gave me a lot of experience. With no sustained job search during that time, I had less practice explaining that experience to people outside the organization who had an hour to decide what to ask next.

I was looking at engineering leadership roles. Some looked promising on paper but raised questions about location, scope, technical expectations, compensation, or the actual problem the company needed a manager to solve. Others progressed to conversations and interviews. Some ended in rejection. The pre-offer was one development in a search that was still in progress.

In conversations with recruiters, hiring managers, and engineers, I learned to ask what the person would actually own, what problem had prompted the hire, and which constraints might make the work difficult. A leadership role can look clear on paper while the important context sits in decision rights, conflicting priorities, or the support available from other teams. I wrote about those [less visible expectations on LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7534312983796244480/).

One process made the gap particularly clear. I reached the final round, and only in the rejection did I learn that direct experience in a particular domain had become a deciding factor. It was not in the job description, and the interviews had not assessed it. Afterward, the recruiter explained that business priorities and the requirement for direct domain experience had changed after the interview. I shared [the lesson from that experience](https://www.linkedin.com/feed/update/urn:li:activity:7537429787867377664/) without naming the company.

This does not mean every mismatch is a hidden requirement or that an early question can uncover every change. It does mean that a vacancy and an interview are both snapshots of a role that the organization may still be defining. I now ask: What must the person bring on day one? What can they learn? Which decisions will they own? What would make you choose one qualified candidate over another? If the answers change, I update my understanding and ask what that means for the process.

For hiring managers, the same experience suggests a responsibility: agree on the work and the essential criteria before opening the role. If those criteria change, update the scorecard, tell candidates who are still in the process, and give them a chance to discuss relevant experience before making a decision.

## From thousands of listings to a manageable shortlist

Searching manually was not enough. New vacancies appeared across job boards, employer career pages, and alerts, often with duplicate listings or titles that said little about the actual scope. I set up collection from multiple sources and refined the search as I learned where it missed roles or brought in too much noise.

By December 13, 65 retained source snapshots contained **5,126 posting observations**, representing **1,102 distinct source-and-listing-ID pairs**. The snapshots span November 30 to December 13 and can contain repeated appearances of the same listing. Even the distinct count is not a count of unique jobs: the same opening can appear on more than one source. These are discovery records, not applications or confirmed eligible roles. Coverage is incomplete, and some listings lack the detail needed for assessment.

![Source listings pass through keyword rules and grouping, then model assessment and ordered review.](/assets/images/job-search-discovery-filters.webp)

The selection process evolved into several steps. Collection and evaluation can run in parallel, so this is a simplified view of the path a listing takes:

1. **Collect listings from different sources.** Job boards, employer pages, and alerts can all surface a role. Each source is an observation; it is not automatically a new opportunity.
2. **Apply deterministic filters.** The first pass checks titles against lists of relevant terms and exclusion terms, alongside other rules for obvious mismatches. If a title has both positive and negative signals, it remains uncertain rather than being treated as an unambiguous match. A remote label alone does not establish that a company can hire me in Czechia.
3. **Group and check the history.** The system compares company and position, checks for an existing application process, and brings related source records together. It preserves the original sources and keeps distinct requisitions visible; similar titles do not prove that two postings are the same opening. When another source provides relevant information, it can enrich the picture and trigger a fresh assessment.
4. **Have a model assess the role.** Once enough information is available, a model compares the vacancy and its available context with my profile. It can identify a match, a rejection, or uncertainty, with supporting evidence and gaps. Missing information should not become an invented answer.
5. **Score, classify, and review.** The model's fit assessment feeds A, B, C, or D bands; the application orders the shortlist using the fit and other rules. This score is a way to prioritize review, not a probability of being hired. I still read the role, check facts with the employer, and decide whether to pursue it.

I revised the terms and scoring as I found weak assumptions or misleading results. The model's assessment and the application's ordering are different jobs: the current shortlist ordering uses rules rather than a separate ranking model.

There is a separate number for the opportunities I tracked more closely. By December 13, that tracker contained **45 records**: roles I researched, chose not to pursue, withdrew from, applied to, or discussed with recruiters. It is not a count of applications, and it includes records added after the five-week point.

> Discovery, filtering, assessment, and an application are different stages. Each produces a different count.

## Track the questions, not just the applications

![A planner, opportunity cards, and notes represent tracking a job search.](/assets/images/job-search-tracking.webp)

I started recording opportunities, conversations, questions, next steps, and the evidence I had about each role. Over time, the tracker became more than a list of companies: it helped me see what I knew, what I was assuming, and what needed a follow-up.

For each opportunity, I wanted to be able to answer:

- What does the role appear to be responsible for?
- What do I know from the job description, and what have I heard directly?
- Which parts of my experience are relevant? Where are the gaps?
- What stage am I at, and what is the next action?
- What do I still need to learn before deciding whether the role is right for me?

Networking and conversations with people connected to opportunities added perspectives that a vacancy could not provide. I recorded what each person said alongside the questions I still needed to verify.

The system grew as the search did. It did not need to be elaborate on day one. A small tracker with a company, a role, a status, a next action, and a link to notes would have been enough to start.

## The engineering behind my AI-assisted job search

![System architecture: collectors, filters, queue, LLM assessment, scoring, dashboard, SQLite catalog, coordinator, human review and iPhone web app; email and LinkedIn updates feed the coordinator.](/assets/images/job-search-system-architecture.webp)

*Simplified architecture. Collection and evaluation can run concurrently; the iPhone accesses the dashboard as a web app.*

The job search became a hands-on AI engineering project. I built a Python pipeline and dashboard around a SQLite catalog: source collectors gather postings, deterministic rules remove obvious mismatches, and a model evaluates the remaining roles against a profile grounded in my experience. The system keeps source variants, checks for existing applications, and presents a shortlist for my review.

The search coordinator also checks email, LinkedIn and other available sources for recruiter messages, application updates and new leads. It reconciles what it finds with the relevant opportunity and brings updates into the dashboard. A source may be unavailable or a check incomplete, so an absence of new information is not proof that nothing changed.

The engineering decisions were about what information the model needed, what rules could handle, and how to inspect a result. The matching workflow asks the model for structured output and source evidence. When a listing, profile, or evaluation configuration changes, an earlier result can become stale. Missing details, source failures, and uncertain assessments need visible states rather than a confident-looking score.

At the time of writing, the vacancy matcher used GPT-6 Luna through Codex. Model calls are bounded; collectors and evaluators run as separate workers, with a durable queue and checks to prevent stale work from being presented as current. I can inspect source coverage and processing stages in the dashboard. These are features of my personal system, not evidence that it covers the whole market or predicts hiring outcomes.

These projects gave me a concrete way to practice applied AI: working with model context, retrieval, structured outputs, speech recognition, queues, and error handling while keeping the final judgment with a person. I chose each component to address a problem I encountered; the architecture changed as I learned where it was unreliable or too complicated.

## A voice prototype for mock interviews

![A person practices an interview conversation with an AI robot, with a laptop and notebook nearby.](/assets/images/job-search-voice-practice.webp)

I also built a separate voice-assistance prototype as an experiment for mock interviews. It explores a real-time workflow: local speech recognition with Parakeet Ultra, retrieval of relevant material, and response generation using options including OpenAI Realtime or the OpenAI API. The purpose was to practice speaking about my experience in a simulation and examine what needed work. It was a personal experiment, not a deployed coaching service.

I did not use an interview assistant to supply answers during real interviews, and I would not recommend doing so. Presenting AI-generated answers as your own during an assessment without the interviewer’s knowledge is cheating. Some companies explicitly restrict AI assistance in live interviews. [Anthropic’s candidate guidance](https://www.anthropic.com/candidate-ai-guidance) permits AI for preparation but prohibits it in live interviews unless stated otherwise. Undisclosed use could cost you an offer or, if discovered later, your job.

Recording a real conversation for later reflection is a separate matter. Before doing that, I asked the interviewer whether they were comfortable with transcription for my own analysis. No assistant was supplying me with answers during the interview.

## My experience was scattered across years of records

![Career notes are collected into a folder and organized into a knowledge base.](/assets/images/job-search-experience-library.webp)

After years in one organization, much of my experience felt obvious to me. It was not obvious to someone who had never worked there.

I already kept notes about projects and my performance evaluations, and I spent time reflecting on what had happened and what I had learned. During the search, I revisited those records alongside different versions of my resume. Together, they helped me reconstruct work that a two-page resume had compressed or left out.

I gathered examples with their context, problem, my responsibility, actions, people involved, and outcomes I could substantiate. I also recorded what I could not remember or verify. The result was an evidence base I could return to when tailoring a resume or preparing for an interview.

Self-interviewing was part of that work. When the system found a requirement with weak or missing evidence, the LLM asked me questions about relevant experience that might not yet be documented. I answered them and checked the answers against what I knew: What did I personally do? What was the decision? Who else was involved? What changed? What would I do differently? Sometimes the answer uncovered an example I had overlooked. Sometimes it confirmed a gap I needed to acknowledge or learn to address.

Some answers led to better stories. Others revealed that I was relying on a broad description of the team when I needed to explain my own contribution. An honest “I don't remember that number” is more useful than a precise result I cannot support.

A useful starting exercise: take one project you know well and write down the situation, your role, two decisions you made, and what happened. Then ask yourself which parts another person could reasonably challenge or misunderstand.

## My resume was creating questions I wasn't ready to answer

![A tangled career description becomes a sequence of clearer experience cards.](/assets/images/job-search-resume-clarity.webp)

My responsibilities changed several times during a period of organizational change. Teams, reporting relationships, and the number of people I managed changed too. My resume compressed that evolution, and interviewers asked questions about it. My answers were not always clear either.

That made it difficult for someone outside the organization to reconstruct what I had owned at a given point. It also made it harder for me to give a structured answer under pressure.

I went back to the chronology and separated the stages: when the remit changed, which teams I was responsible for, and how the management scope evolved. That gave the resume a clearer sequence and gave me a timeline to use in conversation.

The same problem appeared in the stories I chose. In one interview, the role called for straightforward project management. I wanted to impress the interviewer, so I chose a large, complex project I was proud of. It took so much context to explain that the interviewer struggled to understand my role. We spent a lot of time on clarification, I became confused myself, and I could not fully answer the questions. The conversation did not come together.

I learned to prepare examples for the role and the question, not only to select the projects I find most impressive. Even when someone asks which project I am most proud of, I can choose one I genuinely value that also shows the experience relevant to the position. A simpler example may make my contribution and decisions clearer than a larger project whose complexity consumes the interview.

I built a vacancy-specific resume workflow around that evidence. For a role I was considering, it compared the job requirements with my experience, selected relevant examples, and produced a tailored resume. It also checked the resume against the role and against my evidence: had I made a relevant contribution clear, or was a requirement genuinely unsupported? The same gaps informed interview preparation.

The workflow included local, heuristic checks intended to approximate aspects of applicant tracking systems (ATS). When a score or mapping was weak, I reviewed the missing requirements and answered follow-up questions before changing the resume. If the evidence was there, I could explain it more clearly; if it wasn't, better wording could not create it. A persistently weak match became another reason to reconsider whether to apply. The score informed my decision; it did not predict an employer's screening result or replace my judgment.

> A tailored resume should make the match easier to understand without manufacturing one.

## An interview is worth reviewing while it is fresh

![A question, a notebook, and a structured response represent reviewing an interview and preparing a clearer answer.](/assets/images/job-search-interview-review.webp)

After an interview, it was tempting to reduce the experience to a feeling: “That went well” or “I failed.” Neither told me much about what to do next.

Instead, I tried to capture the questions, what I had answered, where I had become unclear, and which questions I had not answered. Before recording an interview, I asked the interviewer whether they were comfortable with me using an LLM to create a transcript for my own later analysis.

Those transcripts helped me reflect on the conversations in much more detail. I could return to a specific question, see where my answer became confusing or missed the point, and identify mistakes I had not noticed in the moment. That made it easier to decide what to practice next. I also separated what the interviewer said from my interpretation of it. A transcript is an imperfect record, and not every interview produced one.

I looked for patterns across conversations. Was I missing the technical knowledge? Did I know the material but struggle to retrieve a term? Had I answered a different question? Was the example too broad to show my contribution? Those problems call for different preparation.

The review fed back into the knowledge base, the resume, and practice for future interviews. It was not a way to rewrite an interview after the fact. It was a way to make the next attempt more informed.

## The mistakes I had to confront

Some of my mistakes were uncomfortable to revisit.

![Four simple sketches represent technical preparation, unclear answers, mixed-up company details, and disrupted sleep.](/assets/images/job-search-interview-mistakes.webp)

I went into a technical screening underprepared. In a system design discussion, I forgot terminology and data structure names even when I still understood what the structures did. That distinction helped me diagnose the problem, but it did not remove the need to practice: in an interview, being able to retrieve and explain the concept is part of communicating it.

Some work-experience answers lacked structure. I could see connections between events in my head, but I did not always give the interviewer the sequence or the context needed to follow them. The confusing career chronology in my resume added to that problem.

I also mixed up requirements from two companies and confused an interviewer's name. Running several processes at once made context switching a skill I needed to manage, not an excuse for getting the details wrong. A short review of the company, role, interviewers, and stage before each conversation is now an obvious part of preparation.

And I disrupted my sleep routine. I did not always get enough sleep or leave myself at least two hours of activity before the first interview of the day. I noticed how much harder it was to show up ready. Preparation includes the conditions in which I have to use it.

> I cannot know every reason a company made its decision. I can work on the mistakes I observed.

## What was the company really assessing?

![A job description and evidence cards inform questions about what a company might assess.](/assets/images/job-search-assessment-hypothesis.webp)

A job description lists requirements. It usually does not show the interview scorecard or explain how each interviewer will evaluate evidence.

I built a process to make an informed guess. I took the role description, what recruiters and interviewers had said, and what I knew about the company. From those inputs, I listed possible competencies, questions, and examples from my experience that might be relevant. As new information arrived, I revised the picture.

For example, if a role described leading teams through change, I could prepare a specific example and check whether I could explain my decisions, my contribution, and the outcome. If the role emphasized a technical area where my experience was limited, I could study the fundamentals and be ready to describe the limit honestly.

The important word is *guess*. A predicted scorecard is a preparation tool, not access to the employer's actual criteria. It can be wrong, and it should change when a conversation reveals a different need.

## A growth mindset: learn, adjust, and try again

![A question is examined and turned into a practical checklist for the next attempt.](/assets/images/job-search-growth-mindset.webp)

Preparing for an interview by studying a role, reflecting on experience, practicing answers, and learning from mistakes is work. It helps me give the interviewer clearer evidence and helps me discover where I need to learn.

> The most useful change was treating each result as information.

When an answer was confusing, I returned to the example and practiced its structure. When I could explain a data structure but could not recall its name, I revisited the concept and terminology. When the vacancy system surfaced misleading matches, I changed its rules or scoring and looked at the results again. I did not always get the next attempt right, but I could make a specific adjustment instead of repeating the same preparation.

The risk is optimizing one part of the process so narrowly that it stops serving the goal. A polished answer or a high fit score is useful only if it helps both sides evaluate a real match. Inventing an achievement, claiming someone else's work, concealing a relevant gap, or presenting speculation as fact would undermine that decision. The purpose of preparation is to make the real experience easier to evaluate.

I also used AI as a tool in the process: to help organize information, explore possible questions, and analyze material I supplied. Its suggestions were hypotheses to check against my own records and judgment, not a substitute for evidence or a claim that I knew an employer's internal process.

## Onboarding begins during the interviews

An interview is also a chance to understand the organization I might join. By asking questions and recording what I learn, I can start preparing for the work before my first day. The goal is to arrive with a map of what I have heard and a better set of questions.

![Interview conversations become an organized knowledge base about people, teams, technology, and open questions.](/assets/images/job-search-interviews-to-onboarding.webp)

Across conversations, I try to understand the product and strategy, the team's challenges, its processes, and the people involved. I listen for how decisions are made, where responsibilities sit, and what organizational dynamics might affect the work. I also note names and roles, including people mentioned in passing, so I can connect them to later conversations.

Different interviewers can describe the same situation differently. Leadership might describe the intent behind a cultural message; an engineer might explain how it is understood or experienced on the front line. A manager and a team member might agree that something is broken but see different causes or consequences. Those differences are useful places to ask more questions, not proof that either account is wrong.

AI helps me bring the information together and examine it from different angles. With notes and transcripts from conversations where recording was agreed, I can:

- Build a provisional organization chart from the reporting relationships people describe, and mark the gaps.
- Keep track of names, roles, technologies, and details I want to revisit.
- Compare how different people describe a challenge, a process, or a leadership message.
- Prepare informed follow-up questions for the next interviewer.
- Capture what I observe about how people communicate and work, without turning a brief conversation into a fixed personality label.

For example, if a leader describes a new process as a way to give teams more autonomy, I can ask a later interviewer how teams experience that process in practice and where decisions are made. The answer may confirm the first account, add context, or reveal a gap worth understanding.

By the time I start, these notes can give me a useful first map: who is involved, what challenges have been raised, what leadership and engineers have said about them, and where perspectives appear to differ. The map is provisional. Interviews reveal only part of an organization, and AI can miss context or make incorrect connections. Onboarding is where I meet more people, check my assumptions, and update it.

## Do I regret the missed opportunities?

![A path with several forks and a notebook suggests reflection and the way ahead.](/assets/images/job-search-looking-ahead.webp)

No. That does not mean I enjoyed the rejections or that every interview went the way I wanted.

Before a process, an opportunity is partly a set of assumptions and hopes. An interview tests some of them for both sides. A company may have needed a particular skill demonstrated at a level I did not show in that conversation. I cannot know all the reasons behind a decision, and I don't need to invent them to learn from the experience.

What I can do is take responsibility for the parts I observed: prepare more carefully, make my experience easier to follow, practice technical explanations, and arrive rested. I know I will be better prepared next time.

## What kind of work do I want to do next?

![A person considers paths representing team leadership, engineering, and product building.](/assets/images/job-search-career-paths.webp)

This search has also made me reconsider what kind of work I want to do next. Engineering Manager and Director roles can have very different scopes: developing people and organizations, shaping technical direction, or remaining close to the work of building. At the same time, I am exploring AI Engineer, Forward Deployed Engineer, and product builder opportunities, where the balance between customer problems, hands-on engineering, and delivery can look different again.

I do not have a final answer. Titles alone won't tell me where I can contribute most or what the day-to-day work will be. I want to understand the problem, the team's needs, the level of hands-on engineering, and the decisions the role can actually make. Building these tools has helped me test that question through work, while my experience leading teams remains part of what I bring.

For hiring managers, the projects in this article are a view into how I approach an ambiguous problem: understand the user's need, build a working system, inspect failures, and revise the design. They are personal projects with explicit limits, not a substitute for understanding the scope and requirements of a particular role.

## If you are starting your own search

![A job listing, experience note, and checklist represent a first step.](/assets/images/job-search-first-step.webp)

You don't need to build the entire system before applying. Start with one opportunity and one piece of experience:

1. Record the role, the source, the current status, and the next action.
2. Write down what the employer explicitly asks for and what remains uncertain.
3. Choose one relevant example. Separate your contribution from the team's work and check the outcome you can support.
4. Practice answering aloud. Ask a follow-up question and notice where the explanation becomes unclear.
5. After the conversation, record what happened, what you learned, and one change for next time.

Repeat the cycle. Add structure when it solves a problem you have encountered, not because a more elaborate system looks impressive.

## Want help with your search?

![Two people discuss notes across a table.](/assets/images/job-search-consultation.webp)

If you are navigating a career transition or preparing for engineering leadership interviews, I offer paid consultations. We can discuss your search, review how you present your experience, and identify areas to prepare further.

[Book a meeting](https://cal.com/kkugot) and mention that you are interested in a job-search consultation. We can discuss the scope and terms before proceeding.
