import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { type AppDispatch, type RootState } from '../../app/store';
import { logInteraction } from '../api/apiSlice';
import { Send, Bot } from 'lucide-react';

export const ChatInterface: React.FC = () => {
    const [input, setInput] = useState('');
    const dispatch = useDispatch<AppDispatch>();
    const { messages, isLoading, error } = useSelector((state: RootState) => state.chat);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userInput = input;
        setInput('');

        // Dispatch async thunk
        await dispatch(logInteraction(userInput));
    };

    return (
        <>
            {/* Header */}
            <div className="p-4 border-b border-slate-100 flex items-center space-x-2 bg-slate-50">
                <div className="p-1.5 bg-blue-100 rounded-full">
                    <Bot className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                    <h2 className="text-sm font-semibold text-slate-800">AI Assistant</h2>
                    <p className="text-xs text-slate-500">Log interaction via chat</p>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                            className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm ${msg.role === 'user'
                                ? 'bg-blue-600 text-white rounded-br-none'
                                : 'bg-white text-slate-700 border border-slate-200 rounded-bl-none'
                                }`}
                        >
                            {msg.content}
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex justify-start">
                        <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-none px-4 py-3 shadow-sm">
                            <div className="flex space-x-1">
                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                            </div>
                        </div>
                    </div>
                )}
                {error && (
                    <div className="text-center text-xs text-red-500 my-2">
                        {error}
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-slate-200">
                <form onSubmit={handleSubmit} className="relative">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Describe interaction..."
                        className="w-full pl-4 pr-24 py-3 border border-slate-200 rounded-lg bg-slate-50 text-slate-700 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={!input.trim() || isLoading}
                        className={`absolute right-2 top-2 px-4 py-1.5 rounded-md flex items-center text-sm font-medium transition-colors ${!input.trim() || isLoading
                            ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                            : 'bg-slate-700 text-white hover:bg-slate-800 shadow-sm'
                            }`}
                    >
                        <Send className="h-4 w-4 mr-2" /> Log
                    </button>
                </form>
            </div>
        </>
    );
};
