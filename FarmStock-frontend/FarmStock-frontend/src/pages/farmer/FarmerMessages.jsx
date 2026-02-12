import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { MessageSquare, Send, Search } from 'lucide-react';

const DEMO_CONVERSATIONS = [
  {
    id: 1,
    name: 'Ravi Kumar',
    role: 'Buyer',
    lastMessage: 'Can I get 50 kg of Organic Tomatoes?',
    time: '10:30 AM',
    unread: 2,
    avatar: 'RK',
    messages: [
      { id: 1, sender: 'them', text: 'Hi! Are Organic Tomatoes available?', time: '10:15 AM' },
      { id: 2, sender: 'them', text: 'Can I get 50 kg of Organic Tomatoes?', time: '10:30 AM' },
    ],
  },
  {
    id: 2,
    name: 'Meena Devi',
    role: 'Buyer',
    lastMessage: 'Thank you for the delivery!',
    time: 'Yesterday',
    unread: 0,
    avatar: 'MD',
    messages: [
      { id: 1, sender: 'me',   text: 'Your order has been dispatched.',    time: 'Yesterday' },
      { id: 2, sender: 'them', text: 'Thank you for the delivery!',         time: 'Yesterday' },
    ],
  },
  {
    id: 3,
    name: 'FarmStock Support',
    role: 'Support',
    lastMessage: 'How can we help you today?',
    time: '2 days ago',
    unread: 0,
    avatar: 'FS',
    messages: [
      { id: 1, sender: 'them', text: 'Welcome to FarmStock! How can we help you today?', time: '2 days ago' },
    ],
  },
];

const FarmerMessages = () => {
  const [conversations, setConversations] = useState(DEMO_CONVERSATIONS);
  const [selected, setSelected] = useState(conversations[0]);
  const [newMessage, setNewMessage] = useState('');
  const [search, setSearch] = useState('');

  const handleSend = () => {
    if (!newMessage.trim()) return;
    const msg = { id: Date.now(), sender: 'me', text: newMessage, time: 'Now' };
    setConversations(prev =>
      prev.map(c => c.id === selected.id
        ? { ...c, messages: [...c.messages, msg], lastMessage: newMessage, time: 'Now' }
        : c
      )
    );
    setSelected(prev => ({ ...prev, messages: [...prev.messages, msg] }));
    setNewMessage('');
  };

  const filteredConvos = conversations.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
          <p className="text-gray-600 mt-1">Chat with buyers and support</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden" style={{ height: '600px' }}>
          <div className="flex h-full">
            {/* Sidebar */}
            <div className="w-80 border-r border-gray-200 flex flex-col">
              <div className="p-4 border-b border-gray-100">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search messages..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 outline-none"
                  />
                </div>
              </div>
              <div className="flex-1 overflow-y-auto">
                {filteredConvos.map(convo => (
                  <button
                    key={convo.id}
                    onClick={() => { setSelected(convo); }}
                    className={`w-full flex items-start p-4 hover:bg-gray-50 transition text-left border-b border-gray-50 ${
                      selected?.id === convo.id ? 'bg-primary-50 border-l-4 border-l-primary-600' : ''
                    }`}
                  >
                    <div className="w-10 h-10 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mr-3">
                      {convo.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-sm text-gray-900 truncate">{convo.name}</span>
                        <span className="text-xs text-gray-400 flex-shrink-0 ml-1">{convo.time}</span>
                      </div>
                      <p className="text-xs text-gray-500 truncate mt-0.5">{convo.lastMessage}</p>
                    </div>
                    {convo.unread > 0 && (
                      <span className="ml-2 w-5 h-5 bg-primary-600 text-white text-xs rounded-full flex items-center justify-center flex-shrink-0">
                        {convo.unread}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col">
              {selected ? (
                <>
                  {/* Chat Header */}
                  <div className="p-4 border-b border-gray-200 flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-bold">
                      {selected.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{selected.name}</p>
                      <p className="text-xs text-gray-500">{selected.role}</p>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {selected.messages.map(msg => (
                      <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs px-4 py-2 rounded-2xl text-sm ${
                          msg.sender === 'me'
                            ? 'bg-primary-600 text-white rounded-br-sm'
                            : 'bg-gray-100 text-gray-800 rounded-bl-sm'
                        }`}>
                          <p>{msg.text}</p>
                          <p className={`text-xs mt-1 ${msg.sender === 'me' ? 'text-primary-200' : 'text-gray-400'}`}>
                            {msg.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Input */}
                  <div className="p-4 border-t border-gray-200 flex space-x-3">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={e => setNewMessage(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleSend()}
                      placeholder="Type a message..."
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none text-sm"
                    />
                    <button
                      onClick={handleSend}
                      className="bg-primary-600 text-white p-2 rounded-lg hover:bg-primary-700 transition"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <MessageSquare className="w-12 h-12 mx-auto mb-3" />
                    <p>Select a conversation to start chatting</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default FarmerMessages;
