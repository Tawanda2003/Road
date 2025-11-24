-- Allow public access to highway_code questions for unauthenticated users
DROP POLICY IF EXISTS "Allow select to authenticated" ON public.highway_code;

-- Create new policy to allow public read access to questions
CREATE POLICY "Allow public select on highway_code" 
ON public.highway_code 
FOR SELECT 
USING (true);