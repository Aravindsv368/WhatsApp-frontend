import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import ChatArea from "./components/ChatArea";
import WelcomeScreen from "./components/WelcomeScreen";
import LoadingScreen from "./components/LoadingScreen";
import ErrorBoundary from "./components/ErrorBoundary";
import { conversationService } from "./services/api";
import "./App.css";

function App() {
  const [conversations, setConversations] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [connectionStatus, setConnectionStatus] = useState("connecting");

  // Fetch conversations on mount
  useEffect(() => {
    loadConversations();
  }, []);

  // Auto-refresh conversations every 10 seconds (reduced frequency)
  // useEffect(() => {
  //   let interval;

  //   // Only set up polling if we have conversations loaded
  //   if (!loading && conversations.length > 0) {
  //     interval = setInterval(() => {
  //       loadConversations(true); // Silent refresh
  //     }, 10000); // Increased to 10 seconds
  //   }

  //   return () => {
  //     if (interval) {
  //       clearInterval(interval);
  //     }
  //   };
  // }, [loading, conversations.length]);

  const loadConversations = async (silent = false) => {
    try {
      if (!silent) {
        setLoading(true);
        setError(null);
      }

      const data = await conversationService.getConversations();
      setConversations(data);
      setConnectionStatus("connected");

      // Auto-select first conversation if none selected
      if (!selectedChat && data.length > 0) {
        setSelectedChat(data[0]);
      }
    } catch (err) {
      console.error("Error loading conversations:", err);
      setError(err.message);
      setConnectionStatus("error");

      // Fallback to demo data in case of error
      if (conversations.length === 0) {
        const demoData = getDemoConversations();
        setConversations(demoData);
        if (!selectedChat) {
          setSelectedChat(demoData[0]);
        }
      }
    } finally {
      if (!silent) {
        setLoading(false);
      }
    }
  };

  const getDemoConversations = () => [
    {
      wa_id: "demo_1234567890",
      contact: {
        display_name: "John Doe",
        phone_number: "1234567890",
        initials: "JD",
        is_online: true,
      },
      lastMessage: {
        text: { body: "Hey! How are you doing today?" },
        timestamp: new Date(Date.now() - 300000), // 5 mins ago
        type: "text",
        direction: "inbound",
      },
      unreadCount: 2,
      messageCount: 15,
    },
    {
      wa_id: "demo_0987654321",
      contact: {
        display_name: "Sarah Wilson",
        phone_number: "0987654321",
        initials: "SW",
        is_online: false,
      },
      lastMessage: {
        text: { body: "Thanks for the help! Really appreciate it." },
        timestamp: new Date(Date.now() - 3600000), // 1 hour ago
        type: "text",
        direction: "outbound",
      },
      unreadCount: 0,
      messageCount: 8,
    },
    {
      wa_id: "demo_1122334455",
      contact: {
        display_name: "Mike Johnson",
        phone_number: "1122334455",
        initials: "MJ",
        is_online: true,
      },
      lastMessage: {
        type: "image",
        timestamp: new Date(Date.now() - 7200000), // 2 hours ago
        direction: "inbound",
      },
      unreadCount: 1,
      messageCount: 23,
    },
  ];

  const handleChatSelect = (conversation) => {
    setSelectedChat(conversation);
  };

  const handleSendMessage = async (messageData) => {
    try {
      // Optimistically update conversations
      const updatedConversations = conversations.map((conv) => {
        if (conv.wa_id === selectedChat.wa_id) {
          return {
            ...conv,
            lastMessage: {
              text: { body: messageData.text },
              timestamp: new Date(),
              type: "text",
              direction: "outbound",
            },
            unreadCount: 0,
          };
        }
        return conv;
      });

      setConversations(updatedConversations);

      // Refresh conversations after a delay
      setTimeout(() => loadConversations(true), 1000);
    } catch (error) {
      console.error("Error handling sent message:", error);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const filteredConversations = conversations.filter((conv) => {
    const searchTerm = searchQuery.toLowerCase();
    const displayName = conv.contact?.display_name?.toLowerCase() || "";
    const phoneNumber = conv.contact?.phone_number || "";

    return displayName.includes(searchTerm) || phoneNumber.includes(searchTerm);
  });

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <ErrorBoundary>
      <div className="flex h-screen bg-gray-100 font-sans">
        {/* Connection Status Bar */}
        {connectionStatus === "error" && (
          <div className="absolute top-0 left-0 right-0 bg-yellow-500 text-white text-center py-2 text-sm z-50 shadow-lg">
            <div className="flex items-center justify-center space-x-2">
              <span>⚠️ Connection lost - Running in demo mode</span>
              <button
                onClick={() => loadConversations()}
                className="underline hover:no-underline"
              >
                Retry
              </button>
            </div>
          </div>
        )}

        {/* Sidebar */}
        <div
          className={`w-full md:w-1/3 bg-white border-r border-gray-300 flex flex-col ${
            connectionStatus === "error" ? "mt-12" : ""
          }`}
        >
          <Sidebar
            conversations={filteredConversations}
            selectedChat={selectedChat}
            onChatSelect={handleChatSelect}
            onSearch={handleSearch}
            searchQuery={searchQuery}
            connectionStatus={connectionStatus}
            onRefresh={() => loadConversations()}
          />
        </div>

        {/* Chat Area */}
        <div
          className={`hidden md:flex flex-1 ${
            connectionStatus === "error" ? "mt-12" : ""
          }`}
        >
          {selectedChat ? (
            <ChatArea
              selectedChat={selectedChat}
              onSendMessage={handleSendMessage}
              connectionStatus={connectionStatus}
            />
          ) : (
            <WelcomeScreen />
          )}
        </div>

        {/* Mobile Chat View */}
        {selectedChat && (
          <div
            className={`md:hidden flex-1 ${
              connectionStatus === "error" ? "mt-12" : ""
            }`}
          >
            <ChatArea
              selectedChat={selectedChat}
              onSendMessage={handleSendMessage}
              onBack={() => setSelectedChat(null)}
              connectionStatus={connectionStatus}
            />
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
}

export default App;
