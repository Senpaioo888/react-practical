import React, { useState } from 'react'

const LikeButton = () => {
  const [isLiked, setIsLiked] = useState(false)

  const toggleLike = () => {
    setIsLiked(!isLiked)
  }

  return (
    <button 
      onClick={toggleLike} 
      style={{ 
        fontSize: '24px', 
        border: 'none', 
        background: 'none', 
        cursor: 'pointer',
        padding: '8px'
      }}
    >
      {isLiked ? '❤️' : '🤍'}
    </button>
  )
}

export default LikeButton