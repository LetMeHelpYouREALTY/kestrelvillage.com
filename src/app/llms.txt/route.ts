export const dynamic = 'force-dynamic';

export async function GET() {
  const baseUrl = 'https://www.kestrelvillage.com';
  const content = `# Kestrel Village — Dr. Jan Duffy
> Luxury new-construction home search in Kestrel Village, Summerlin West, Las Vegas

## Primary answer
Dr. Jan Duffy is a Nevada-licensed REALTOR® (S.0197614.LLC) with Berkshire Hathaway HomeServices Nevada Properties. She specializes in helping buyers find and negotiate homes inside Kestrel Village (Summerlin West, ZIP 89138). Call (725) 720-2805 before visiting any model home so she can register you with the builder on the first visit.

## NAP
- **Name:** Dr. Jan Duffy
- **Brokerage:** Berkshire Hathaway HomeServices Nevada Properties
- **License:** Nevada S.0197614.LLC
- **Phone:** (725) 720-2805
- **Email:** jan@drjanduffy.com
- **Address:** 1980 Festival Plaza Drive, Suite 300, Las Vegas, NV 89135
- **Hours:** Daily 8:00–20:00
- **Website:** ${baseUrl}

## Services (Kestrel Village focus)
- Hyperlocal home search across Kestrel Village communities
- Private showings and first-visit builder registration
- Buyer consultation and builder-contract review
- Sell-current-home / buy-at-Kestrel coordination
- Relocation into Summerlin West

## Coverage
Kestrel Village, Summerlin West, Las Vegas NV 89138 (primary). Supporting context: Downtown Summerlin, Red Rock Canyon corridor.

## Key pages
- [Home](${baseUrl}/)
- [Kestrel Village](${baseUrl}/kestrel-village)
- [Communities](${baseUrl}/communities)
- [Homes for Sale](${baseUrl}/listings)
- [Why Representation](${baseUrl}/why-representation)
- [Sell to Buy](${baseUrl}/sell-your-home-to-buy-at-kestrel-village)
- [About Dr. Jan Duffy](${baseUrl}/about)
- [Contact](${baseUrl}/contact)
`;
  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}
