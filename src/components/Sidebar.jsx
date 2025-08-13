import { useState } from 'react'
import { Search, MoreVertical, MessageCircle, RefreshCw } from 'lucide-react'

const Sidebar = ({ 
  conversations, 
  selectedChat, 
  onChatSelect, 
  onSearch, 
  searchQuery,
  connectionStatus,
  onRefresh 
}) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false)

  const formatConversationTime = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const messageDate = new Date(date.getFullYear(), date.getMonth(), date.getDate())

    if (messageDate.getTime() === today.getTime()) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    } else if (messageDate.getTime() === today.getTime() - 86400000) {
      return 'Yesterday'
    } else {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' })
    }
  }

  const getMessagePreview = (lastMessage) => {
    if (!lastMessage) return 'No messages yet'
    
    if (lastMessage.text && lastMessage.text.body) {
      const text = lastMessage.text.body
      return text.length > 50 ? text.substring(0, 50) + '...' : text
    }
    
    switch (lastMessage.type) {
      case 'image': return '📷 Photo'
      case 'document': return '📄 Document'
      case 'audio': return '🎵 Audio'
      case 'video': return '🎥 Video'
      case 'location': return '📍 Location'
      default: return 'Message'
    }
  }

  return (
    <>
      {/* Header */}
      <div className="bg-gray-100 p-4 border-b border-gray-300">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-whatsapp-primary rounded-full flex items-center justify-center text-white font-semibold">
              <MessageCircle size={20} />
            </div>
            <div>
              <h1 className="font-medium text-gray-800">WhatsApp Web</h1>
              {connectionStatus && (
                <p className="text-xs text-gray-500">
                  {connectionStatus === 'connected' ? 'Connected' : 
                   connectionStatus === 'error' ? 'Offline' : 'Connecting...'}
                </p>
              )}
            </div>
          </div>
          <div className="flex space-x-1">
            <button 
              onClick={onRefresh}
              className="icon-button"
              title="Refresh conversations"
            >
              <RefreshCw size={20} className="text-gray-600" />
            </button>
            <button className="icon-button">
              <MoreVertical size={20} className="text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="p-3 border-b border-gray-200">
        <div className={`relative transition-all duration-200 ${isSearchFocused ? 'ring-2 ring-whatsapp-primary ring-opacity-50 rounded-lg' : ''}`}>
          <Search size={18} className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search or start new chat"
            value={searchQuery}
            onChange={(e) => onSearch(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:border-whatsapp-primary transition-colors duration-200"
          />
        </div>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {conversations.length === 0 ? (
          <div className="p-8 text-center">
            <MessageCircle size={48} className="mx-auto text-gray-300 mb-4" />
            <h3 className="font-medium text-gray-600 mb-2">No conversations yet</h3>
            <p className="text-sm text-gray-500">
              {searchQuery ? 'No conversations match your search' : 'Your conversations will appear here'}
            </p>
          </div>
        ) : (
          conversations.map((conversation) => (
            <div
              key={conversation.wa_id}
              onClick={() => onChatSelect(conversation)}
              className={`contact-item ${selectedChat?.wa_id === conversation.wa_id ? 'active' : ''}`}
            >
              <div className="relative flex-shrink-0">
                <div className="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                  {conversation.contact?.initials || 
                   conversation.contact?.display_name?.charAt(0)?.toUpperCase() || 
                   conversation.contact?.phone_number?.charAt(0) || '?'}
                </div>
                {conversation.contact?.is_online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-whatsapp-primary rounded-full border-2 border-white"></div>
                )}
              </div>
              
              <div className="ml-3 flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-medium text-gray-900 truncate text-base">
                    {conversation.contact?.display_name || 
                     conversation.contact?.phone_number || 
                     conversation.wa_id}
                  </h3>
                  <span className="text-xs text-gray-500 flex-shrink-0 ml-2">
                    {conversation.lastMessage && formatConversationTime(conversation.lastMessage.timestamp)}
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <p className="text-sm text-gray-600 truncate flex-1">
                    {getMessagePreview(conversation.lastMessage)}
                  </p>
                  {conversation.unreadCount > 0 && (
                    <span className="bg-whatsapp-primary text-white text-xs rounded-full px-2 py-1 min-w-[20px] h-5 flex items-center justify-center ml-2 flex-shrink-0">
                      {conversation.unreadCount > 99 ? '99+' : conversation.unreadCount}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer info */}
      <div className="p-2 border-t border-gray-200 bg-gray-50">
        <p className="text-xs text-gray-500 text-center">
          {conversations.length} conversation{conversations.length !== 1 ? 's' : ''}
        </p>
      </div>
    </>
  )
}

export default Sidebar