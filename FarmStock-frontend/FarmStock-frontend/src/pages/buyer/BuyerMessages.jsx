import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { MessageSquare, Send, Search } from 'lucide-react';

const DEMO_CONVERSATIONS = [
  {
    id: 1, name: 'Ramesh Farm', role: 'Farmer', avatar: 'RF', time: '11:20 AM', unread: 1,
    lastMessage: 'Your order is ready for pickup',
    messages: [
      { id: 1, sender: 'me',   text: 'Hi, is the order confirmed?',          time: '11:00 AM' },
      { id: 2, sender: 'them', text: 'Yes! Your order is ready for pickup.',  time: '11:20 AM' },
    ],
  },
  {
    id: 2, name: 'FarmStock Support', role: 'Support', avatar: 'FS', time: 'Yesterday', unread: 0,
    lastMessage: 'Welcome to FarmStock!',
    messages: [
      { id: 1, sender: 'them', text: 'Welcome to FarmStock! How can we help?', time: 'Yesterday' },
    ],
  },
];

const BuyerMessages = () => {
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
        : c)
    );
    setSelected(prev => ({ ...prev, messages: [...prev.messages, msg] }));
    setNewMessage('');
  };

  const filtered = conversations.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <DashboardLayout>
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
          <p className="text-gray-600 mt-1">Chat with farmers and support</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden" style={{ height: '600px' }}>
          <div className="flex h-full">
            <div className="w-72 border-r border-gray-200 flex flex-col">
              <div className="p-3 border-b border-gray-100">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 outline-none" />
                </div>
              </div>
              <div className="flex-1 overflow-y-auto">
                {filtered.map(convo => (
                  <button key={convo.id} onClick={() => setSelected(convo)}
                    className={`w-full flex items-start p-4 hover:bg-gray-50 border-b border-gray-50 text-left transition ${selected?.id === convo.id ? 'bg-primary-50 border-l-4 border-l-primary-600' : ''}`}>
                    <div className="w-9 h-9 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-xs font-bold mr-3 flex-shrink-0">{convo.avatar}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between">
                        <span className="font-semibold text-sm truncate">{convo.name}</span>
                        <span className="text-xs text-gray-400 ml-1">{convo.time}</span>
                      </div>
                      <p className="text-xs text-gray-500 truncate">{convo.lastMessage}</p>
                    </div>
                    {convo.unread > 0 && <span className="ml-1 w-4 h-4 bg-primary-600 text-white text-xs rounded-full flex items-center justify-center">{convo.unread}</span>}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1 flex flex-col">
              {selected ? (
                <>
                  <div className="p-4 border-b border-gray-200 flex items-center space-x-3">
                    <div className="w-9 h-9 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-xs font-bold">{selected.avatar}</div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{selected.name}</p>
                      <p className="text-xs text-gray-500">{selected.role}</p>
                    </div>
                  </div>
                  <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {selected.messages.map(msg => (
                      <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs px-4 py-2 rounded-2xl text-sm ${msg.sender === 'me' ? 'bg-primary-600 text-white rounded-br-sm' : 'bg-gray-100 text-gray-800 rounded-bl-sm'}`}>
                          <p>{msg.text}</p>
                          <p className={`text-xs mt-1 ${msg.sender === 'me' ? 'text-primary-200' : 'text-gray-400'}`}>{msg.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 border-t border-gray-200 flex space-x-2">
                    <input type="text" value={newMessage} onChange={e => setNewMessage(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSend()}
                      placeholder="Type a message..." className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none text-sm" />
                    <button onClick={handleSend} className="bg-primary-600 text-white p-2 rounded-lg hover:bg-primary-700 transition"><Send className="w-4 h-4" /></button>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center text-center text-gray-400">
                  <div><MessageSquare className="w-12 h-12 mx-auto mb-3" /><p>Select a conversation</p></div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default BuyerMessages;
