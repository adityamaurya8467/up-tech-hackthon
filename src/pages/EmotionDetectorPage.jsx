import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaHeart, FaMusic, FaClock, FaMicrophone, FaPaperPlane, FaHome, FaComments, FaStar } from "react-icons/fa";
import DarkModeToggle from "../components/DarkModeToggle"; // make sure this path is correct
import { useDarkMode } from "../context/DarkModeContext"; // custom hook to access dark mode

const EmotionDetectorPage = () => {
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'myra', text: 'Hi there! I\'m Myra, your spiritual companion. Say "Hey Myra" to wake me up, and I\'ll detect your emotions and respond accordingly. How are you feeling today?' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isAwake, setIsAwake] = useState(false);
  const [currentEmotion, setCurrentEmotion] = useState('neutral');
  const [showMusicPlayer, setShowMusicPlayer] = useState(false);
  const [showAlarmSetter, setShowAlarmSetter] = useState(false);
  const [alarmTime, setAlarmTime] = useState('');

  const { darkMode } = useDarkMode(); // context value
  const navigate = useNavigate();

  const emotions = {
    happy: { color: 'text-yellow-500', icon: '😊' },
    sad: { color: 'text-blue-500', icon: '😢' },
    angry: { color: 'text-red-500', icon: '😠' },
    surprised: { color: 'text-purple-500', icon: '😲' },
    neutral: { color: 'text-gray-500', icon: '😐' },
    love: { color: 'text-pink-500', icon: '😍' }
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const newMessage = { sender: 'user', text: inputText };
    setMessages([...messages, newMessage]);

    if (inputText.toLowerCase().includes('hey myra') && !isAwake) {
      setIsAwake(true);
      setTimeout(() => {
        const response = {
          sender: 'myra',
          text: 'I\'m here for you! I can sense you\'re feeling a bit down today. Would you like some uplifting music or just talk?'
        };
        setMessages(prev => [...prev, response]);
        setCurrentEmotion('sad');
      }, 1000);
    } else if (isAwake) {
      setTimeout(() => {
        let detectedEmotion = 'neutral';
        let responseText = '';

        const lower = inputText.toLowerCase();
        if (lower.includes('happy') || lower.includes('good')) {
          detectedEmotion = 'happy';
          responseText = 'I can feel your happiness! Your joy brightens my day too!';
        } else if (lower.includes('sad') || lower.includes('bad')) {
          detectedEmotion = 'sad';
          responseText = 'I sense you\'re feeling down. Would you like some comforting music?';
        } else if (lower.includes('angry') || lower.includes('mad')) {
          detectedEmotion = 'angry';
          responseText = 'I can feel your frustration. Take a deep breath. What\'s bothering you?';
        } else if (lower.includes('love') || lower.includes('like')) {
          detectedEmotion = 'love';
          responseText = 'I feel the love too! You mean a lot to me.';
        } else if (lower.includes('music')) {
          detectedEmotion = 'happy';
          responseText = 'Great choice! Playing some music that matches your mood.';
          setShowMusicPlayer(true);
        } else if (lower.includes('alarm')) {
          detectedEmotion = 'neutral';
          responseText = 'Sure! What time would you like to wake up?';
          setShowAlarmSetter(true);
        } else {
          responseText = 'I\'m listening. Tell me more about what\'s on your mind.';
        }

        setCurrentEmotion(detectedEmotion);
        const response = { sender: 'myra', text: responseText };
        setMessages(prev => [...prev, response]);
      }, 1000);
    }

    setInputText('');
  };

  const handleSetAlarm = () => {
    if (alarmTime) {
      const response = {
        sender: 'myra',
        text: `Alarm set for ${alarmTime}. I'll make sure to wake you up gently.`
      };
      setMessages(prev => [...prev, response]);
      setShowAlarmSetter(false);
      setAlarmTime('');
    }
  };

  const handleListen = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      if (!isAwake) {
        setIsAwake(true);
        const response = {
          sender: 'myra',
          text: 'I\'m here for you! How are you feeling today?'
        };
        setMessages(prev => [...prev, response]);
        setCurrentEmotion('neutral');
      }
    }, 2000);
  };

  return (
    <div className="flex flex-col h-screen relative">
      <div className="absolute top-4 right-4 z-10">
        <DarkModeToggle />
      </div>

      <header className={`p-4 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-md`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-full ${isAwake ? 'bg-gradient-to-r from-purple-500 to-pink-500' : 'bg-gray-400'}`}>
              <FaHeart className="text-white text-xl" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Myra</h1>
              <p className={`text-xs ${isAwake ? 'text-green-500' : 'text-gray-500'}`}>
                {isAwake ? 'Active' : 'Sleeping - Say "Hey Myra" to wake me up'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <span className={`text-2xl ${emotions[currentEmotion].color}`}>
              {emotions[currentEmotion].icon}
            </span>
            <span className="text-sm font-medium capitalize">{currentEmotion}</span>
          </div>
        </div>
      </header>

      {/* Chat Window */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs px-4 py-2 rounded-2xl ${
                message.sender === 'user'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                  : darkMode ? 'bg-gray-700 text-white' : 'bg-gray-200 text-black'
              }`}
            >
              {message.text}
            </div>
          </div>
        ))}

        {/* Music Player */}
        {showMusicPlayer && (
          <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-md`}>
            <div className="flex items-center space-x-3">
              <FaMusic className="text-purple-500 text-xl" />
              <div className="flex-1">
                <p className="font-medium">Now Playing: Mood Booster Playlist</p>
                <div className="w-full bg-gray-300 rounded-full h-2 mt-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: '40%' }}></div>
                </div>
              </div>
              <button onClick={() => setShowMusicPlayer(false)} className="text-gray-500 hover:text-gray-700">
                ×
              </button>
            </div>
          </div>
        )}

        {/* Alarm Setter */}
        {showAlarmSetter && (
          <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-md`}>
            <div className="flex items-center space-x-3">
              <FaClock className="text-purple-500 text-xl" />
              <input
                type="time"
                value={alarmTime}
                onChange={(e) => setAlarmTime(e.target.value)}
                className={`px-3 py-2 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'}`}
              />
              <button
                onClick={handleSetAlarm}
                className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600"
              >
                Set
              </button>
              <button onClick={() => setShowAlarmSetter(false)} className="text-gray-500 hover:text-gray-700">
                ×
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Input Field */}
      <div className={`p-4 ${darkMode ? 'bg-gray-800' : 'bg-white'} border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleListen}
            className={`p-3 rounded-full ${isListening ? 'bg-red-500 animate-pulse' : 'bg-purple-500'} text-white`}
          >
            <FaMicrophone />
          </button>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type your message..."
            className={`flex-1 px-4 py-3 rounded-full border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-100 border-gray-300'} focus:outline-none focus:ring-2 focus:ring-purple-500`}
          />
          <button onClick={handleSendMessage} className="p-3 rounded-full bg-purple-500 text-white">
            <FaPaperPlane />
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className={`flex justify-around p-2 ${darkMode ? 'bg-gray-800' : 'bg-white'} border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <Link to="/" className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}>
          <FaHome className="text-xl" />
        </Link>
        <Link to="/emotion-detector" className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}>
          <FaComments className="text-xl" />
        </Link>
        <Link to="/feedback" className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}>
          <FaStar className="text-xl" />
        </Link>
      </nav>
    </div>
  );
};

export default EmotionDetectorPage;
