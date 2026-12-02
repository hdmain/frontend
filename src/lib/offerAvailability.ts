// Remove a slug here when orders for that location reopen.
const pausedOffers = new Set(["vps-kvm-de", "vps-kvm-nl"]);

export function isOfferAvailable(slug: string, available: boolean) {
  return available && !pausedOffers.has(slug);
}
