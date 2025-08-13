import { Check, CheckCheck, Clock } from 'lucide-react'

const MessageBubble = ({ message }) => {
  const isOutbound = message.direction === 'outbound'
  
  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  const getMessageContent = () => {
    if (message.text && message.text.body) {
      return message.text.body
    }
    
    switch (message.type) {
      case 'image':
        return `📷 ${message.image?.caption || 'Photo'}`
      case 'document':
        return `📄 ${message.document?.filename || 'Document'}`
      case 'audio':
        return '🎵 Audio message'
      case 'video':
        return `🎥 ${message.video?.caption || 'Video'}`
      case 'location':
        return `📍 ${message.location?.name || 'Location'}`
      default:
        return 'Message'
    }
  }

  const renderMessageStatus = () => {
    if (!isOutbound) return null
    
    switch (message.status) {
      case 'sent':
        return <Check size={16} className="text-gray-300" />
      case 'delivered':
        return <CheckCheck size={16} className="text-gray-300" />
      case 'read':
        return <CheckCheck size={16} className="text-blue-400" />
      case 'failed':
        return <Clock size={16} className="text-red-400" />
      default:
        return <Clock size={16} className="text-gray-300" />
    }
  }

  return (
    <div className={`flex ${isOutbound ? 'justify-end' : 'justify-start'} mb-2`}>
      <div
        className={`message-bubble ${
          isOutbound ? 'message-sent' : 'message-received'
        } fade-in`}
      >
        {/* Message content */}
        <div className="mb-1">
          <p className="text-sm whitespace-pre-wrap break-words">
            {getMessageContent()}
          </p>
        </div>
        
        {/* Time and status */}
        <div className="message-status">
          <span className={`text-xs ${
            isOutbound ? 'text-green-100' : 'text-gray-500'
          }`}>
            {formatTime(message.timestamp)}
          </span>
          {renderMessageStatus()}
        </div>
      </div>
    </div>
  )
}

export default MessageBubble