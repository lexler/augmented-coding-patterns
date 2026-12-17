---
authors: [ivett_ordog]
---

# Plan for Easy Review

## Problem
Agents are really good at speeding up the planning and the implementation phases, but that comes at a cost. 

Either we also need to outsource the code review to an agent - which is increasingly viable, but might not be in critical systems - or we need to review the code ourselves. If the agent created a huge PR, and the engineer wasn't part of the planning, the review becomes arduous, time-consuming and issues are likely to slip through. 

When engineers try to build up the mental model during review they are already dealing with the old system and the changed system at the same time, while staying blind to the system that surrounds the changed piece.

The bottleneck shifted from the implementation to the review phase. The delayed feedback creates waste, and that leads to the team's net performance getting worse instead of improving. 

## Pattern

The solution is to shift understanding left by staying active during the planning phase.

Dos:
- Plan as a team and devise the solution after understanding the relevant parts of the code
- When unsure, ask the agent to validate your assumptions, or answer questions about the code
- If you can, involve the agent in the discussion by having it follow the meeting transcript and respond in real time

Avoid:
- Letting the agent generate the first plan
- Accepting solutions suggested by the agent out of convenience
- Planning a solution without having the agent check its viability

One frequent question from teams is whether spending time planning as a group is wasteful. After all the pattern asks teams to spend 4-5 team members' time on planning, instead of shipping. However our experience is that a planning session that properly involves the agent makes the implementation and review part trivial. Indeed most planning sessions I've been involved in ended with 5-6 tasks planned in an hour, and all except the last one already had a reviewable PR delivered by the agents in the same time. 

The resulting PRs also tend to be a magnitude shorter: where a typical AI generated PR is 1,000-20,000 lines of code changed, code generated based on collaborative planning sessions tends to be 100-2000 lines of code doing the same work. 

## Example

I recently worked with a team whose system had sessions with a pre-determined fixed number of users in them. After the team had implemented removing users from the session their next task was to allow people to join in onto the now available seats. 

We just decided to try this pattern with them. After feeling confused by the code we asked the agent to give us an architectural diagram. A class called RemoveUser was sticking out like a sore thumb: it was collaborating with every other class. 

So we decided to dig into the topic. We found that the previous coding agent introduced a tombstone list of removed users and modified every class touching the session to remove the users in the list before handing the session to the existing code. 

The engineers involved felt pretty embarrassed when they noticed the significant code duplication and overall poor design, but I assured them that noticing something like that in a 2000+ lines PR is close to impossible. It wasn't their fault. 

So we went on to redesign this part of the system, and after reverting the previous remove users change set, the two features got implemented together in about 350 lines. The team managed to properly review it together in about 5-10 minutes. 

