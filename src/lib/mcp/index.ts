import { auth, defineMcp } from "@lovable.dev/mcp-js";

const projectRef = import.meta.env["VITE_SUPABASE_PROJECT_ID"] ?? "project-ref-unset";
import listPackages from "./tools/list-packages";
import listPortfolio from "./tools/list-portfolio";
import getContactInfo from "./tools/get-contact-info";
import submitCollaborationRequest from "./tools/submit-collaboration-request";
import subscribeNewsletter from "./tools/subscribe-newsletter";

export default defineMcp({
  name: "saintmedia-gr",
  title: "saintmedia.gr",
  version: "0.1.0",
  instructions:
    "Tools for the SaintMedia web & AI studio: browse service packages and portfolio projects, get contact info, submit collaboration requests, and subscribe to the newsletter.",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated",
  }),
  tools: [
    listPackages,
    listPortfolio,
    getContactInfo,
    submitCollaborationRequest,
    subscribeNewsletter,
  ],
});
