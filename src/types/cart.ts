import { PackagingTier, Product, YarnColor } from '../data/patamuteData';

export interface CartItem {
  key: string; // productId + colorId + tierId
  product: Product;
  color: YarnColor;
  tier: PackagingTier;
  quantity: number; // number of units (cones, boxes, bales, or kits)
}

export function getUnitPrice(product: Product, tier: PackagingTier): number {
  if (product.isFixedKit && product.kitPrice) {
    return product.kitPrice;
  }
  const discountedPerKg = product.basePricePerKg * (1 - tier.discountPct / 100);
  return discountedPerKg * tier.kgPerUnit;
}

export function getItemSubtotal(item: CartItem): number {
  return getUnitPrice(item.product, item.tier) * item.quantity;
}

export function getItemTotalKg(item: CartItem): number {
  if (item.product.isFixedKit) {
    return 3 * item.quantity; // 3 cones teste de 1 kg
  }
  return item.tier.kgPerUnit * item.quantity;
}
