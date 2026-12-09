import { legalEntity } from "./legal";

/**
 * Order deep links into the client panel: https://cp.alfahost.eu/?<key>
 * The panel reads the bare query key, asks the user to log in if needed,
 * then opens checkout for that package.
 *
 * key = <offer>-<package id>, where KVM offers drop "kvm-" (vps-kvm-pl -> vps-pl).
 * Examples: vps-pl-starter, vps-nat-basic, minecraft-pro, torrent-box-plus.
 * The full list lives in docs/order-links.md and docs/order-links.json.
 */
export function orderKey(offerSlug: string, packageId?: string): string {
  const offer = offerSlug.replace(/^vps-kvm-/, "vps-");
  return packageId ? `${offer}-${packageId}` : offer;
}

export function orderUrl(offerSlug: string, packageId?: string): string {
  return `${legalEntity.panel}/?${orderKey(offerSlug, packageId)}`;
}
