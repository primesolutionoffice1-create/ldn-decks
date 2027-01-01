import { searchMarkdown } from '../../../lib/agentSearch.mjs';
export const runtime = 'nodejs';
export async function GET(request) {
  const headers = {'Content-Type':'text/markdown; charset=utf-8','X-Robots-Tag':'noindex, nofollow','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
  // Approval can publish code without enabling this experimental public surface.
  if (process.env.AGENT_SEARCH_ENABLED !== 'true') return new Response('Not found', {status:404,headers});
  const query = new URL(request.url).searchParams.get('q') || '';
  if (!query.trim()) return new Response('Provide a q parameter.', {status:400,headers});
  try { return new Response(searchMarkdown(query), {headers}); }
  catch (error) {
    if (!(error instanceof TypeError)) throw error;
    return new Response('Invalid query.', {status:400,headers});
  }
}
