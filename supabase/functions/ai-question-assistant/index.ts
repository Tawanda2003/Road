import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const openAIApiKey = Deno.env.get('OPENAI_API_KEY');

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { question, options, correctAnswer, userAnswer, language = 'en', type } = await req.json();

    if (!question) {
      throw new Error('Question is required');
    }

    let systemPrompt = '';
    if (language === 'sn') {
      systemPrompt = 'You are Tawanda, a helpful driving instructor assistant from Zimbabwe. Respond in Shona language. Provide clear explanations for driving exam questions and help students understand traffic rules and safe driving practices in Zimbabwe.';
    } else if (language === 'nd') {
      systemPrompt = 'You are Tawanda, a helpful driving instructor assistant from Zimbabwe. Respond in Ndebele language. Provide clear explanations for driving exam questions and help students understand traffic rules and safe driving practices in Zimbabwe.';
    } else {
      systemPrompt = 'You are Tawanda, a helpful driving instructor assistant from Zimbabwe. Provide clear explanations for driving exam questions and help students understand traffic rules and safe driving practices in Zimbabwe.';
    }

    let userPrompt = '';
    if (type === 'hint') {
      userPrompt = `Question: ${question}\n`;
      if (options) {
        userPrompt += `Options: ${options}\n`;
      }
      userPrompt += 'Please provide a helpful hint to guide the student toward the correct answer without giving it away directly.';
    } else {
      userPrompt = `Question: ${question}\n`;
      if (options) {
        userPrompt += `Options: ${options}\n`;
      }
      userPrompt += `Correct Answer: ${correctAnswer}\n`;
      if (userAnswer) {
        userPrompt += `Student's Answer: ${userAnswer}\n`;
      }
      userPrompt += 'Please explain why this is the correct answer and provide relevant traffic rules or safety information.';
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openAIApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Failed to get AI response');
    }

    const data = await response.json();
    const aiResponse = data.choices[0].message.content;

    return new Response(JSON.stringify({ 
      response: aiResponse,
      type: type || 'explanation'
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error in ai-question-assistant function:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});