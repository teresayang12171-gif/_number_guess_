/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCw, Send, Target, Hash } from 'lucide-react';

export default function App() {
  const [target, setTarget] = useState<number>(0);
  const [guess, setGuess] = useState<string>('');
  const [message, setMessage] = useState<string>('請輸入 1 到 100 之間的數字');
  const [count, setCount] = useState<number>(0);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  const [lastGuess, setLastGuess] = useState<number | null>(null);
  const [minRange, setMinRange] = useState<number>(1);
  const [maxRange, setMaxRange] = useState<number>(100);
  const [history, setHistory] = useState<{ value: number; result: 'high' | 'low' | 'correct' }[]>([]);

  // 初始化遊戲
  const initGame = useCallback(() => {
    setTarget(Math.floor(Math.random() * 100) + 1);
    setGuess('');
    setMessage('請輸入 1 到 100 之間的數字');
    setCount(0);
    setIsGameOver(false);
    setLastGuess(null);
    setMinRange(1);
    setMaxRange(100);
    setHistory([]);
  }, []);

  useEffect(() => {
    initGame();
  }, [initGame]);

  const handleGuess = () => {
    const num = parseInt(guess);
    if (isNaN(num) || num < 1 || num > 100) {
      setMessage('請輸入有效的 1-100 數字！');
      return;
    }

    if (num < minRange || num > maxRange) {
      setMessage(`請輸入當前範圍 ${minRange}-${maxRange} 內的數字！`);
      return;
    }

    const newCount = count + 1;
    setCount(newCount);
    setLastGuess(num);

    if (num < target) {
      setMessage('太低了！請再大一些。');
      setMinRange(Math.max(minRange, num + 1));
      setHistory(prev => [{ value: num, result: 'low' }, ...prev]);
    } else if (num > target) {
      setMessage('太高了！請再小一些。');
      setMaxRange(Math.min(maxRange, num - 1));
      setHistory(prev => [{ value: num, result: 'high' }, ...prev]);
    } else {
      setMessage(`恭喜答對！答案就是 ${target}。`);
      setIsGameOver(true);
      setHistory(prev => [{ value: num, result: 'correct' }, ...prev]);
    }
    setGuess('');
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl shadow-neutral-200 p-8 border border-neutral-100"
      >
        <div className="flex flex-col items-center justify-center mb-8 gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <Hash size={20} />
            </div>
            <h1 className="text-2xl font-display font-bold text-neutral-900 tracking-tight">
              猜數字 (1 - 100)
            </h1>
          </div>
          <div className="flex items-center gap-2 text-indigo-500 bg-indigo-50 py-1.5 px-4 rounded-full border border-indigo-100">
            <Target size={14} />
            <span className="text-xs font-bold tracking-widest uppercase">
              當前範圍：{minRange} - {maxRange}
            </span>
          </div>
        </div>

        <div className="space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={message}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className={`p-4 rounded-2xl text-center font-bold ${
                isGameOver 
                  ? 'bg-green-50 text-green-700 border border-green-100' 
                  : 'bg-indigo-50 text-indigo-700 border border-indigo-100'
              }`}
            >
              {message}
              {isGameOver && (
                <p className="text-sm font-medium mt-1">共猜測了 {count} 次</p>
              )}
            </motion.div>
          </AnimatePresence>

          {!isGameOver ? (
            <div className="space-y-4">
              <div className="relative group">
                <input
                  type="number"
                  value={guess}
                  onChange={(e) => setGuess(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleGuess()}
                  placeholder={`輸入 ${minRange}-${maxRange}`}
                  className="w-full px-6 py-4 bg-neutral-50 border-2 border-neutral-100 rounded-2xl text-lg font-medium focus:outline-none focus:border-indigo-500 transition-all placeholder:text-neutral-300"
                  autoFocus
                />
                <button 
                  onClick={handleGuess}
                  className="absolute right-2 top-2 bottom-2 px-6 bg-indigo-600 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-100 active:scale-95"
                >
                  <Send size={18} />
                  提交
                </button>
              </div>
            </div>
          ) : (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={initGame}
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100"
            >
              <RefreshCw size={20} />
              重新開始
            </motion.button>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-neutral-50 rounded-2xl border border-neutral-100 text-center">
              <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider mb-0.5">
                次數
              </p>
              <p className="text-xl font-display font-bold text-neutral-900">
                {count}
              </p>
            </div>
            <div className="p-3 bg-neutral-50 rounded-2xl border border-neutral-100 text-center">
              <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider mb-0.5">
                上一次
              </p>
              <p className="text-xl font-display font-bold text-neutral-900">
                {lastGuess ?? '—'}
              </p>
            </div>
          </div>

          {history.length > 0 && (
            <div className="pt-4 border-t border-neutral-100">
              <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-3 text-center">
                猜測紀錄
              </p>
              <div className="flex flex-wrap justify-center gap-2 max-h-32 overflow-y-auto p-1">
                {history.map((h, i) => (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    key={`${h.value}-${i}`}
                    className={`px-3 py-1 rounded-full text-sm font-bold border ${
                      h.result === 'correct'
                        ? 'bg-green-100 text-green-700 border-green-200'
                        : h.result === 'high'
                        ? 'bg-red-50 text-red-600 border-red-100'
                        : 'bg-blue-50 text-blue-600 border-blue-100'
                    }`}
                  >
                    {h.value} {h.result === 'high' ? '↑' : h.result === 'low' ? '↓' : '✓'}
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

