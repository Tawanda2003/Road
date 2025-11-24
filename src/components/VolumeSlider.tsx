import React from 'react';
import { Slider } from '@/components/ui/slider';
import { Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface VolumeSliderProps {
  volume: number;
  onVolumeChange: (volume: number) => void;
  className?: string;
}

export const VolumeSlider: React.FC<VolumeSliderProps> = ({
  volume,
  onVolumeChange,
  className = ''
}) => {
  const handleVolumeChange = (values: number[]) => {
    onVolumeChange(values[0]);
  };

  const toggleMute = () => {
    onVolumeChange(volume > 0 ? 0 : 0.7);
  };

  return (
    <Card className={`flex items-center gap-3 px-4 py-3 bg-card/50 backdrop-blur-sm border-border/50 ${className}`}>
      <Button
        variant="ghost"
        size="sm"
        onClick={toggleMute}
        className="p-2 h-auto"
        title={volume > 0 ? "Mute" : "Unmute"}
      >
        {volume > 0 ? (
          <Volume2 className="h-4 w-4 text-muted-foreground" />
        ) : (
          <VolumeX className="h-4 w-4 text-muted-foreground" />
        )}
      </Button>
      
      <div className="flex items-center gap-2 min-w-24">
        <Slider
          value={[volume]}
          onValueChange={handleVolumeChange}
          max={1}
          min={0}
          step={0.1}
          className="flex-1"
        />
        <span className="text-xs text-muted-foreground min-w-8 text-right">
          {Math.round(volume * 100)}%
        </span>
      </div>
    </Card>
  );
};