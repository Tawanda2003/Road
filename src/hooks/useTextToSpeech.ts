import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/components/ui/use-toast';

export const useTextToSpeech = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const { toast } = useToast();

  const speak = async (text: string, language: string = 'en') => {
    if (isPlaying || isLoading) return;
    
    setIsLoading(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('text-to-speech', {
        body: { text, language }
      });

      if (error) throw error;

      // Create audio from base64
      const audio = new Audio(`data:audio/mp3;base64,${data.audioContent}`);
      audio.volume = volume;
      
      setIsPlaying(true);
      
      audio.onended = () => {
        setIsPlaying(false);
      };
      
      audio.onerror = () => {
        setIsPlaying(false);
        toast({
          title: "Audio Error",
          description: "Failed to play audio",
          variant: "destructive",
        });
      };

      await audio.play();
      
    } catch (error) {
      console.error('Text-to-speech error:', error);
      toast({
        title: "Speech Error", 
        description: "Failed to generate speech",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return { speak, isPlaying, isLoading, volume, setVolume };
};