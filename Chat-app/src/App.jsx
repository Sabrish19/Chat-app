//App/jsx
import { useEffect, useState, useRef } from 'react';
import './App.css';
import { io } from 'socket.io-client';

const socket = io('http://localhost:3000');

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [username, setUsername] = useState('');
  const chatEndRef = useRef(null);

 const promptedRef = useRef(false);

useEffect(() => {
  if (!promptedRef.current) {
    const name = prompt("Enter your username:");
    setUsername(name || 'Anonymous');
    promptedRef.current = true;
  }

  socket.on('chat message', (data) => {
    setMessages((prev) => [...prev, data]);
  });

  return () => {
    socket.off('chat message');
  };
}, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = () => {
    if (input.trim() !== '') {
      const messageData = {
        user: username,
        text: input,
      };
      socket.emit('chat message', messageData);
      setInput('');
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-box">
        <h2 className="chat-header">☁ React Chat App using Socket.io</h2>
        <div className="message-list">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`message-bubble ${
                msg.user === username ? 'self' : 'other'
              }`}
            >
              <strong>{msg.user}:</strong> {msg.text}
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>
        <div className="chat-input">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
            placeholder="Enter your message"
          />
          <button onClick={send}>Send</button>
        </div>
      </div>
    </div>
  );
}

export default App;