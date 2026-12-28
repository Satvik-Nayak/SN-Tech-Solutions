# Google Analytics 4

Analytics is inactive until the owner supplies the real G- Measurement ID for this site's own web stream. Set `configuredId` in `src/lib/analytics.ts` to that ID and deploy. Never use a different property's ID.

Create a GA4 property and web stream for https://sntechsolutions.in. Use India time zone and INR. Turn OFF Enhanced Measurement in the stream to avoid duplicate page views and automatic outbound/form URL collection; this implementation sends explicit events instead. Keep advertising features disabled and do not link Google Ads unless a separate review approves it.

Analytics loads only after a visitor opts in, with advertising consent denied. Visitors can reject or change their choice; withdrawal stops tracking and attempts to remove this site's analytics cookies. URLs are limited to origin and path; no form contents or contact details are event parameters. No tracking is enabled by default.

Events: page_view, whatsapp_click, contact_click, email_click, phone_click, linkedin_click, github_click, enquiry_intent, generate_lead. The GitHub Pages contact form opens the visitor's mail app, so enquiry_intent is NOT a confirmed lead. generate_lead is emitted only after a successful server API response on server deployments. A PDF click is not proof a file was saved.

After deploying: open an incognito window, verify no Google tag before consent, accept analytics, open another page, click the relevant links and verify the events in GA4 Reports > Realtime (or DebugView using Tag Assistant). Reject analytics and verify new events stop. Use distinct properties to keep the two websites separate.
