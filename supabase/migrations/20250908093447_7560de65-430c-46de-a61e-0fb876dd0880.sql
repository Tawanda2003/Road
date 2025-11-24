-- Insert more questions with different difficulty levels for Zimbabwe Driving Exam

-- Easy Questions
INSERT INTO public.highway_code (
  question, question_shona, question_ndebele, options, correct_option, correct_answer_text, 
  explanation, difficulty, section, type, language
) VALUES
('What is the minimum age to get a learner''s driving license in Zimbabwe?', 
 'Chii chakafanira kukura kuti uwane learner''s driving license muZimbabwe?',
 'Yini iminyaka emincane yokuthola ilayisense yokufunda ukushayela eZimbabwe?',
 'A) 16 years|B) 17 years|C) 18 years|D) 21 years', 
 'C', '18 years', 
 'In Zimbabwe, the minimum age to obtain a learner''s driving license is 18 years old.', 
 'easy', 'licensing', 'oral', 'en'),

('What should you do when approaching a red traffic light?', 
 'Chii chaunofanira kuita kana uchisvika pachine traffic light dzvuku?',
 'Kufanele wenzeni uma usondela esitshini esibomvu?',
 'A) Speed up to pass quickly|B) Stop completely|C) Slow down and proceed|D) Honk your horn', 
 'B', 'Stop completely', 
 'A red traffic light means you must come to a complete stop and wait for the green light.', 
 'easy', 'traffic_signals', 'oral', 'en'),

('Which side of the road should you drive on in Zimbabwe?', 
 'Ndeipi side yemugwagwa yaunofanira kufambira muZimbabwe?',
 'Yiluphi uhlangothi lomgwaqo okufanele ushayele kulo eZimbabwe?',
 'A) Right side|B) Left side|C) Middle|D) Any side', 
 'B', 'Left side', 
 'Zimbabwe follows left-hand traffic, inherited from British colonial rule.', 
 'easy', 'road_rules', 'oral', 'en'),

-- Medium Questions
('What is the speed limit in residential areas?', 
 'Chii speed limit munzvimbo dzekugara?',
 'Yini umkhawulo wejubane ezindaweni zokuhlala?',
 'A) 40 km/h|B) 60 km/h|C) 80 km/h|D) 100 km/h', 
 'B', '60 km/h', 
 'The speed limit in residential areas is 60 km/h to ensure safety of pedestrians and residents.', 
 'medium', 'speed_limits', 'oral', 'en'),

('When is it legal to use your mobile phone while driving?', 
 'Rini zvakatenderwa kushandisa runhare rwako uchifambisa?',
 'Nini sekungcono ukusebenzisa ucingo lwakho ngenkathi ushayela?',
 'A) Never while driving|B) Only for calls|C) When using hands-free|D) Only at traffic lights', 
 'C', 'When using hands-free', 
 'You can only use a mobile phone while driving if you have a hands-free device to avoid distractions.', 
 'medium', 'safety', 'oral', 'en'),

('What should you do when you see an ambulance with sirens behind you?', 
 'Chii chaunofanira kuita kana uchiona ambulance ine sirens kuseri kwako?',
 'Kufanele wenzeni uma ubona i-ambulensi enamakhwelo ngemuva kwakho?',
 'A) Speed up|B) Pull over to the left and stop|C) Continue normally|D) Flash your lights', 
 'B', 'Pull over to the left and stop', 
 'You must give way to emergency vehicles by pulling over safely to the left and stopping until they pass.', 
 'medium', 'emergency_vehicles', 'oral', 'en'),

-- Hard Questions
('What is the legal blood alcohol limit for drivers in Zimbabwe?', 
 'Chii legal blood alcohol limit yevatyairi muZimbabwe?',
 'Yini umkhawulo osemthethweni wegazi elinotshwala kubashayeli eZimbabwe?',
 'A) 0.05%|B) 0.08%|C) 0.00%|D) 0.02%', 
 'C', '0.00%', 
 'Zimbabwe has a zero-tolerance policy for drinking and driving. The legal limit is 0.00%.', 
 'hard', 'alcohol_limits', 'oral', 'en'),

('What is the minimum following distance on highways?', 
 'Chii minimum following distance pamigwagwa mikuru?',
 'Yini ibanga elincane lokulandela emgwaqweni omkhulu?',
 'A) 2 seconds|B) 3 seconds|C) 4 seconds|D) 5 seconds', 
 'B', '3 seconds', 
 'The 3-second rule helps maintain safe following distance to allow enough time to react to sudden stops.', 
 'hard', 'following_distance', 'oral', 'en'),

('When can you overtake on a solid white line?', 
 'Rini waunogona kupfuura pamutsetse muchena wakazara?',
 'Nini ungadlula emgqeni omhlophe ogcwele?',
 'A) Never|B) When safe|C) Only emergency vehicles|D) During day time', 
 'A', 'Never', 
 'You must never overtake when there is a solid white line as it indicates dangerous overtaking zones.', 
 'hard', 'road_markings', 'oral', 'en'),

('What should you do at a four-way stop intersection?', 
 'Chii chaunofanira kuita pa four-way stop intersection?',
 'Kufanele wenzeni endaweni lapho kuma ezine?',
 'A) First come, first served|B) Yield to right|C) Largest vehicle goes first|D) Honk and proceed', 
 'A', 'First come, first served', 
 'At a four-way stop, the first vehicle to arrive and come to a complete stop has the right of way.', 
 'hard', 'intersections', 'oral', 'en'),

-- Additional questions for variety
('What does a yellow traffic light mean?', 
 'Chiiko chinorehwa ne yellow traffic light?',
 'Kuchoni okuchazwa yisibani esiphuzi?',
 'A) Go faster|B) Prepare to stop|C) Stop immediately|D) Proceed with caution', 
 'B', 'Prepare to stop', 
 'Yellow light means prepare to stop - only proceed if you cannot stop safely.', 
 'easy', 'traffic_signals', 'oral', 'en'),

('What is the speed limit on most highways in Zimbabwe?', 
 'Chii speed limit pamigwagwa mikuru muZimbabwe?',
 'Yini umkhawulo wejubane emigwaqweni emikhulu eZimbabwe?',
 'A) 80 km/h|B) 100 km/h|C) 120 km/h|D) 140 km/h', 
 'C', '120 km/h', 
 'Most highways in Zimbabwe have a speed limit of 120 km/h unless otherwise indicated.', 
 'medium', 'speed_limits', 'oral', 'en'),

('When must you use headlights?', 
 'Rini rinosungirwa kushandisa headlights?',
 'Nini okufanele usebenzise amakhala?',
 'A) Only at night|B) During rain and poor visibility|C) Never during day|D) Only in towns', 
 'B', 'During rain and poor visibility', 
 'Headlights must be used during rain, fog, or any condition with reduced visibility, even during daytime.', 
 'medium', 'lighting', 'oral', 'en');