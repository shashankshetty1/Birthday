import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import Backdrop from './components/Backdrop'
import MusicToggle from './components/MusicToggle'
import LoginPage from './components/login/LoginPage'
import StoryStage from './components/story/StoryStage'
import GamePlaceholder from './components/game/GamePlaceholder'
import { MusicProvider, useMusic } from './lib/music/MusicProvider'

type Stage = 'login' | 'story' | 'game'

function Experience() {
  const [stage, setStage] = useState<Stage>('login')
  const { prime } = useMusic()
  const enterStory = useCallback(() => setStage('story'), [])
  const startGame = useCallback(() => setStage('game'), [])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [stage])

  return (
    <>
      <Backdrop />
      {stage !== 'login' && <MusicToggle />}
      <AnimatePresence mode="wait">
        {/* Opacity-only on enter: a transform here would break the fixed-position rewind overlay. */}
        <motion.div
          key={stage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.94, filter: 'blur(10px)' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {stage === 'login' && <LoginPage onUnlock={prime} onEnter={enterStory} />}
          {stage === 'story' && <StoryStage onStartGame={startGame} />}
          {stage === 'game' && <GamePlaceholder />}
        </motion.div>
      </AnimatePresence>
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <MusicProvider>
        <Experience />
      </MusicProvider>
    </MotionConfig>
  )
}
