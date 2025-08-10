import React, { useEffect, useRef, useState } from 'react';
import './App.css';

function App() {
  const ws = useRef(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    ws.current = new WebSocket('ws://localhost:8080');

    ws.current.onopen = () => {
      console.log("✅ WebSocket connected!");
    };

    ws.current.onmessage = async (event) => {
      try {
        const raw = event.data instanceof Blob ? await event.data.text() : event.data;
        const json = JSON.parse(raw);

        if (json.message) {
          setMessages(prev => [...prev, json.message]);
        }
      } catch (error) {
        console.error("❌ Error parsing message:", error);
      }
    };

    return () => {
      ws.current?.close();
    };
  }, []);

  const sendMessage = () => {
    if (input.trim() && ws.current?.readyState === WebSocket.OPEN) {
      ws.current.send(input);
      setInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') sendMessage();
  };

  return (
    <div className="chat-container">
      <div className="header">ChatMe</div>
      <div className="messages">
        {messages.map((msg, idx) => (
          <div key={idx} className={`message-bubble ${msg.startsWith("✅ Server") ? 'server' : 'user'}`}>
            {msg}
          </div>
        ))}
      </div>
      <div className="input-area">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Chat here..."
        />
        <button onClick={sendMessage}>➤</button>
      </div>
    </div>
  );
}

export default App;
