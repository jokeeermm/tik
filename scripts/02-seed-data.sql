-- Insert default services
INSERT INTO public.services (id, name, name_ar, description, description_ar, category, price_per_unit, min_quantity, max_quantity, icon, is_active) VALUES
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'TikTok Followers', 'متابعين تيك توك', 'Get real and active TikTok followers to boost your presence.', 'احصل على متابعين حقيقيين ونشطين على تيك توك لتعزيز حضورك.', 'followers', 0.0100, 1000, 100000, 'users', TRUE),
('b0eebc99-9c0b-4ef8-bb6d-6bb9bd380a12', 'TikTok Likes', 'إعجابات تيك توك', 'Increase likes on your TikTok videos from genuine users.', 'زد الإعجابات على فيديوهاتك في تيك توك من مستخدمين حقيقيين.', 'likes', 0.0010, 5000, 500000, 'heart', TRUE),
('c0eebc99-9c0b-4ef8-bb6d-6bb9bd380a13', 'TikTok Views', 'مشاهدات تيك توك', 'Boost your video views and reach a wider audience.', 'عزز مشاهدات فيديوهاتك ووصل إلى جمهور أوسع.', 'views', 0.0005, 10000, 1000000, 'play', TRUE),
('d0eebc99-9c0b-4ef8-bb6d-6bb9bd380a14', 'TikTok Comments', 'تعليقات تيك توك', 'Receive authentic and relevant comments on your TikTok content.', 'احصل على تعليقات حقيقية وذات صلة على محتوى تيك توك الخاص بك.', 'comments', 0.0500, 100, 5000, 'message-circle', TRUE),
('e0eebc99-9c0b-4ef8-bb6d-6bb9bd380a15', 'TikTok Live Stream Viewers', 'مشاهدين بث مباشر تيك توك', 'Get real viewers for your TikTok live streams.', 'احصل على مشاهدين حقيقيين لبثوثك المباشرة على تيك توك.', 'live_viewers', 0.1000, 50, 1000, 'radio', TRUE);

-- Insert payment methods
INSERT INTO public.payment_methods (name, name_ar, type, details) VALUES
('USDT (TRC20)', 'USDT (TRC20)', 'crypto', '{"address": "TXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXx", "network": "TRC20"}'),
('Vodafone Cash', 'فودافون كاش', 'mobile_money', '{"number": "+201XXXXXXXXX", "name": "TikTool"}'),
('RedotPay', 'ريدوت باي', 'digital_wallet', '{"email": "payments@tiktool.com", "id": "RedotPay123"}');

-- Seed data for a dummy admin user (for testing purposes)
-- In a real application, you would handle admin creation securely.
INSERT INTO users (id, email, password, full_name, role)
VALUES
  ('f0eebc99-9c0b-4ef8-bb6d-6bb9bd380a16', 'admin@example.com', 'hashed_admin_password', 'Admin User', 'admin')
ON CONFLICT (email) DO NOTHING;
