import { MessageCircle } from 'lucide-react'

const LoadingScreen = () => {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="text-center">
        {/* Animated logo */}
        <div className="relative mb-8">
          <div className="w-16 h-16 bg-whatsapp-primary rounded-full flex items-center justify-center mx-auto animate-pulse">
            <MessageCircle size={32} className="text-white" />
          </div>
          <div className="absolute inset-0 w-16 h-16 border-4 border-whatsapp-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>

        {/* Loading text */}
        <h2 className="text-xl font-medium text-gray-800 mb-2">
          Loading WhatsApp
        </h2>
        <p className="text-gray-600 mb-8">
          Connecting to your conversations...
        </p>

        {/* Loading steps */}
        <div className="space-y-2 text-sm text-gray-500">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-whatsapp-primary rounded-full animate-bounce"></div>
            <span>Initializing application</span>
          </div>
          <div className="flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-whatsapp-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <span>Connecting to server</span>
          </div>
          <div className="flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-whatsapp-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            <span>Loading conversations</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoadingScreen
        