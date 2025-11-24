-- Create table to track daily question limits
CREATE TABLE IF NOT EXISTS public.daily_question_count (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  question_date DATE NOT NULL DEFAULT CURRENT_DATE,
  question_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, question_date)
);

-- Enable RLS
ALTER TABLE public.daily_question_count ENABLE ROW LEVEL SECURITY;

-- Create policies for daily question count
CREATE POLICY "Users can view their own daily counts" 
ON public.daily_question_count 
FOR SELECT 
USING (user_id = auth.uid());

CREATE POLICY "Users can insert their own daily counts" 
ON public.daily_question_count 
FOR INSERT 
WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update their own daily counts" 
ON public.daily_question_count 
FOR UPDATE 
USING (user_id = auth.uid());

-- Create function to update daily question count
CREATE OR REPLACE FUNCTION public.increment_daily_question_count(user_id_param UUID)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  current_count INTEGER;
BEGIN
  -- Insert or update daily count
  INSERT INTO public.daily_question_count (user_id, question_date, question_count)
  VALUES (user_id_param, CURRENT_DATE, 1)
  ON CONFLICT (user_id, question_date)
  DO UPDATE SET 
    question_count = daily_question_count.question_count + 1,
    updated_at = now();
  
  -- Return current count
  SELECT question_count INTO current_count
  FROM public.daily_question_count
  WHERE user_id = user_id_param AND question_date = CURRENT_DATE;
  
  RETURN current_count;
END;
$$;

-- Create function to get daily question count
CREATE OR REPLACE FUNCTION public.get_daily_question_count(user_id_param UUID)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  current_count INTEGER;
BEGIN
  SELECT COALESCE(question_count, 0) INTO current_count
  FROM public.daily_question_count
  WHERE user_id = user_id_param AND question_date = CURRENT_DATE;
  
  RETURN COALESCE(current_count, 0);
END;
$$;