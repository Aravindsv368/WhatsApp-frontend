import { MessageCircle, Smartphone, Lock, Globe } from 'lucide-react'

const WelcomeScreen = () => {
  return (
    <div className="flex-1 flex items-center justify-center bg-gray-50">
      <div className="text-center max-w-md mx-auto px-8">
        {/* Logo */}
        <div className="w-32 h-32 mx-auto mb-8 relative">
          <div className="w-full h-full bg-gradient-to-br from-whatsapp-primary to-whatsapp-secondary rounded-full flex items-center justify-center shadow-lg">
            <MessageCircle size={64} className="text-white" />
          </div>
          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-400 rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Main heading */}
        <h1 className="text-3xl font-light text-gray-800 mb-4">
          WhatsApp Web Clone
        </h1>
        
        {/* Subtitle */}
        <p className="text-gray-600 mb-8 leading-relaxed">
          Send and receive messages without keeping your phone online.
          <br />
          Select a conversation from the sidebar to start messaging.
        </p>

        {/* Features */}
        <div className="space-y-4 mb-8">
          <div className="flex items-center justify-center space-x-3 text-gray-500">
            <Smartphone size={20} />
            <span className="text-sm">Works on mobile and desktop</span>
          </div>
          
          <div className="flex items-center justify-center space-x-3 text-gray-500">
            <Lock size={20} />
            <span className="text-sm">End-to-end encrypted messages</span>
          </div>
          
          <div className="flex items-center justify-center space-x-3 text-gray-500">
            <Globe size={20} />
            <span className="text-sm">Sync across all devices</span>
          </div>
        </div>

        {/* Call to action */}
        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <h3 className="font-medium text-gray-800 mb-2">Getting Started</h3>
          <p className="text-sm text-gray-600">
            Your recent conversations will appear in the sidebar. 
            Click on any conversation to view messages and start chatting.
          </p>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-xs text-gray-400">
            WhatsApp Web Clone • Built with React & Node.js
          </p>
        </div>
      </div>
    </div>
  )
}

export default WelcomeScreen