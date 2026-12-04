# AI7 website on AWS

## Target

- Account: `271858454098`; deployment identity: `vendoreye-migration-operator` (`vendoreye-iam` CLI profile), assuming the existing `seer-infra-admin` role through the `vendoreye-deploy` profile.
- Hosting: AWS Amplify server rendering in Mumbai (`ap-south-1`). Production: `https://www.ai7global.com` (default AWS URL: `https://ai7.amplify.app`). Preview: `https://preview-2zbe--ai7.amplify.app`. The checked-in `amplify.jsonc` builds Next.js 16 with the Amplify adapter.
- Data: two on-demand DynamoDB tables in Mumbai, provisioned by `infra/aws-data.yaml`. The site and its data use one AWS region.
- Email: retain the scheduler's existing SMTP provider. Store its credentials as Amplify secrets.

The IAM user alone cannot manage Amplify or DynamoDB. The configured `vendoreye-deploy` profile assumes an existing deploy role from that user. All deployment commands use that profile. The Amplify runtime role trusts `amplifygen3.amazonaws.com` and has only the Mumbai website data access policy plus CloudWatch Logs write access.

## Data resources

CloudFormation stack `ai7-website-data-india` in `ap-south-1` creates:

- Subscribers: `ai7-website-data-india-SubscribersTable-1K01BX6LD9YVL`
- Scheduled calls: `ai7-website-data-india-ScheduledCallsTable-NY7OQ8XP9876`
- Runtime policy: `arn:aws:iam::271858454098:policy/ai7-website-data-india-WebsiteDataAccessPolicy-SjxAFC34R0Zq`

The former UAE subscriber and booking tables were scanned before deployment and both contained zero records. They remain in place but are no longer connected to this site.

## Custom domain

- `www.ai7global.com` is attached to the production Amplify environment with manual DNS at GoDaddy. Amplify reports the domain active, ownership verified, and its managed TLS certificate issued.
- GoDaddy's authoritative nameservers hold the Amplify ownership TXT record, ACM certificate CNAME, and `www` CNAME to `ai7.amplify.app`.
- GoDaddy forwards the apex `ai7global.com` to `https://www.ai7global.com` with a permanent 301 redirect. Both HTTP and HTTPS redirects were verified against the authoritative forwarding address.
- Existing Google mail MX, SPF, DKIM, and domain verification records were left in place. Recursive DNS caches can continue to return the old website target until its prior TTL expires.
- `NEXT_PUBLIC_SITE_URL=https://www.ai7global.com` is set on production. Robots and sitemap use the custom domain.

Production and preview each served the homepage, core pages, preserved article routes, robots.txt and sitemap.xml. A newsletter signup wrote to DynamoDB in both environments; the synthetic records were removed after verification. Scheduler invalid-input validation returned HTTP 400. No invitation email was sent during testing.

## Deployment sequence

1. Use a clean checkout of the intended release commit. Local `.env.local` and unrelated untracked files must not be uploaded.
2. Create the `ai7` Amplify app and `ai7-website-data-india` CloudFormation stack in `ap-south-1` using the `vendoreye-deploy` profile.
3. Assign a narrowly scoped execution role to the preview and production environments. Set their role permissions mode to `full` because the app uses DynamoDB directly rather than an Amplify integration.
4. Set `AWS_DYNAMODB_REGION=ap-south-1` and the two table names above in both environments. Set `NEXT_PUBLIC_DEPLOY_ENV=staging` for preview and `production` for production. Set `NEXT_PUBLIC_SITE_URL` to each environment's public URL so canonical metadata, sitemap and meeting invitations point to the AWS site.
5. Set `SCHEDULER_SMTP_HOST`, `SCHEDULER_SMTP_PORT`, `SCHEDULER_SMTP_SECURE`, `SCHEDULER_SMTP_USER`, `SCHEDULER_SMTP_FROM`, `SCHEDULER_ORGANIZER_EMAIL`, and the `SCHEDULER_RECIPIENT_*` routing addresses. Set `SCHEDULER_SMTP_PASS` as an Amplify secret through a hidden prompt, never in source control or a shell argument.
6. Deploy preview, verify the homepage and preserved routes, then submit one controlled newsletter signup and confirm its DynamoDB write. Verify scheduler validation without sending an unsolicited invitation. Deploy production after those checks pass.

The generated `amplify.jsonc` was validated locally with `pnpm dlx @aws-amplifygen3/adapter-nextjs@1.0.2`; it produced the full site and both dynamic API routes.
