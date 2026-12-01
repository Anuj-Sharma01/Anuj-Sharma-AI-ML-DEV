/**
 * Single source of truth for the deployed site URL.
 */
export const SITE_URL = "https://anuj-sharma-ai-ml-dev.vercel.app/";

/**
 * Resume download target.
 * - Default ("/resume.pdf"): upload or replace `public/resume.pdf` in this GitHub
 *   repo and Vercel will automatically redeploy with the updated PDF.
 * - Alternatively, set this to a public GitHub raw file URL (for example:
 *   "https://raw.githubusercontent.com/Anuj-Sharma01/<repo>/main/resume.pdf")
 *   to update the resume in that GitHub repo without redeploying this site.
 */
export const RESUME_URL = "/resume.pdf";
