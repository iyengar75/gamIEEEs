import React, { useState, useEffect } from 'react';
import { Award, Calendar, Users, Brain, Trophy, Star, Zap, Heart, Activity, Wifi, Shield, Target, MapPin, Book, MessageCircle, Coffee, CheckCircle, Lock } from 'lucide-react';

const HealthComQuest = () => {
  // Game state management
  const [gameState, setGameState] = useState('home'); // home, schedule, speakers, quiz, leaderboard
  const [score, setScore] = useState(0);
  const [completedSessions, setCompletedSessions] = useState(new Set());
  const [unlockedBadges, setUnlockedBadges] = useState(new Set());
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [userProfile, setUserProfile] = useState({
    name: 'Conference Explorer',
    level: 1,
    experience: 0
  });

  // Conference schedule data
  const conferenceDays = [
    {
      day: 'Monday, June 9',
      theme: 'Digital Health Innovation',
      sessions: [
        {
          id: 'keynote-1',
          time: '09:00 AM',
          title: 'Opening Keynote: The Future of AI in Healthcare',
          speaker: 'Dr. Sarah Chen',
          type: 'keynote',
          points: 100,
          duration: '60 min',
          room: 'Grand Ballroom',
          description: 'Explore cutting-edge AI applications transforming patient care and medical research.',
          locked: false
        },
        {
          id: 'workshop-1',
          time: '11:00 AM',
          title: 'Hands-on: IoMT Device Security',
          speaker: 'Prof. Michael Rodriguez',
          type: 'workshop',
          points: 150,
          duration: '120 min',
          room: 'Workshop Hall A',
          description: 'Interactive workshop on securing Internet of Medical Things devices.',
          locked: false
        },
        {
          id: 'panel-1',
          time: '02:00 PM',
          title: 'Panel: Ethics in Digital Healthcare',
          speaker: 'Multiple Speakers',
          type: 'panel',
          points: 80,
          duration: '90 min',
          room: 'Conference Room B',
          description: 'Discussion on ethical considerations in digital health implementations.',
          locked: false
        }
      ]
    },
    {
      day: 'Tuesday, June 10',
      theme: 'Telemedicine & Remote Care',
      sessions: [
        {
          id: 'keynote-2',
          time: '09:00 AM',
          title: 'Telemedicine Revolution: Lessons from the Pandemic',
          speaker: 'Dr. Emily Watson',
          type: 'keynote',
          points: 100,
          duration: '60 min',
          room: 'Grand Ballroom',
          description: 'Key insights from rapid telemedicine adoption during global health crisis.',
          locked: false
        },
        {
          id: 'session-1',
          time: '11:00 AM',
          title: '5G Networks in Remote Surgery',
          speaker: 'Dr. James Park',
          type: 'technical',
          points: 120,
          duration: '45 min',
          room: 'Tech Theater 1',
          description: 'How ultra-low latency networks enable remote surgical procedures.',
          locked: false
        },
        {
          id: 'workshop-2',
          time: '02:00 PM',
          title: 'Building Telehealth Platforms',
          speaker: 'Tech Team',
          type: 'workshop',
          points: 150,
          duration: '120 min',
          room: 'Workshop Hall B',
          description: 'Practical guide to developing HIPAA-compliant telehealth solutions.',
          locked: false
        }
      ]
    },
    {
      day: 'Wednesday, June 11',
      theme: 'Wearables & Health Monitoring',
      sessions: [
        {
          id: 'keynote-3',
          time: '09:00 AM',
          title: 'Wearable Sensors: From Data to Diagnosis',
          speaker: 'Dr. Lisa Kim',
          type: 'keynote',
          points: 100,
          duration: '60 min',
          room: 'Grand Ballroom',
          description: 'Converting continuous health monitoring data into actionable insights.',
          locked: false
        },
        {
          id: 'demo-1',
          time: '11:00 AM',
          title: 'Live Demo: Next-Gen Health Trackers',
          speaker: 'Innovation Lab',
          type: 'demo',
          points: 90,
          duration: '60 min',
          room: 'Demo Zone',
          description: 'See the latest wearable health technology in action.',
          locked: false
        },
        {
          id: 'session-2',
          time: '02:00 PM',
          title: 'Machine Learning for ECG Analysis',
          speaker: 'Dr. Robert Anderson',
          type: 'technical',
          points: 130,
          duration: '45 min',
          room: 'Tech Theater 2',
          description: 'Deep learning approaches to cardiac rhythm detection.',
          locked: false
        }
      ]
    }
  ];

  // Featured speakers
  const speakers = [
    {
      id: 1,
      name: 'Dr. Sarah Chen',
      title: 'Chief AI Officer, HealthTech Global',
      bio: 'Pioneer in AI-driven diagnostic systems with 15+ years experience',
      image: '👩‍⚕️',
      sessions: 2,
      expertise: ['AI/ML', 'Diagnostics', 'Clinical Decision Support']
    },
    {
      id: 2,
      name: 'Prof. Michael Rodriguez',
      title: 'Cybersecurity Lead, Medical IoT Research Center',
      bio: 'Expert in securing connected medical devices and health data',
      image: '👨‍💼',
      sessions: 3,
      expertise: ['IoMT Security', 'Privacy', 'Blockchain']
    },
    {
      id: 3,
      name: 'Dr. Emily Watson',
      title: 'Director of Telemedicine, National Health Institute',
      bio: 'Led largest telemedicine deployment in North America',
      image: '👩‍🔬',
      sessions: 2,
      expertise: ['Telemedicine', 'Policy', 'Implementation']
    },
    {
      id: 4,
      name: 'Dr. Lisa Kim',
      title: 'Founder, WearableMed Innovations',
      bio: 'Developed FDA-approved continuous monitoring devices',
      image: '👩‍💻',
      sessions: 4,
      expertise: ['Wearables', 'Sensors', 'Data Analytics']
    }
  ];

  // Quiz questions
  const quizQuestions = [
    {
      id: 'q1',
      category: 'AI in Healthcare',
      question: 'What is the primary advantage of AI in diagnostic imaging?',
      options: [
        'Faster processing speed',
        'Pattern recognition in large datasets',
        'Reduced cost',
        'Better image quality'
      ],
      correct: 1,
      points: 50,
      explanation: 'AI excels at recognizing patterns in large medical imaging datasets, often detecting subtle abnormalities human observers might miss.'
    },
    {
      id: 'q2',
      category: 'IoMT Security',
      question: 'Which protocol is commonly used for secure IoMT device communication?',
      options: [
        'HTTP',
        'FTP',
        'MQTT with TLS',
        'Telnet'
      ],
      correct: 2,
      points: 50,
      explanation: 'MQTT with TLS (Transport Layer Security) provides lightweight, secure messaging ideal for IoMT devices.'
    },
    {
      id: 'q3',
      category: 'Telemedicine',
      question: 'What does HIPAA compliance ensure in telehealth?',
      options: [
        'Fast internet speeds',
        'Patient data privacy and security',
        'Lower consultation costs',
        'Better video quality'
      ],
      correct: 1,
      points: 50,
      explanation: 'HIPAA (Health Insurance Portability and Accountability Act) ensures patient health information privacy and security.'
    },
    {
      id: 'q4',
      category: 'Wearable Tech',
      question: 'What type of sensor is used in most fitness trackers for heart rate monitoring?',
      options: [
        'Electrocardiogram (ECG)',
        'Photoplethysmography (PPG)',
        'Ultrasound',
        'Infrared thermography'
      ],
      correct: 1,
      points: 50,
      explanation: 'PPG sensors use light to measure blood volume changes, providing continuous heart rate monitoring in a compact form.'
    },
    {
      id: 'q5',
      category: 'Digital Health',
      question: 'What is the main benefit of interoperability in health IT systems?',
      options: [
        'Lower hardware costs',
        'Seamless data exchange between systems',
        'Faster computers',
        'Better graphics'
      ],
      correct: 1,
      points: 50,
      explanation: 'Interoperability enables different health IT systems to exchange and use health information effectively.'
    }
  ];

  // Badges and achievements
  const badges = [
    { id: 'first-session', name: 'First Steps', icon: '🎯', requirement: 'Attend your first session', unlockAt: 1 },
    { id: 'session-streak', name: 'On Fire!', icon: '🔥', requirement: 'Attend 3 sessions in a row', unlockAt: 3 },
    { id: 'quiz-master', name: 'Quiz Master', icon: '🧠', requirement: 'Complete all quizzes', unlockAt: 5 },
    { id: 'network-pro', name: 'Networking Pro', icon: '🤝', requirement: 'Visit speakers section', unlockAt: 1 },
    { id: 'point-collector', name: 'Point Collector', icon: '💎', requirement: 'Earn 500 points', unlockAt: 500 },
    { id: 'conference-hero', name: 'Conference Hero', icon: '🏆', requirement: 'Complete all activities', unlockAt: 1000 }
  ];

  // Check for badge unlocks
  useEffect(() => {
    const newBadges = new Set(unlockedBadges);

    if (completedSessions.size >= 1 && !newBadges.has('first-session')) {
      newBadges.add('first-session');
      showNotification('Badge Unlocked: First Steps! 🎯');
    }

    if (completedSessions.size >= 3 && !newBadges.has('session-streak')) {
      newBadges.add('session-streak');
      showNotification('Badge Unlocked: On Fire! 🔥');
    }

    if (score >= 500 && !newBadges.has('point-collector')) {
      newBadges.add('point-collector');
      showNotification('Badge Unlocked: Point Collector! 💎');
    }

    if (score >= 1000 && !newBadges.has('conference-hero')) {
      newBadges.add('conference-hero');
      showNotification('Badge Unlocked: Conference Hero! 🏆');
    }

    setUnlockedBadges(newBadges);
  }, [completedSessions.size, score]);

  // Calculate level from experience
  useEffect(() => {
    const newLevel = Math.floor(score / 200) + 1;
    if (newLevel > userProfile.level) {
      setUserProfile({...userProfile, level: newLevel, experience: score});
      showNotification(`Level Up! You're now Level ${newLevel}! ⭐`);
    }
  }, [score]);

  // Notification system
  const showNotification = (message) => {
    // In a real app, this would trigger a toast notification
    console.log('🎉 ' + message);
  };

  // Handle session completion
  const completeSession = (sessionId, points) => {
    if (!completedSessions.has(sessionId)) {
      setCompletedSessions(new Set([...completedSessions, sessionId]));
      setScore(score + points);
      showNotification(`+${points} points earned! 🎉`);
    }
  };

  // Handle quiz submission
  const submitQuiz = (questionId, selectedAnswer) => {
    const question = quizQuestions.find(q => q.id === questionId);
    if (selectedAnswer === question.correct) {
      setScore(score + question.points);
      showNotification(`Correct! +${question.points} points! 🎯`);
      return { correct: true, explanation: question.explanation };
    }
    return { correct: false, explanation: question.explanation };
  };

  // Session type styling
  const sessionColors = {
    'keynote': 'bg-purple-500/20 border-purple-500/50',
    'workshop': 'bg-green-500/20 border-green-500/50',
    'panel': 'bg-blue-500/20 border-blue-500/50',
    'technical': 'bg-orange-500/20 border-orange-500/50',
    'demo': 'bg-pink-500/20 border-pink-500/50'
  };

  // Home Screen Component
  const HomeScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-blue-900 text-white p-6">
      {/* Header with user profile */}
      <div className="max-w-6xl mx-auto">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-white/20">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">{userProfile.name}</h2>
              <p className="text-blue-200">Level {userProfile.level} Explorer</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-yellow-400">{score}</div>
              <div className="text-sm text-blue-200">Total Points</div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-4">
            <div className="flex justify-between text-sm mb-1">
              <span>Progress to Level {userProfile.level + 1}</span>
              <span>{score % 200}/200 XP</span>
            </div>
            <div className="w-full bg-blue-900/50 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${(score % 200) / 2}%` }}
              />
            </div>
          </div>
        </div>

        {/* Hero section */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Brain className="w-16 h-16 text-blue-400" />
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            IEEE HealthCom Quest 2025
          </h1>
          <p className="text-xl text-blue-200 mb-2">
            Explore. Learn. Connect. Compete.
          </p>
          <p className="text-blue-300">
            June 9-11, 2025 | Boston, MA
          </p>
        </div>

        {/* Main navigation cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <button
            onClick={() => setGameState('schedule')}
            className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all hover:scale-105 transform"
          >
            <Calendar className="w-12 h-12 mb-4 text-blue-400" />
            <h3 className="text-xl font-bold mb-2">Schedule</h3>
            <p className="text-sm text-blue-200">Browse sessions & earn points</p>
            <div className="mt-4 text-2xl font-bold text-yellow-400">
              {completedSessions.size}/{conferenceDays.reduce((acc, day) => acc + day.sessions.length, 0)}
            </div>
          </button>

          <button
            onClick={() => setGameState('speakers')}
            className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all hover:scale-105 transform"
          >
            <Users className="w-12 h-12 mb-4 text-purple-400" />
            <h3 className="text-xl font-bold mb-2">Speakers</h3>
            <p className="text-sm text-blue-200">Meet the experts</p>
            <div className="mt-4 text-2xl font-bold text-purple-400">
              {speakers.length}
            </div>
          </button>

          <button
            onClick={() => setGameState('quiz')}
            className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all hover:scale-105 transform"
          >
            <Brain className="w-12 h-12 mb-4 text-green-400" />
            <h3 className="text-xl font-bold mb-2">Quiz</h3>
            <p className="text-sm text-blue-200">Test your knowledge</p>
            <div className="mt-4 text-2xl font-bold text-green-400">
              {quizQuestions.length}
            </div>
          </button>

          <button
            onClick={() => setGameState('badges')}
            className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all hover:scale-105 transform"
          >
            <Trophy className="w-12 h-12 mb-4 text-yellow-400" />
            <h3 className="text-xl font-bold mb-2">Badges</h3>
            <p className="text-sm text-blue-200">Your achievements</p>
            <div className="mt-4 text-2xl font-bold text-yellow-400">
              {unlockedBadges.size}/{badges.length}
            </div>
          </button>
        </div>

        {/* Stats section */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
          <h3 className="text-2xl font-bold mb-4 flex items-center">
            <Activity className="w-6 h-6 mr-2" />
            Your Stats
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400">{completedSessions.size}</div>
              <div className="text-sm text-blue-200">Sessions Attended</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400">{unlockedBadges.size}</div>
              <div className="text-sm text-blue-200">Badges Earned</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">{userProfile.level}</div>
              <div className="text-sm text-blue-200">Current Level</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400">{score}</div>
              <div className="text-sm text-blue-200">Total Points</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Schedule Screen Component
  const ScheduleScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-blue-900 text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={() => setGameState('home')}
            className="bg-white/10 backdrop-blur-lg rounded-lg px-4 py-2 border border-white/20 hover:bg-white/20 transition-all"
          >
            ← Back
          </button>
          <h2 className="text-3xl font-bold">Conference Schedule</h2>
          <div className="text-right">
            <div className="text-2xl font-bold text-yellow-400">{score} pts</div>
          </div>
        </div>

        {/* Schedule days */}
        {conferenceDays.map((day, dayIndex) => (
          <div key={dayIndex} className="mb-8">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-t-xl p-4">
              <h3 className="text-2xl font-bold">{day.day}</h3>
              <p className="text-blue-100">{day.theme}</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-b-xl border border-white/20 border-t-0 p-4 space-y-4">
              {day.sessions.map((session) => (
                <div
                  key={session.id}
                  className={`p-4 rounded-xl border-2 ${sessionColors[session.type]} transition-all hover:scale-102`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold text-blue-300">{session.time}</span>
                        <span className="text-xs bg-white/20 px-2 py-1 rounded-full">{session.type}</span>
                        <span className="text-xs text-blue-300">{session.duration}</span>
                      </div>
                      <h4 className="text-xl font-bold mb-1">{session.title}</h4>
                      <p className="text-sm text-blue-200 mb-2">{session.speaker}</p>
                      <p className="text-sm text-blue-100 mb-2">{session.description}</p>
                      <div className="flex items-center gap-4 text-sm text-blue-300">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {session.room}
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-400" />
                          {session.points} points
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => completeSession(session.id, session.points)}
                      disabled={completedSessions.has(session.id)}
                      className={`ml-4 px-6 py-3 rounded-lg font-semibold transition-all ${
                        completedSessions.has(session.id)
                          ? 'bg-green-500/50 cursor-not-allowed'
                          : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-105'
                      }`}
                    >
                      {completedSessions.has(session.id) ? (
                        <span className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5" />
                          Completed
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <Zap className="w-5 h-5" />
                          Attend
                        </span>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Speakers Screen Component
  const SpeakersScreen = () => {
    useEffect(() => {
      if (!unlockedBadges.has('network-pro')) {
        const newBadges = new Set(unlockedBadges);
        newBadges.add('network-pro');
        setUnlockedBadges(newBadges);
        showNotification('Badge Unlocked: Networking Pro! 🤝');
      }
    }, []);

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-blue-900 text-white p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <button
              onClick={() => setGameState('home')}
              className="bg-white/10 backdrop-blur-lg rounded-lg px-4 py-2 border border-white/20 hover:bg-white/20 transition-all"
            >
              ← Back
            </button>
            <h2 className="text-3xl font-bold">Featured Speakers</h2>
            <div className="w-24"></div>
          </div>

          {/* Speakers grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {speakers.map((speaker) => (
              <div
                key={speaker.id}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all hover:scale-102"
              >
                <div className="flex items-start gap-4">
                  <div className="text-6xl">{speaker.image}</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-1">{speaker.name}</h3>
                    <p className="text-purple-300 text-sm mb-3">{speaker.title}</p>
                    <p className="text-blue-200 text-sm mb-4">{speaker.bio}</p>

                    <div className="mb-3">
                      <div className="text-sm text-blue-300 mb-2">Expertise:</div>
                      <div className="flex flex-wrap gap-2">
                        {speaker.expertise.map((skill, index) => (
                          <span
                            key={index}
                            className="bg-blue-500/30 px-3 py-1 rounded-full text-xs"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-yellow-400">
                      <Book className="w-4 h-4" />
                      <span>{speaker.sessions} Sessions</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Quiz Screen Component
  const QuizScreen = () => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [showResult, setShowResult] = useState(false);
    const [result, setResult] = useState(null);
    const [quizCompleted, setQuizCompleted] = useState(false);

    const handleAnswerSelect = (answerIndex) => {
      setSelectedAnswer(answerIndex);
    };

    const handleSubmit = () => {
      const res = submitQuiz(quizQuestions[currentQuestion].id, selectedAnswer);
      setResult(res);
      setShowResult(true);
    };

    const handleNext = () => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
        setResult(null);
      } else {
        setQuizCompleted(true);
        if (!unlockedBadges.has('quiz-master')) {
          const newBadges = new Set(unlockedBadges);
          newBadges.add('quiz-master');
          setUnlockedBadges(newBadges);
        }
      }
    };

    const question = quizQuestions[currentQuestion];

    if (quizCompleted) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-blue-900 text-white p-6 flex items-center justify-center">
          <div className="max-w-2xl w-full">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 text-center">
              <Trophy className="w-24 h-24 text-yellow-400 mx-auto mb-4" />
              <h2 className="text-4xl font-bold mb-4">Quiz Complete!</h2>
              <p className="text-xl text-blue-200 mb-6">
                You've completed all quiz questions!
              </p>
              <button
                onClick={() => setGameState('home')}
                className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-3 rounded-lg font-semibold hover:scale-105 transition-all"
              >
                Return Home
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-blue-900 text-white p-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <button
              onClick={() => setGameState('home')}
              className="bg-white/10 backdrop-blur-lg rounded-lg px-4 py-2 border border-white/20 hover:bg-white/20 transition-all"
            >
              ← Back
            </button>
            <h2 className="text-3xl font-bold">Knowledge Quiz</h2>
            <div className="text-right">
              <div className="text-2xl font-bold text-yellow-400">{score} pts</div>
            </div>
          </div>

          {/* Progress */}
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span>Question {currentQuestion + 1} of {quizQuestions.length}</span>
              <span className="text-yellow-400">{question.points} points</span>
            </div>
            <div className="w-full bg-blue-900/50 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question card */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
            <div className="mb-6">
              <span className="bg-purple-500/30 px-3 py-1 rounded-full text-sm">
                {question.category}
              </span>
            </div>

            <h3 className="text-2xl font-bold mb-6">{question.question}</h3>

            <div className="space-y-3 mb-6">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showResult}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                    selectedAnswer === index
                      ? 'bg-blue-500/30 border-blue-400'
                      : 'bg-white/5 border-white/20 hover:bg-white/10'
                  } ${
                    showResult && index === question.correct
                      ? 'bg-green-500/30 border-green-400'
                      : ''
                  } ${
                    showResult && selectedAnswer === index && index !== question.correct
                      ? 'bg-red-500/30 border-red-400'
                      : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      selectedAnswer === index ? 'border-blue-400 bg-blue-400' : 'border-white/40'
                    }`}>
                      {selectedAnswer === index && <div className="w-3 h-3 bg-white rounded-full"></div>}
                    </div>
                    <span>{option}</span>
                  </div>
                </button>
              ))}
            </div>

            {showResult && (
              <div className={`p-4 rounded-xl mb-6 ${
                result.correct ? 'bg-green-500/20 border-2 border-green-500/50' : 'bg-red-500/20 border-2 border-red-500/50'
              }`}>
                <div className="flex items-center gap-2 mb-2">
                  {result.correct ? (
                    <>
                      <CheckCircle className="w-6 h-6 text-green-400" />
                      <span className="font-bold text-green-400">Correct!</span>
                    </>
                  ) : (
                    <>
                      <Target className="w-6 h-6 text-red-400" />
                      <span className="font-bold text-red-400">Incorrect</span>
                    </>
                  )}
                </div>
                <p className="text-sm">{result.explanation}</p>
              </div>
            )}

            <div className="flex justify-end">
              {!showResult ? (
                <button
                  onClick={handleSubmit}
                  disabled={selectedAnswer === null}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-3 rounded-lg font-semibold hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  Submit Answer
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-3 rounded-lg font-semibold hover:scale-105 transition-all"
                >
                  {currentQuestion < quizQuestions.length - 1 ? 'Next Question' : 'Finish Quiz'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Badges Screen Component
  const BadgesScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-blue-900 text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={() => setGameState('home')}
            className="bg-white/10 backdrop-blur-lg rounded-lg px-4 py-2 border border-white/20 hover:bg-white/20 transition-all"
          >
            ← Back
          </button>
          <h2 className="text-3xl font-bold">Your Badges</h2>
          <div className="text-right">
            <div className="text-2xl font-bold text-yellow-400">
              {unlockedBadges.size}/{badges.length}
            </div>
          </div>
        </div>

        {/* Badges grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {badges.map((badge) => {
            const isUnlocked = unlockedBadges.has(badge.id);
            return (
              <div
                key={badge.id}
                className={`bg-white/10 backdrop-blur-lg rounded-2xl p-6 border-2 transition-all ${
                  isUnlocked
                    ? 'border-yellow-400/50 hover:scale-105'
                    : 'border-white/20 opacity-50'
                }`}
              >
                <div className="text-center">
                  <div className="text-6xl mb-4">{isUnlocked ? badge.icon : '🔒'}</div>
                  <h3 className="text-xl font-bold mb-2">{badge.name}</h3>
                  <p className="text-sm text-blue-200 mb-4">{badge.requirement}</p>
                  {isUnlocked ? (
                    <div className="bg-green-500/20 px-4 py-2 rounded-lg border border-green-500/50">
                      <span className="text-green-400 font-semibold">Unlocked!</span>
                    </div>
                  ) : (
                    <div className="bg-white/5 px-4 py-2 rounded-lg border border-white/20">
                      <span className="text-blue-300 text-sm">Keep exploring to unlock</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Achievement stats */}
        <div className="mt-8 bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
          <h3 className="text-2xl font-bold mb-4">Achievement Progress</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Overall Completion</span>
                <span>{Math.round((unlockedBadges.size / badges.length) * 100)}%</span>
              </div>
              <div className="w-full bg-blue-900/50 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-yellow-500 to-orange-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(unlockedBadges.size / badges.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Main render
  return (
    <div className="font-sans antialiased">
      {gameState === 'home' && <HomeScreen />}
      {gameState === 'schedule' && <ScheduleScreen />}
      {gameState === 'speakers' && <SpeakersScreen />}
      {gameState === 'quiz' && <QuizScreen />}
      {gameState === 'badges' && <BadgesScreen />}
    </div>
  );
};

export default HealthComQuest;
