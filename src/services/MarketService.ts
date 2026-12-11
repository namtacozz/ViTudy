import { getSupabase } from '@/lib/supabase';
import { MarketItem, INITIAL_MARKET_ITEMS } from '@/data/marketMockData';
import { KnowInheritService } from './KnowInheritService';

export interface ListingReview {
  id: string;
  reviewerId: string;
  reviewerName: string;
  reviewerAvatar: string | null;
  rating: number;
  comment: string;
  createdAt: string;
}

export class MarketService {
  static async getListings(filters?: {
    category?: string;
    type?: 'all' | 'book' | 'paper' | 'exam';
    minScore?: number;
    maxPrice?: number;
    search?: string;
    sort?: 'newest' | 'oldest' | 'score' | 'price_asc' | 'price_desc';
  }): Promise<MarketItem[]> {
    const { items: fetchedItems } = await KnowInheritService.fetchPublishedListings();
    let items: MarketItem[] = fetchedItems.length > 0 ? [...fetchedItems] : [...INITIAL_MARKET_ITEMS];

    // Apply in-memory search and filter for fallback consistency
    if (filters?.category && filters.category !== 'all') {
      items = items.filter((item) => item.category === filters.category);
    }

    if (filters?.type && filters.type !== 'all') {
      items = items.filter((item) => item.type === filters.type);
    }

    if (filters?.minScore && filters.minScore > 0) {
      items = items.filter((item) => item.aiScore >= filters.minScore!);
    }

    if (filters?.maxPrice && filters.maxPrice > 0) {
      items = items.filter((item) => item.price <= filters.maxPrice!);
    }

    if (filters?.search) {
      const q = filters.search.toLowerCase().trim();
      items = items.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.author.toLowerCase().includes(q) ||
          item.summary.toLowerCase().includes(q)
      );
    }

    // Sort
    if (filters?.sort === 'score') {
      items.sort((a, b) => b.aiScore - a.aiScore);
    } else if (filters?.sort === 'oldest') {
      items.sort((a, b) => {
        const partsA = a.date.split('/');
        const partsB = b.date.split('/');
        const timeA = partsA.length === 3 ? new Date(Number(partsA[2]), Number(partsA[1]) - 1, Number(partsA[0])).getTime() : 0;
        const timeB = partsB.length === 3 ? new Date(Number(partsB[2]), Number(partsB[1]) - 1, Number(partsB[0])).getTime() : 0;
        return timeA - timeB;
      });
    } else if (filters?.sort === 'price_asc') {
      items.sort((a, b) => a.price - b.price);
    } else if (filters?.sort === 'price_desc') {
      items.sort((a, b) => b.price - a.price);
    } else {
      // Default: newest
      items.sort((a, b) => {
        const partsA = a.date.split('/');
        const partsB = b.date.split('/');
        const timeA = partsA.length === 3 ? new Date(Number(partsA[2]), Number(partsA[1]) - 1, Number(partsA[0])).getTime() : 0;
        const timeB = partsB.length === 3 ? new Date(Number(partsB[2]), Number(partsB[1]) - 1, Number(partsB[0])).getTime() : 0;
        return timeB - timeA;
      });
    }

    return items;
  }

  static async getPreview(listingId: string, userId?: string): Promise<{
    previewContent: string;
    totalPages: number;
    isOwned: boolean;
  }> {
    const supabase = getSupabase();
    let isOwned = false;

    if (supabase && userId) {
      try {
        const { data } = await supabase
          .from('know_inherit_purchases')
          .select('id')
          .eq('listing_id', listingId)
          .eq('buyer_id', userId)
          .maybeSingle();

        if (data) isOwned = true;
      } catch {}
    }

    const item = INITIAL_MARKET_ITEMS.find((i) => i.id === listingId);
    return {
      previewContent: item?.previewText || item?.summary || 'Nội dung xem trước bản quyền.',
      totalPages: item?.pages?.length || 1,
      isOwned,
    };
  }

  static async getReviews(listingId: string): Promise<ListingReview[]> {
    const supabase = getSupabase();
    if (!supabase) return [];

    try {
      const { data, error } = await supabase
        .from('listing_reviews')
        .select(`
          id,
          reviewer_id,
          rating,
          comment,
          created_at,
          profiles:reviewer_id (display_name, avatar_url)
        `)
        .eq('listing_id', listingId)
        .order('created_at', { ascending: false });

      if (error || !data) return [];

      return data.map((d: any) => ({
        id: d.id,
        reviewerId: d.reviewer_id,
        reviewerName: d.profiles?.display_name || 'Người học',
        reviewerAvatar: d.profiles?.avatar_url || null,
        rating: d.rating,
        comment: d.comment || '',
        createdAt: d.created_at,
      }));
    } catch {
      return [];
    }
  }

  static async submitReview(listingId: string, rating: number, comment: string): Promise<void> {
    const supabase = getSupabase();
    if (!supabase) return;

    const { error } = await supabase.from('listing_reviews').insert({
      listing_id: listingId,
      rating,
      comment: comment.trim(),
    });

    if (error) {
      throw new Error(error.message);
    }
  }
}
