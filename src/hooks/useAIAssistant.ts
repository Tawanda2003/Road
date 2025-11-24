import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/components/ui/use-toast';

export const useAIAssistant = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<string>('');
  const { toast } = useToast();

  const getHelp = async (
    question: string, 
    options?: string, 
    correctAnswer?: string, 
    userAnswer?: string,
    language: string = 'en',
    type: 'hint' | 'explanation' = 'explanation'
  ) => {
    setIsLoading(true);
    setResponse('');
    
    try {
      const { data, error } = await supabase.functions.invoke('ai-question-assistant', {
        body: {
          question,
          options,
          correctAnswer,
          userAnswer,
          language,
          type
        }
      });

      if (error) throw error;

      setResponse(data.response);
      return data.response;
      
    } catch (error) {
      console.error('AI Assistant error:', error);
      toast({
        title: "Tawanda AI Error",
        description: "Failed to get AI assistance",
        variant: "destructive",
      });
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return { getHelp, isLoading, response };
};