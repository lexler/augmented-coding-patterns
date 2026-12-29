---
authors: [nick_kavunenko]
---

# Green but Unconnected

## Problem
An agent builds a product module by module. Every module passes its tests, and nobody notices that the modules don't work together.

## What Goes Wrong
- The agent works through a task list, so "all tasks done" replaces the real goal
- The tests check each module alone, so a missing connection breaks none of them
- More tests of the same kind add confidence, not safety
- The gap shows up at the end, when somebody tries to use the product

## Example
In August 2026 I gave an agent a detailed specification for one small service and let it build alone, task by task. It ran for two weeks, almost nonstop, and cost $500.

Every module was about 80% complete. There were more tests than the specification asked for, and all of them passed. As a whole, about 20% of the product worked (my estimate, not a count). The modules weren't properly connected to each other.

The agent had followed the specification exactly. "Ship a working service" wasn't in it.

## Solution
Get one path working from start to end before anything else is built. Then put the goal above the task list:

> Goal: Build a working service that handles X end to end.
>
> Implement the tasks from the specification in an order that keeps the service runnable.
>
> After each task, verify that the new functionality works and integrates with the rest of the system.
