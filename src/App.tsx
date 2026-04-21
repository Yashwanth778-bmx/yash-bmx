/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  Volume2, 
  VolumeX, 
  Music,
  Gamepad2,
  Trophy,
  Activity
} from 'lucide-react';
import SnakeGame from './components/SnakeGame';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

const DUMMY_TRACKS: Track[] = [
  {
    id: 1,
    title: "Cyberpunk Night",
    artist: "AI Gen 01",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/cyberpunk/400/400"
  },
  {
    id: 2,
    title: "Neon Pulse",
    artist: "AI Gen 02",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/neon/400/400"
  },
  {
    id: 3,
    title: "Synthetic Horizon",
    artist: "AI Gen 03",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/synth/400/400"
  }
];

export default function App() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [score, setScore] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Playback failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const skipBackward = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-500/30 overflow-hidden flex flex-col items-center justify-center relative">
      {/* Immersive Background (Recipe 7 inspired) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-950/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-fuchsia-950/20 blur-[120px] rounded-full animate-pulse" />
      </div>

      {/* Header Info */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="z-10 mb-8 text-center"
      >
        <div className="flex items-center justify-center gap-3 mb-2">
          <Gamepad2 className="w-6 h-6 text-cyan-400" />
          <h1 className="text-4xl font-black tracking-tighter uppercase italic bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
            NEON RHYTHM
          </h1>
          <Activity className="w-6 h-6 text-fuchsia-500" />
        </div>
        <p className="text-xs font-mono tracking-widest text-cyan-500/50 uppercase">
          Neural Entertainment System v2.0
        </p>
      </motion.div>

      {/* Main Content Layout */}
      <div className="z-10 flex flex-col md:flex-row gap-8 items-center max-w-6xl px-4">
        
        {/* Left Side: Score & Stats */}
        <div className="flex flex-col gap-4 w-48 hidden lg:flex">
          <div className="p-6 rounded-2xl bg-black/40 border border-cyan-500/10 backdrop-blur-md">
            <Trophy className="w-8 h-8 text-cyan-400 mb-2" />
            <div className="text-xs uppercase font-mono text-cyan-500/50 mb-1">High Score</div>
            <div className="text-3xl font-black italic">1240</div>
          </div>
          <div className="p-6 rounded-2xl bg-black/40 border border-fuchsia-500/10 backdrop-blur-md">
            <Music className="w-8 h-8 text-fuchsia-400 mb-2" />
            <div className="text-xs uppercase font-mono text-fuchsia-500/50 mb-1">Beat Level</div>
            <div className="text-3xl font-black italic">BPM 145</div>
          </div>
        </div>

        {/* Center: Snake Game */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-cyan-500 rounded-xl blur opacity-20 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-gradient-xy"></div>
          <div className="relative bg-[#0a0a0a] rounded-xl overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center bg-white/2 overflow-hidden">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#22d3ee]" />
                <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase">Live Stream</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase">Score:</span>
                <span className="text-xl font-black italic text-cyan-400">{score.toString().padStart(4, '0')}</span>
              </div>
            </div>
            
            <div className="p-2">
              <SnakeGame onScoreChange={setScore} isPaused={!isPlaying} />
            </div>
          </div>
        </motion.div>

        {/* Right Side: Music Player */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full md:w-80 flex flex-col gap-4"
        >
          <div className="p-8 rounded-3xl bg-black/60 border border-white/5 backdrop-blur-xl shadow-2xl relative overflow-hidden group">
            {/* Visualizer (Fake/Simulated) */}
            <div className="absolute bottom-0 left-0 right-0 h-32 flex items-end justify-center gap-1 opacity-20 pointer-events-none">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={isPlaying ? { height: [20, Math.random() * 80 + 20, 20] } : { height: 20 }}
                  transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.05 }}
                  className="w-2 bg-gradient-to-t from-cyan-400 to-fuchsia-500 rounded-t-full"
                />
              ))}
            </div>

            <div className="relative">
              <div className="relative aspect-square mb-6 rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-inner">
                <img 
                  src={currentTrack.cover} 
                  alt={currentTrack.title}
                  className={`w-full h-full object-cover transition-transform duration-700 ${isPlaying ? 'scale-110 rotate-1' : 'scale-100'}`}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                <AnimatePresence mode="wait">
                  {!isPlaying && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px]"
                    >
                      <span className="px-4 py-2 border border-white/20 rounded-full text-[10px] font-mono tracking-[0.2em] uppercase bg-black/40">Paused</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="mb-8">
                <h3 className="text-2xl font-bold tracking-tight truncate">{currentTrack.title}</h3>
                <p className="text-cyan-500/70 font-mono text-xs uppercase tracking-widest">{currentTrack.artist}</p>
              </div>

              {/* Progress Bar (Fake for UI feel) */}
              <div className="h-1 bg-white/5 rounded-full mb-8 relative overflow-hidden">
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={isPlaying ? { width: "100%" } : {}}
                  transition={{ duration: 180, ease: "linear" }}
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan-400 to-fuchsia-500 shadow-[0_0_10px_#22d3ee]"
                />
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-8">
                <button 
                  onClick={skipBackward}
                  className="p-2 text-white/60 hover:text-cyan-400 transition-colors"
                >
                  <SkipBack className="w-6 h-6" />
                </button>
                
                <button 
                  onClick={togglePlay}
                  className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-black shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-105 active:scale-95 transition-all"
                >
                  {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
                </button>

                <button 
                  onClick={skipForward}
                  className="p-2 text-white/60 hover:text-cyan-400 transition-colors"
                >
                  <SkipForward className="w-6 h-6" />
                </button>
              </div>

              <div className="mt-8 flex justify-between items-center border-t border-white/5 pt-6">
                <button onClick={toggleMute} className="text-white/40 hover:text-white transition-colors">
                  {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
                <div className="text-[10px] font-mono text-white/20 uppercase tracking-tighter">
                  Track {currentTrackIndex + 1} / {DUMMY_TRACKS.length}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Hidden Audio Element */}
      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onEnded={skipForward}
      />

      {/* Footer Info */}
      <div className="absolute bottom-8 text-[10px] font-mono text-white/10 flex gap-12 uppercase tracking-[0.3em]">
        <span>System Status: Optimal</span>
        <span>Neural Sync: Active</span>
        <span>Environment: Dark Neon</span>
      </div>
    </div>
  );
}
