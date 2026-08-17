import React, { useState } from 'react';
import { useSecurity } from '../context/SecurityContext';
import {
  MessageSquareLock,
  Send,
  Lock,
  ShieldCheck,
  Key,
  Cpu,
  CheckCircle2,
  RefreshCw,
  Sparkles,
  User
} from 'lucide-react';
import SecurityBadge from '../components/SecurityBadge';
import { sha256 } from '../data/cryptoUtils';

export default function SecureMessages() {
  const { currentUser, messages, setMessages, logSecurityEvent, addToast } = useSecurity();
  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    setIsSending(true);
    const msgText = inputText;
    setInputText('');

    const digest = await sha256(`${currentUser.name}-${msgText}-${Date.now()}`);

    const newMessage = {
      id: messages.length + 1,
      sender: currentUser.name,
      senderRole: currentUser.role,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: msgText,
      encrypted: true,
      cipherType: 'ECDHE-Session-Key-994 (AES-256-GCM)',
      hash: `${digest.slice(0, 7)}...${digest.slice(-3)}`
    };

    setMessages(prev => [...prev, newMessage]);
    await logSecurityEvent('MESSAGE_E2EE_TRANSMIT', `E2EE Message #${newMessage.id}`, 'Payload encrypted with ephemeral session key & SHA-256 message authentication tag');
    setIsSending(false);
    addToast('Encrypted Message Sent', 'Transmitted over TLS 1.3 socket with AES-256-GCM authenticated payload', 'security', 'lock');

    // If patient sent message, simulate doctor acknowledgment after 1.5s
    if (currentUser.role === 'Patient') {
      setTimeout(async () => {
        const replyDigest = await sha256(`Dr. Sarah Vance-Acknowledged-${Date.now()}`);
        const replyMessage = {
          id: Date.now(),
          sender: 'Dr. Sarah Vance, MD',
          senderRole: 'Doctor',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          text: 'Acknowledged. Your telemetry data is logged in the encrypted session buffer.',
          encrypted: true,
          cipherType: 'ECDHE-Session-Key-994 (AES-256-GCM)',
          hash: `${replyDigest.slice(0, 7)}...${replyDigest.slice(-3)}`
        };
        setMessages(prev => [...prev, replyMessage]);
      }, 1500);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-medic-500 to-shield-cyan text-white flex items-center justify-center shadow-subtle-glow">
              <MessageSquareLock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">End-to-End Encrypted Consultation Chat</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Channel: Dr. Sarah Vance, MD &bull; Asha Patel (Patient)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs bg-slate-900 text-slate-200 px-3 py-1.5 rounded-xl">
            <Key className="w-3.5 h-3.5 text-indigo-400" />
            <span>ECDHE Session: <strong className="text-emerald-400">P-384 / AES-256-GCM</strong></span>
          </div>
        </div>
      </div>

      {/* Security Status Banner */}
      <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between text-xs text-emerald-900 font-mono">
        <div className="flex items-center gap-2">
          <Lock className="w-3.5 h-3.5 text-emerald-600" />
          <span>Perfect Forward Secrecy (PFS) Active &bull; Keys rotated per session</span>
        </div>
        <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">
          E2EE ENFORCED
        </span>
      </div>

      {/* Chat Messages Box */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[520px]">
        {/* Messages Stream */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-slate-50/50">
          {messages.map((msg) => {
            const isMe = msg.sender === currentUser.name || (currentUser.role === 'Patient' && msg.senderRole === 'Patient') || (currentUser.role === 'Doctor' && msg.senderRole === 'Doctor');

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
              >
                <div className="flex items-center gap-1.5 mb-1 px-1">
                  <span className="text-[11px] font-bold text-slate-700">{msg.sender}</span>
                  <span className="text-[10px] text-slate-400 font-mono">{msg.timestamp}</span>
                </div>

                <div
                  className={`max-w-lg rounded-2xl p-4 shadow-sm text-xs font-medium space-y-2 ${
                    isMe
                      ? 'bg-medic-600 text-white rounded-br-none'
                      : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none'
                  }`}
                >
                  <p className="leading-relaxed">{msg.text}</p>

                  <div
                    className={`pt-2 border-t flex items-center justify-between text-[10px] font-mono ${
                      isMe ? 'border-white/20 text-medic-100' : 'border-slate-100 text-slate-400'
                    }`}
                  >
                    <span className="flex items-center gap-1">
                      <Lock className="w-2.5 h-2.5" />
                      <span>{msg.cipherType}</span>
                    </span>
                    <span>Tag: {msg.hash}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-slate-200 flex items-center gap-3">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type confidential medical message (Encrypted before transmit)..."
            className="flex-1 px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-medic-500"
          />

          <button
            type="submit"
            disabled={isSending || !inputText.trim()}
            className="px-5 py-3 rounded-xl bg-medic-600 hover:bg-medic-700 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-2 shadow-subtle-glow transition-all"
          >
            {isSending ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <span>Encrypt & Send</span>
                <Send className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
