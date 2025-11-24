import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Volume2, Brain, Lightbulb, Loader2 } from 'lucide-react';
import { useTextToSpeech } from '@/hooks/useTextToSpeech';
import { useAIAssistant } from '@/hooks/useAIAssistant';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface Question {
  id: string;
  question: string;
  question_shona?: string;
  question_ndebele?: string;
  options?: string;
  correct_option: string;
  correct_answer_text: string;
  explanation?: string;
  language: string;
}

interface QuestionCardProps {
  question: Question;
  onAnswer: (answer: string, isCorrect: boolean) => void;
  onNext?: () => void;
  language: 'en' | 'sn' | 'nd';
}

export const QuestionCard: React.FC<QuestionCardProps> = ({ 
  question, 
  onAnswer, 
  onNext,
  language 
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [showResult, setShowResult] = useState(false);
  const [aiResponse, setAiResponse] = useState<string>('');
  
  const { speak, isPlaying, isLoading: speechLoading } = useTextToSpeech();
  const { getHelp, isLoading: aiLoading } = useAIAssistant();

  // Reset state when question changes
  useEffect(() => {
    setSelectedAnswer('');
    setShowResult(false);
    setAiResponse('');
  }, [question.id]);

  const getQuestionText = () => {
    if (language === 'sn' && question.question_shona) return question.question_shona;
    if (language === 'nd' && question.question_ndebele) return question.question_ndebele;
    return question.question;
  };

  const options = question.options ? question.options.split('|').filter(opt => opt.trim()) : [];

  const handleSubmit = () => {
    if (!selectedAnswer || showResult) return; // Prevent multiple submissions
    
    const isCorrect = selectedAnswer === question.correct_option;
    setShowResult(true);
    onAnswer(selectedAnswer, isCorrect);
  };

  const handleAnswerChange = (value: string) => {
    if (showResult) return; // Prevent changes after submission
    setSelectedAnswer(value);
  };

  const handleSpeak = () => {
    const text = getQuestionText();
    speak(text, language);
  };

  const handleGetHint = async () => {
    const hint = await getHelp(
      getQuestionText(),
      question.options,
      undefined,
      undefined,
      language,
      'hint'
    );
    if (hint) setAiResponse(hint);
  };

  const handleGetExplanation = async () => {
    const explanation = await getHelp(
      getQuestionText(),
      question.options,
      question.correct_answer_text,
      selectedAnswer,
      language,
      'explanation'
    );
    if (explanation) setAiResponse(explanation);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-foreground">
            Driving Exam Question
          </CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={handleSpeak}
            disabled={speechLoading || isPlaying}
            className="flex items-center gap-2"
          >
            {speechLoading || isPlaying ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
            Listen
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="text-foreground">
          <p className="text-base leading-relaxed">{getQuestionText()}</p>
        </div>

        {options.length > 0 && (
          <RadioGroup
            value={selectedAnswer}
            onValueChange={handleAnswerChange}
            disabled={showResult}
          >
            {options.map((option, index) => {
              const optionLetter = String.fromCharCode(65 + index); // A, B, C, D
              // Remove letter prefix if it already exists in the option text
              const cleanOption = option.trim().replace(/^[A-D][.)]\s*/, '');
              return (
                <div key={index} className="flex items-center space-x-2">
                  <RadioGroupItem value={optionLetter} id={`option-${index}`} />
                  <Label 
                    htmlFor={`option-${index}`} 
                    className="text-sm cursor-pointer flex-1"
                  >
                    <span className="font-medium">{optionLetter}.</span> {cleanOption}
                  </Label>
                </div>
              );
            })}
          </RadioGroup>
        )}

        <div className="flex flex-wrap gap-2">
          {!showResult && (
            <>
              <Button
                onClick={handleSubmit}
                disabled={!selectedAnswer}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Submit Answer
              </Button>
                 <Button
                variant="outline"
                onClick={handleGetHint}
                disabled={aiLoading}
                className="flex items-center gap-2"
              >
                {aiLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Lightbulb className="w-4 h-4" />
                )}
                Ask Tawanda for Hint
              </Button>
            </>
          )}
          
          {showResult && (
            <>
              <Button
                variant="outline"
                onClick={handleGetExplanation}
                disabled={aiLoading}
                className="flex items-center gap-2"
              >
                {aiLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Brain className="w-4 h-4" />
                )}
                Ask Tawanda
              </Button>
              {showResult && onNext && (
                <Button
                  onClick={onNext}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Next Question →
                </Button>
              )}
            </>
          )}
        </div>

        {showResult && (
          <Alert className={selectedAnswer === question.correct_option ? 'border-green-500' : 'border-red-500'}>
            <AlertDescription>
              <div className="space-y-2">
                <p className="font-semibold">
                  {selectedAnswer === question.correct_option ? '✅ Correct!' : '❌ Incorrect'}
                </p>
                <p>Correct Answer: {question.correct_option} - {question.correct_answer_text}</p>
                {question.explanation && (
                  <p className="text-sm text-muted-foreground">{question.explanation}</p>
                )}
              </div>
            </AlertDescription>
          </Alert>
        )}

        {aiResponse && (
          <Alert>
            <Brain className="w-4 h-4" />
            <AlertDescription>
              <div className="space-y-2">
                <p className="font-semibold">Tawanda AI Assistant:</p>
                <p className="text-sm">{aiResponse}</p>
              </div>
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
};