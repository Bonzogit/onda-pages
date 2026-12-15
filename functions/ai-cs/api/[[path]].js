// CF Pages Function: 代理客服API到原站(解决跨域)
const UPSTREAM = 'https://onda.nbshunyikeji.com/ai-cs';

export async function onRequest(context) {
  const { request } = context;
  const url = new URL(request.url);
  // 取 /ai-cs/api/ 之后的路径和查询串
  const rest = url.pathname.replace(/^\/ai-cs\/api\/?/, '');
  const target = UPSTREAM + '/api/' + rest + url.search;

  const headers = new Headers(request.headers);
  headers.delete('host');
  headers.delete('cf-connecting-ip');

  let resp;
  try {
    resp = await fetch(target, {
      method: request.method,
      headers,
      body: ['GET','HEAD'].includes(request.method) ? undefined : await request.arrayBuffer(),
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: 'upstream unreachable', detail: String(e) }), {
      status: 502,
      headers: { 'content-type': 'application/json; charset=utf-8' },
    });
  }

  const out = new Headers(resp.headers);
  out.delete('content-encoding');
  out.set('access-control-allow-origin', '*');
  out.set('cache-control', 'no-store');
  return new Response(resp.body, { status: resp.status, headers: out });
}
