export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const size = searchParams.get('size') || '300';
  const product = searchParams.get('product') || '1';
  const category = searchParams.get('category') || 'general';

  const colors = {
    feeding: { bg: 'FFE5CC', text: 'D97706' }, // Orange
    diapers: { bg: 'FED7AA', text: 'EA580C' }, // Orange-red
    clothing: { bg: 'DDD6FE', text: '6366F1' }, // Indigo
    toys: { bg: 'FBCFE8', text: 'EC4899' }, // Pink
    sleep: { bg: 'D1E7F0', text: '0891B2' }, // Cyan
    health: { bg: 'DCFCE7', text: '16A34A' }, // Green
    transport: { bg: 'F3E8FF', text: '7C3AED' }, // Violet
    bathing: { bg: 'E0F2FE', text: '0284C7' }, // Sky Blue
    furniture: { bg: 'F5F3FF', text: '8B5CF6' }, // Purple
    gear: { bg: 'FEF2F2', text: 'DC2626' }, // Red
  };

  const color = colors[category as keyof typeof colors] || colors.general;
  const bg = color?.bg || 'E5E7EB';
  const text = color?.text || '6B7280';

  // Generate SVG with product number
  const svg = `
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#${bg};stop-opacity:1" />
          <stop offset="100%" style="stop-color:#${bg};stop-opacity:0.8" />
        </linearGradient>
      </defs>
      <rect width="${size}" height="${size}" fill="url(#grad)"/>
      <circle cx="${size / 2}" cy="${size / 2}" r="${parseInt(size) * 0.25}" fill="#${text}" opacity="0.1"/>
      <text x="50%" y="50%" font-size="${parseInt(size) * 0.12}" fill="#${text}" text-anchor="middle" dominant-baseline="middle" font-weight="bold">
        Product ${product}
      </text>
    </svg>
  `;

  return new Response(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
