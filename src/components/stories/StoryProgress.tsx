import { motion } from 'framer-motion'

interface StoryProgressProps {
  index: number
  currentIndex: number
  progress: number 
}

const StoryProgressProps = ({index, currentIndex, progress}: StoryProgressProps) => {
  const width = index < currentIndex 
    ? '100%' 
    : index > currentIndex 
      ? '0%' 
      : `${progress}%`

  return (
    <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/30">
      <motion.div
        className="h-full bg-white rounded-full"
        animate={{ width }}
        transition={{ duration: 0.05, ease: "linear" }} 
      />
    </div>
  )
}

export default StoryProgressProps;