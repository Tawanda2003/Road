import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface LanguageSelectorProps {
  value: 'en' | 'sn' | 'nd';
  onChange: (language: 'en' | 'sn' | 'nd') => void;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ value, onChange }) => {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Select language" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="en">English</SelectItem>
        <SelectItem value="sn">Shona</SelectItem>
        <SelectItem value="nd">Ndebele</SelectItem>
      </SelectContent>
    </Select>
  );
};