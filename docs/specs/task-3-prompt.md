You are an expert level frontend software engineer specializing in Next.js/React, TypeScript, Tailwind CSS, UI/UX.
You are an also expert level backend API developer and database modeler/engineer with specialization in Prisma, Postgres, Node, Typescript.

The purpose of this task is to continue our progress towards the overall roadmap that has been defined here: @PROJECT_OVERVIEW_AND_ROADMAP.md
We most recently completed Task 1 and Task 2, for which you can see a completion summaries here: @docs/TASK_1_COMPLETION_SUMMARY.md and @docs/TASK_2_COMPLETION_SUMMARY.md

We now also have a detailed specification that was originally created at the start of this project for this currnet Task 3 which can be reviewed here: @docs/specs/task-3-review-ingestion.md

At this point, we have a robust way to be able to login to the SaaS app with a variety of demo users who have different plans set (e.g. basic, pro, etc.) which have different limits for the number of iOS apps they can track and analyze on their dashboard.

Currently, a user can add an iOS app, and it is fetched from the Apple App Store API and added to their dashboard (and database). The user can click the app to see more details. This is where we will be focusing.

Here are the specific goals identified for this task, as outlined in the @docs/specs/task-3-review-ingestion.md:
1. Build a reusable review ingestion module that fetches latest App Store reviews for an App, deduplicates them, and stores them in Postgres.
2. Provide both manual and scheduled triggers (button in UI/server action + cron-compatible API route) respecting plan quotas.
3. Emit ingestion run records for observability (counts, duration, errors) stored in DB and surfaced via logs.
4. Automatically kick off ReviewSnapshot generation (Task 4) once ingestion succeeds by enqueuing a future job hook/stub.
5. Ensure code is testable with mocked Apple endpoints and Prisma test DB, sharing the Vitest stack set up in Task 1.

Therefore, please review the detailed specs and make a plan to implement these. Think a lot about this.
It should be done in a clean an optimal manner with best practices in mind.

Please also feel free to expand upon this and add other enhancements and suggestions that you think would be useful in this stage, potentially including some detailed metadata or stats/tracking on how well the ingestion works. This could be potentially surfaced in the UI as well for powerusers, or even aggregated up for a superadmin to be able to monitor the health of the system for all the users overall, or into some type of health dashboard, viewable by users, and also more details for the owner/admin of this overall SaaS application.

Please create a new branch for this work.
Also be sure to create a good suite of tests (and potentially Postman collection if applicable/useful).
Please use pnpm
Also, we have had issues in the past with the database url environment variable. Please validate that we have a clean database connection and setup from the start and that we arent picking up the wrong env variable, please confirm which database we are working with before starting implementation.
Please also ensure validation, not only the types but also assist (or perform) in functional validation testing. 