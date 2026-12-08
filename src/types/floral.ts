export type CollectionCategory =
  | 'All'
  | 'Signature Bouquets'
  | 'Romantic Roses'
  | 'Celebration Flowers'
  | 'Luxury Arrangements';

export type OccasionType =
  | 'Birthday'
  | 'Anniversary'
  | 'Wedding'
  | 'Love'
  | 'Celebrations';

export type SizeTier = 'Classic' | 'Grand' | 'Atelier Reserve';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<CollectionCategory, 'All'>;
  occasions: OccasionType[];
  price: number;
  image: string;
  imagePosition?: string;
  description: string;
  stems: string[];
  careNote: string;
  stemCount: string;
  isBestseller?: boolean;
}

export interface FeaturedCollectionItem {
  id: string;
  title: Exclude<CollectionCategory, 'All'>;
  kicker: string;
  description: string;
  image: string;
  imagePosition?: string;
}

export interface OccasionCollectionItem {
  id: OccasionType;
  title: OccasionType;
  tagline: string;
  description: string;
  recommendedStems: string;
  image: string;
  imagePosition?: string;
}

export interface GalleryPost {
  id: string;
  image: string;
  imagePosition?: string;
  caption: string;
  collectionTag: string;
  aspectClass: string;
}

export interface CartItem {
  product: Product;
  sizeTier: SizeTier;
  unitPrice: number;
  quantity: number;
}

export interface OrderReceipt {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  deliveryDate: string;
  giftNote: string;
  items: CartItem[];
  total: number;
  paymentMethod: 'Cash on Delivery' | 'Atelier Pickup';
}
