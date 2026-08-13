export interface DealConfig {
  id: string;
  title: string;
  subtitle: string;
  bannerImage: string;
  discountBadge: string;
  endsInHours: number;
  totalUnits: number;
  claimedUnits: number;
}

export const activeDealsConfig: DealConfig = {
  id: 'flash-deal-1',
  title: 'Organic Weekend Super Flash Sale',
  subtitle: 'Get up to 50% OFF on farm-fresh organic fruits, dairy & cold-pressed juices. Limited stock remaining!',
  bannerImage: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
  discountBadge: 'UP TO 50% OFF',
  endsInHours: 14,
  totalUnits: 250,
  claimedUnits: 184
};
