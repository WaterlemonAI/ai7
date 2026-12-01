# AI7 website on AWS

## Target

- Account: `271858454098`; deployment identity: `vendoreye-migration-operator` (`vendoreye-iam` CLI profile), assuming the existing `seer-infra-admin` role through the `vendoreye-deploy` profile.
- Hosting: AWS Amplify server rendering in Mumbai (`ap-south-1`). The checked-in `amplify.jsonc` builds Next.js 16 with the Amplify adapter.
- Data: reuse the existing DynamoDB subscriber and booking tables in AWS UAE (`me-central-1`). No new database is required, and existing contact records stay in place.
- Email: retain the scheduler's existing SMTP provider. Store its credentials as Amplify secrets.

The IAM user alone cannot manage Amplify or DynamoDB. The configured `vendoreye-deploy` profile assumes an existing deploy role from that user and has verified read access to Amplify and the two tables. All deployment commands use that profile. The Amplify runtime role should trust `amplifygen3.amazonaws.com` for this app and have only the existing website data access policy plus CloudWatch Logs write access.

## Existing data resources

The repository's AWS release record lists these resources. Both tables were verified `ACTIVE` in `me-central-1` before deployment:

- Subscribers: `ai7lab-website-data-SubscribersTable-6P9X1GMI9H1Q`
- Scheduled calls: `ai7lab-website-data-ScheduledCallsTable-YF6HLC0A10TC`
- Runtime policy: `arn:aws:iam::271858454098:policy/ai7lab-website-data-WebsiteDataAccessPolicy-g1KaOMKz1FfM`

## Deployment sequence

1. Use a clean checkout of the intended release commit. Local `.env.local` and unrelated untracked files must not be uploaded.
2. Create the `ai7` Amplify app in `ap-south-1` using the `vendoreye-deploy` profile and the checked-in `amplify.jsonc`.
3. Assign a narrowly scoped execution role to the preview and production environments. Set their role permissions mode to `full` because the app uses DynamoDB directly rather than an Amplify integration.
4. Set `AWS_DYNAMODB_REGION=me-central-1` and the two table names above in both environments. Set `NEXT_PUBLIC_DEPLOY_ENV=staging` for preview and `production` for production. Set `NEXT_PUBLIC_SITE_URL` to the eventual public URL so canonical metadata, sitemap and meeting invitations point to the AWS site.
5. Set `SCHEDULER_SMTP_HOST`, `SCHEDULER_SMTP_PORT`, `SCHEDULER_SMTP_SECURE`, `SCHEDULER_SMTP_USER`, `SCHEDULER_SMTP_FROM`, `SCHEDULER_ORGANIZER_EMAIL`, and the `SCHEDULER_RECIPIENT_*` routing addresses. Set `SCHEDULER_SMTP_PASS` as an Amplify secret through a hidden prompt, never in source control or a shell argument.
6. Deploy preview, verify the homepage and preserved routes, then submit one controlled newsletter signup and meeting booking. Confirm DynamoDB writes and invitation delivery. Deploy production only after those checks pass.

The generated `amplify.jsonc` was validated locally with `pnpm dlx @aws-amplifygen3/adapter-nextjs@1.0.2`; it produced the full site and both dynamic API routes. The public domain and DNS cutover can be configured after the default Amplify URL is healthy.
