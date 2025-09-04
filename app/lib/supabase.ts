import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);

// Database types
export interface User {
  userId: string;
  farcasterUsername?: string;
  createdAt: string;
  paymentStatus: 'pending' | 'active' | 'expired';
}

export interface AdSet {
  adSetId: string;
  userId: string;
  originalImageURL: string;
  createdAt: string;
}

export interface AdVariation {
  adVariationId: string;
  adSetId: string;
  generatedImageURL: string;
  generatedCopy: string;
  performanceScore: number;
  platform: string;
  postId?: string;
  createdAt: string;
}

export interface PostLog {
  postId: string;
  adVariationId: string;
  platform: string;
  postTimestamp: string;
  status: 'pending' | 'posted' | 'failed';
}
