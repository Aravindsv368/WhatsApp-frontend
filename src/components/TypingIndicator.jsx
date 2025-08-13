const TypingIndicator = () => {
  return (
    <div className="flex justify-start mb-2">
      <div className="message-bubble message-received">
        <div className="flex space-x-1 py-2">
          <div className="w-2 h-2 bg-gray-400 rounded-full typing-dot"></div>
          <div className="w-2 h-2 bg-gray-400 rounded-full typing-dot"></div>
          <div className="w-2 h-2 bg-gray-400 rounded-full typing-dot"></div>
        </div>
      </div>
    </div>
  )
}

export default TypingIndicator