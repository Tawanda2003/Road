import React, { useState, useEffect } from 'react';
import { QuestionCard } from '@/components/QuestionCard';
import { LanguageSelector } from '@/components/LanguageSelector';
import { VolumeSlider } from '@/components/VolumeSlider';
import { Auth } from '@/components/Auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/components/ui/use-toast';
import { useTextToSpeech } from '@/hooks/useTextToSpeech';
import { BookOpen, Trophy, RotateCcw, LogOut } from 'lucide-react';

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
  section: string;
  difficulty?: string;
}

const Index = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [language, setLanguage] = useState<'en' | 'sn' | 'nd'>('en');
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [quizComplete, setQuizComplete] = useState(false);
  const [user, setUser] = useState(null);
  const [dailyCount, setDailyCount] = useState(0);
  const [dailyLimit] = useState(20);
  const { toast } = useToast();
  const { volume, setVolume } = useTextToSpeech();

  // Check authentication status
  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };
    
    getUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (user) {
      checkDailyUsage();
      fetchQuestions();
    }
  }, [user]);

  const checkDailyUsage = async () => {
    if (!user) return;

    try {
      const today = new Date().toISOString().split('T')[0];
      const { data, error } = await supabase
        .from('user_progress')
        .select('id')
        .eq('user_id', user.id)
        .gte('created_at', `${today}T00:00:00.000Z`)
        .lt('created_at', `${today}T23:59:59.999Z`);

      if (error) throw error;
      setDailyCount(data?.length || 0);
    } catch (error) {
      console.error('Error checking daily usage:', error);
    }
  };

  const fetchQuestions = async () => {
    try {
      setIsLoading(true);
      
      // Fetch questions with different difficulty levels
      const questionsPerDifficulty = Math.ceil(20 / 3);
      
      const [easyQuery, mediumQuery, hardQuery] = await Promise.all([
        supabase
          .from('highway_code')
          .select('*')
          .eq('difficulty', 'easy')
          .limit(questionsPerDifficulty)
          .order('created_at', { ascending: false }),
        supabase
          .from('highway_code')
          .select('*')
          .eq('difficulty', 'medium')
          .limit(questionsPerDifficulty)
          .order('created_at', { ascending: false }),
        supabase
          .from('highway_code')
          .select('*')
          .eq('difficulty', 'hard')
          .limit(questionsPerDifficulty)
          .order('created_at', { ascending: false })
      ]);

      const allQuestions = [
        ...(easyQuery.data || []),
        ...(mediumQuery.data || []),
        ...(hardQuery.data || [])
      ];

      // Shuffle questions and take up to 20
      const shuffledQuestions = allQuestions.sort(() => Math.random() - 0.5).slice(0, 20);
      
      setQuestions(shuffledQuestions);
    } catch (error) {
      console.error('Error fetching questions:', error);
      toast({
        title: "Error",
        description: "Failed to load questions",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswer = (answer: string, isCorrect: boolean) => {
    if (dailyCount >= dailyLimit) {
      toast({
        title: "Daily Limit Reached",
        description: `You've reached your daily limit of ${dailyLimit} questions. Come back tomorrow!`,
        variant: "destructive",
      });
      return;
    }

    const newScore = {
      correct: score.correct + (isCorrect ? 1 : 0),
      total: score.total + 1
    };
    setScore(newScore);

    // Save progress to database
    saveProgress(answer, isCorrect);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setQuizComplete(true);
    }
  };

  const saveProgress = async (userAnswer: string, correct: boolean) => {
    if (!user) return; // Skip if not authenticated
    
    try {
      const currentQuestion = questions[currentQuestionIndex];
      const { error } = await supabase
        .from('user_progress')
        .insert({
          user_id: user.id,
          question: currentQuestion.question,
          question_shona: currentQuestion.question_shona,
          question_ndebele: currentQuestion.question_ndebele,
          options: currentQuestion.options,
          correct_option: currentQuestion.correct_option,
          correct_answer_text: currentQuestion.correct_answer_text,
          user_answer: userAnswer,
          correct: correct,
          explanation: currentQuestion.explanation,
          difficulty: currentQuestion.difficulty || 'medium',
          type: 'oral'
        });

      if (error) throw error;
      
      // Update daily count
      setDailyCount(prev => prev + 1);
    } catch (error) {
      console.error('Error saving progress:', error);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    toast({
      title: "Signed out",
      description: "You have been signed out successfully.",
    });
  };

  const resetQuiz = () => {
    if (dailyCount >= dailyLimit) {
      toast({
        title: "Daily Limit Reached",
        description: `You've reached your daily limit of ${dailyLimit} questions. Come back tomorrow!`,
        variant: "destructive",
      });
      return;
    }
    
    setCurrentQuestionIndex(0);
    setScore({ correct: 0, total: 0 });
    setQuizComplete(false);
    fetchQuestions();
  };

  // Show auth screen if not authenticated
  if (!user) {
    return <Auth />;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-pulse">
            <BookOpen className="w-12 h-12 mx-auto mb-4 text-primary" />
          </div>
          <p className="text-lg text-muted-foreground">Loading questions...</p>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center">No Questions Available</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-muted-foreground mb-4">
              No questions found in the database.
            </p>
            <Button onClick={fetchQuestions}>
              <RotateCcw className="w-4 h-4 mr-2" />
              Retry
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (quizComplete) {
    const percentage = Math.round((score.correct / score.total) * 100);
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <Trophy className="w-16 h-16 mx-auto mb-4 text-yellow-500" />
            <CardTitle>Quiz Complete!</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <div>
              <p className="text-3xl font-bold text-primary">{percentage}%</p>
              <p className="text-muted-foreground">
                {score.correct} out of {score.total} correct
              </p>
            </div>
            <Badge variant={percentage >= 70 ? "default" : "destructive"} className="text-lg px-4 py-2">
              {percentage >= 70 ? "Pass" : "Fail"}
            </Badge>
            <Button onClick={resetQuiz} className="w-full">
              <RotateCcw className="w-4 h-4 mr-2" />
              Start New Quiz
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Zimbabwe Driving Exam
            </h1>
            <p className="text-muted-foreground">
              AI-powered driving exam with multilingual support
            </p>
          </div>
          
          <div className="flex items-center gap-4 flex-wrap">
            <VolumeSlider 
              volume={volume} 
              onVolumeChange={setVolume}
              className="hidden sm:flex"
            />
            <LanguageSelector value={language} onChange={setLanguage} />
            <Badge variant="outline" className="text-sm">
              {score.correct}/{score.total}
            </Badge>
            <Badge variant="secondary" className="text-sm">
              {dailyCount}/{dailyLimit} today
            </Badge>
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
            <span>{Math.round(((currentQuestionIndex + 1) / questions.length) * 100)}% Complete</span>
          </div>
          <div className="w-full bg-secondary rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300" 
              style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question */}
        {dailyCount < dailyLimit ? (
          <QuestionCard
            question={questions[currentQuestionIndex]}
            onAnswer={handleAnswer}
            onNext={handleNext}
            language={language}
          />
        ) : (
          <Card className="w-full max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-center">Daily Limit Reached</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground mb-4">
                You've completed {dailyLimit} questions today. Come back tomorrow for more practice!
              </p>
              <p className="text-sm text-muted-foreground">
                Your score today: {score.correct}/{score.total} correct answers
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Index;
