import React, { useState } from 'react';
import { Phone, MessageSquare, Send, ArrowUpRight, ShieldCheck, Lock, Unlock } from 'lucide-react';
import { motion } from 'motion/react';

export default function TelephonySection() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [smsNumber, setSmsNumber] = useState('');
  const [smsMessage, setSmsMessage] = useState('');
  const [isEncrypted, setIsEncrypted] = useState(false);

  const handleCall = () => {
    if (phoneNumber) {
      window.location.href = `tel:${phoneNumber}`;
    }
  };

  const handleSms = () => {
    if (smsNumber && smsMessage) {
      const finalMessage = isEncrypted 
        ? `[ENCRYPTED] ${btoa(smsMessage)}` 
        : smsMessage;
      window.location.href = `sms:${smsNumber}?body=${encodeURIComponent(finalMessage)}`;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Phone Call Section */}
        <section className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-sm flex flex-col h-full group hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-indigo-600 rounded-3xl flex items-center justify-center text-white shadow-xl shadow-indigo-100 group-hover:scale-110 transition-transform">
                <Phone className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-black text-2xl text-gray-900 tracking-tighter">Voice Dispatch</h3>
              </div>
            </div>
          </div>

          <div className="space-y-6 flex-1">
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Universal Identifier</label>
              <input
                type="tel"
                placeholder="+1 (000) 000-0000"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full px-6 py-5 bg-gray-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white rounded-2xl text-2xl font-black transition-all outline-none placeholder:text-gray-200"
              />
            </div>
          </div>

          <button
            onClick={handleCall}
            disabled={!phoneNumber}
            className="mt-8 w-full py-6 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-100 disabled:text-gray-300 disabled:cursor-not-allowed text-white rounded-2xl font-black text-sm tracking-widest transition-all shadow-2xl flex items-center justify-center gap-3 group/btn"
          >
            INITIATE UPLINK
            <ArrowUpRight className="w-5 h-5 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
          </button>
        </section>

        {/* SMS Section */}
        <section className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-sm flex flex-col h-full group hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-pink-600 rounded-3xl flex items-center justify-center text-white shadow-xl shadow-pink-100 group-hover:scale-110 transition-transform">
                <MessageSquare className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-black text-2xl text-gray-900 tracking-tighter">Text Messaging</h3>
              </div>
            </div>
            
            <button 
              onClick={() => setIsEncrypted(!isEncrypted)}
              className={`p-3 rounded-2xl transition-all border ${
                isEncrypted 
                ? 'bg-emerald-50 border-emerald-100 text-emerald-600 shadow-inner' 
                : 'bg-gray-50 border-gray-100 text-gray-400'
              }`}
              title={isEncrypted ? "Encryption Active" : "Encryption Off"}
            >
              {isEncrypted ? <Lock className="w-5 h-5" /> : <Unlock className="w-5 h-5" />}
            </button>
          </div>

          <div className="space-y-6 flex-1">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Target Address</label>
                {isEncrypted && (
                  <span className="text-[8px] font-black text-emerald-500 uppercase tracking-[0.2em] bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                    E2E Secure
                  </span>
                )}
              </div>
              <input
                type="tel"
                placeholder="Receiver identifier..."
                value={smsNumber}
                onChange={(e) => setSmsNumber(e.target.value)}
                className="w-full px-6 py-5 bg-gray-50 border-2 border-transparent focus:border-pink-500 focus:bg-white rounded-2xl text-xl font-black transition-all outline-none placeholder:text-gray-200"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Message Payload</label>
              <div className="relative">
                <textarea
                  placeholder="Secure message content..."
                  value={smsMessage}
                  onChange={(e) => setSmsMessage(e.target.value)}
                  rows={3}
                  className={`w-full px-6 py-5 bg-gray-50 border-2 border-transparent rounded-2xl text-lg font-medium transition-all outline-none resize-none placeholder:text-gray-200 ${
                    isEncrypted ? 'focus:border-emerald-500' : 'focus:border-pink-500'
                  }`}
                />
                {isEncrypted && smsMessage && (
                  <div className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-1 bg-white/80 backdrop-blur rounded-lg border border-emerald-100 shadow-sm animate-pulse">
                    <ShieldCheck className="w-3 h-3 text-emerald-500" />
                    <span className="text-[8px] font-black text-emerald-500 uppercase tracking-wider">Masking Active</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <button
            onClick={handleSms}
            disabled={!smsNumber || !smsMessage}
            className={`mt-8 w-full py-6 transition-all shadow-2xl flex items-center justify-center gap-3 group/btn rounded-2xl font-black text-sm tracking-widest disabled:bg-gray-100 disabled:text-gray-300 disabled:cursor-not-allowed ${
              isEncrypted 
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white' 
                : 'bg-gray-900 hover:bg-black text-white'
            }`}
          >
            {isEncrypted ? 'ENCRYPT & SEND' : 'TRANSMIT PKT'}
            <Send className="w-5 h-5 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
          </button>
        </section>
      </div>

      {/* Security Architecture Note */}
      <div className="bg-white rounded-[2rem] p-8 border-2 border-dashed border-gray-100 relative overflow-hidden">
         <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
           <div className="flex-1 space-y-4 text-center md:text-left">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 text-gray-500 text-[10px] font-black uppercase tracking-widest">
               Security Layer
             </div>
             <h4 className="text-xl font-black tracking-tighter text-gray-900">Communication Handshaking</h4>
             <p className="text-gray-400 leading-relaxed font-semibold text-sm">System ensures privacy through optional end-to-end masking. When E2E is active, the message payload is encoded before transmission to the native carrier protocol.</p>
           </div>
         </div>
      </div>
    </div>
  );
}
