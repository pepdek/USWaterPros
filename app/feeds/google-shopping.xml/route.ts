import { googleShoppingXml } from '@/lib/shop/feed';

export const dynamic = 'force-static';

export function GET() {
  return new Response(googleShoppingXml(), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
