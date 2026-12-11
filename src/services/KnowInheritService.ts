import { getSupabase } from '@/lib/supabase';
import { INITIAL_MARKET_ITEMS, type MarketCategory, type MarketItem } from '@/data/marketMockData';

export interface DbListingRow {
  id: string;
  author_id: string | null;
  author_name: string | null;
  title: string;
  summary: string | null;
  subject: string | null;
  doc_type: string | null;
  tier: 'C' | 'B' | 'A' | 'S';
  price: number;
  ai_quality_score: number;
  preview_content: string | null;
  pages: Array<{ pageNumber?: number; title?: string; text: string }> | null;
  created_at: string;
}

const BLOCKED_LISTING_TITLES = [
  'board game',
  'boardgame',
  'bản vẽ mới',
  'trang 2',
  'trò chơi',
];

export function isValidPublishedListing(row: DbListingRow): boolean {
  const titleLower = (row.title || '').trim().toLowerCase();
  if (!titleLower) return false;
  if (BLOCKED_LISTING_TITLES.some((kw) => titleLower.includes(kw))) {
    return false;
  }

  const rawPages = Array.isArray(row.pages) ? row.pages : [];
  if (rawPages.length === 0) return false;

  const totalTextLen = rawPages.reduce((sum, p) => sum + (p?.text || '').trim().length, 0);
  if (totalTextLen < 80) return false;

  return true;
}

function mapSubjectToCategory(subject: string | null): MarketCategory {
  const s = (subject || '').toLowerCase();
  if (s.includes('toán') || s.includes('xác suất') || s.includes('giải tích') || s.includes('đại số')) return 'math';
  if (s.includes('ai') || s.includes('trí tuệ') || s.includes('học máy')) return 'ai_ml';
  if (s.includes('dữ liệu') && !s.includes('cấu trúc')) return 'data';
  if (s.includes('phần mềm') || s.includes('web') || s.includes('react') || s.includes('kiến trúc')) return 'software';
  if (s.includes('kinh tế') || s.includes('quản trị')) return 'economics';
  if (s.includes('vật lý') || s.includes('sinh học') || s.includes('hóa học') || s.includes('cơ học')) return 'science';
  if (s.includes('ngoại ngữ') || s.includes('ielts') || s.includes('luật') || s.includes('pháp luật')) return 'humanities';
  return 'cs';
}

function mapDocTypeToItemType(docType: string | null, pageCount: number): MarketItem['type'] {
  if (docType === 'exam') return 'exam';
  if (docType === 'paper') return 'paper';
  if (docType === 'book') return 'book';
  return pageCount > 0 && pageCount < 5 ? 'paper' : 'book';
}

function formatDateVN(iso: string): string {
  try {
    const d = new Date(iso);
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = d.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  } catch {
    return '01/12/2026';
  }
}

export function mapDbRowToMarketItem(row: DbListingRow, purchasedIds: Set<string>): MarketItem {
  const rawPages = Array.isArray(row.pages) ? row.pages : [];
  const mappedPages = rawPages.map((p, idx) => ({
    title: p.title || `Trang ${p.pageNumber || idx + 1}`,
    text: p.text || '',
  }));
  const preview = row.preview_content || row.summary || '';
  const curatedMatch = INITIAL_MARKET_ITEMS.find(
    (m) => m.id === row.id || m.title.trim().toLowerCase() === row.title.trim().toLowerCase()
  );

  return {
    id: row.id,
    title: row.title,
    author: row.author_name || 'Thành viên ViTudy',
    aiScore: row.ai_quality_score,
    price: row.price,
    type: mapDocTypeToItemType(row.doc_type, mappedPages.length),
    category: curatedMatch?.category || mapSubjectToCategory(row.subject),
    subjectLabel: row.subject || curatedMatch?.subjectLabel,
    date: formatDateVN(row.created_at),
    summary: row.summary || preview.slice(0, 180) + (preview.length > 180 ? '...' : ''),
    previewText: preview,
    purchased: purchasedIds.has(row.id),
    pages: curatedMatch?.pages?.length ? curatedMatch.pages : mappedPages,
    examQuestions: curatedMatch?.examQuestions,
    pageCount: mappedPages.length || curatedMatch?.pageCount || 1,
    downloadsCount: curatedMatch?.downloadsCount || 0,
    updatedDate: formatDateVN(row.created_at),
    isAuthorVerified: true,
    aiReviewCount: 1,
  };
}

export const KnowInheritService = {
  async fetchPublishedListings(userId?: string | null): Promise<{ items: MarketItem[]; fromServer: boolean }> {
    const supabase = getSupabase();
    if (!supabase) return { items: [...INITIAL_MARKET_ITEMS], fromServer: false };

    try {
      const [{ data: listings, error }, purchasedRes] = await Promise.all([
        supabase
          .from('know_inherit_listings')
          .select('id, author_id, author_name, title, summary, subject, doc_type, tier, price, ai_quality_score, preview_content, pages, created_at')
          .eq('status', 'published')
          .order('created_at', { ascending: false })
          .limit(60),
        userId
          ? supabase
              .from('know_inherit_purchases')
              .select('listing_id')
              .eq('buyer_id', userId)
          : Promise.resolve({ data: [] as Array<{ listing_id: string }>, error: null }),
      ]);

      if (error || !listings) {
        return { items: [...INITIAL_MARKET_ITEMS], fromServer: false };
      }

      const purchasedIds = new Set<string>(
        (purchasedRes.data || []).map((p: { listing_id: string }) => p.listing_id)
      );

      // 1. Lọc sạch bản ghi rác/Board Game/rỗng và khử trùng lặp tiêu đề
      const seenTitles = new Set<string>();
      const validServerItems: MarketItem[] = [];
      for (const row of listings as DbListingRow[]) {
        if (!isValidPublishedListing(row)) continue;
        const normTitle = row.title.trim().toLowerCase();
        if (seenTitles.has(normTitle)) continue;
        seenTitles.add(normTitle);
        validServerItems.push(mapDbRowToMarketItem(row, purchasedIds));
      }

      // 2. Bổ sung các tài liệu chuẩn từ INITIAL_MARKET_ITEMS chưa có trên DB để đảm bảo đủ bộ MVP
      const mergedItems: MarketItem[] = [...validServerItems];
      for (const curated of INITIAL_MARKET_ITEMS) {
        const normTitle = curated.title.trim().toLowerCase();
        if (!seenTitles.has(normTitle) && !mergedItems.some((m) => m.id === curated.id)) {
          seenTitles.add(normTitle);
          mergedItems.push({ ...curated, purchased: purchasedIds.has(curated.id) });
        }
      }

      return {
        items: mergedItems,
        fromServer: true,
      };
    } catch {
      return { items: [...INITIAL_MARKET_ITEMS], fromServer: false };
    }
  },

  async publishListing(params: {
    title: string;
    summary: string;
    subject: string;
    docType: 'paper' | 'book' | 'exam';
    authorName: string;
    previewText: string;
    pages: Array<{ pageNumber: number; title?: string; text: string }>;
  }): Promise<{ ok: boolean; listing?: MarketItem; error?: string }> {
    const totalTextLen = (params.pages || []).reduce((sum, p) => sum + (p?.text || '').trim().length, 0);
    if (totalTextLen < 120) {
      return { ok: false, error: 'Tài liệu quá ngắn hoặc chưa có nội dung thực tế (tối thiểu 120 ký tự).' };
    }

    const supabase = getSupabase();
    if (!supabase) {
      return { ok: false, error: 'Chưa kết nối cơ sở dữ liệu Supabase.' };
    }

    const { data: listingId, error } = await supabase.rpc('publish_know_inherit_listing', {
      p_title: params.title,
      p_summary: params.summary,
      p_doc_type: params.docType,
      p_subject: params.subject,
      p_author_name: params.authorName,
      p_preview_content: params.previewText,
      p_pages: params.pages,
    });

    if (error || !listingId) {
      return { ok: false, error: error?.message || 'Không thể đăng bán tài liệu lên máy chủ.' };
    }

    const { data: createdRow } = await supabase
      .from('know_inherit_listings')
      .select('id, author_id, author_name, title, summary, subject, doc_type, tier, price, ai_quality_score, preview_content, pages, created_at')
      .eq('id', listingId)
      .maybeSingle();

    if (createdRow) {
      const item = mapDbRowToMarketItem(createdRow as DbListingRow, new Set([createdRow.id]));
      item.purchased = true;
      return { ok: true, listing: item };
    }

    return { ok: true };
  },
};
