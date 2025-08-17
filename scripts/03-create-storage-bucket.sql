-- Create a storage bucket for payment proofs
INSERT INTO storage.buckets (id, name, public)
VALUES ('payment_proofs', 'payment_proofs', TRUE)
ON CONFLICT (id) DO NOTHING;

-- Set up policies for the bucket
-- Allow authenticated users to upload files to their own folder
CREATE POLICY "Allow authenticated uploads" ON storage.objects FOR INSERT WITH CHECK (
  bucket_id = 'payment_proofs' AND auth.uid() IS NOT NULL AND (storage.foldername(name))[1] = auth.uid()::text
);

-- Allow authenticated users to view their own files
CREATE POLICY "Allow authenticated reads" ON storage.objects FOR SELECT USING (
  bucket_id = 'payment_proofs' AND auth.uid() IS NOT NULL AND (storage.foldername(name))[1] = auth.uid()::text
);

-- Allow admin users to view all files
CREATE POLICY "Allow admin reads" ON storage.objects FOR SELECT USING (
  bucket_id = 'payment_proofs' AND EXISTS (
    SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin'
  )
);
