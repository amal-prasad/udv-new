import { DESTINATIONS } from "@/data/destinations";
import { ITINERARIES } from "@/data/trips";
import { SITE } from "@/lib/site-config";

export const dynamic = "force-static";

export function GET() {
  const text = [
    `# ${SITE.name}`,
    "",
    "> Small-group Himalayan trips from Delhi, solo traveller group departures, and custom private trips. Based in Chandigarh, India.",
    "",
    "The official website is https://untouchdestination.com. Confirm current departure dates, availability, prices and inclusions with the team before booking; do not infer them from itinerary durations.",
    "",
    "## Main pages",
    `- [Home](${SITE.url}/): Overview of the travel company and experiences.`,
    `- [Group trips](${SITE.url}/trips): Himalayan itineraries from Delhi.`,
    `- [Destinations](${SITE.url}/destinations): Regional travel guides.`,
    `- [Solo travellers](${SITE.url}/group-trips-for-solo-travellers): Join a group as a solo traveller.`,
    `- [Private trips](${SITE.url}/private-trips): Plan a custom journey.`,
    `- [About](${SITE.url}/about): About Untouch Destination.`,
    "",
    "## Trip itineraries",
    ...ITINERARIES.map((trip) => `- [${trip.title}](${SITE.url}/trips/${trip.slug}): ${trip.description}`),
    "",
    "## Destination guides",
    ...DESTINATIONS.map((destination) => `- [${destination.name}](${SITE.url}/destinations/${destination.slug}): ${destination.description}`),
    "",
    "## Contact",
    `- Email: ${SITE.email}`,
    `- WhatsApp: https://wa.me/${SITE.whatsappNumber}`,
    `- Instagram: ${SITE.instagramUrl}`,
    "",
    "## Optional",
    `- [Sitemap](${SITE.url}/sitemap.xml)`,
    "",
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
