export type Service = {
  id: string;
  name: string;
  name_ar: string;
  description: string;
  description_ar: string;
  category: string;
  price_per_unit: number;
  min_quantity: number;
  max_quantity: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type Order = {
  id: string;
  user_id: string;
  service_id: string;
  tiktok_link: string;
  quantity: number;
  total_amount: number;
  payment_method: string;
  payment_proof_url: string | null;
  status: 'pending' | 'processing' | 'completed' | 'cancelled' | 'refunded' | 'pending_payment';
  notes: string | null;
  created_at: string;
  updated_at: string;
  // Joined data from services table
  services?: {
    name: string;
    name_ar: string;
    category: string;
  };
};

export type UserProfile = {
  id: string;
  email: string;
  full_name: string | null;
  role: 'user' | 'admin';
  created_at: string;
  updated_at: string;
};

export type Payment = {
  id: string;
  order_id: string;
  user_id: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  transaction_id: string | null;
  payment_gateway: string | null;
  created_at: string;
  updated_at: string;
  // Joined data from orders and users tables
  orders?: {
    tiktok_link: string;
    quantity: number;
    total_amount: number;
    services?: {
      name: string;
      name_ar: string;
    };
  };
  users?: {
    email: string;
    full_name: string | null;
  };
};
