import { useState, useEffect, useRef } from "react";
import {
  Send,
  Phone,
  Video,
  MoreVertical,
  Paperclip,
  Smile,
  Mic,
  ArrowLeft,
} from "lucide-react";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";
import { conversationService, contactService } from "../services/api";

const ChatArea = ({
  selectedChat,
  onSendMessage,
  onBack,
  connectionStatus,
}) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState(null);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  // Load messages when chat changes
  useEffect(() => {
    if (selectedChat && selectedChat.wa_id) {
      loadMessages();
      markAsRead();
    }
  }, [selectedChat?.wa_id]); // Only depend on wa_id to prevent unnecessary calls

  // Poll for new messages every 15 seconds (reduced frequency)
  // useEffect(() => {
  //   if (!selectedChat || loading) return;

  //   const interval = setInterval(() => {
  //     loadMessages(true); // Silent refresh
  //   }, 15000); // Increased to 15 seconds

  //   return () => clearInterval(interval);
  // }, [selectedChat?.wa_id, loading]);
  // Only depend on wa_id and loading

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const loadMessages = async (silent = false) => {
    if (!selectedChat) return;

    try {
      if (!silent) {
        setLoading(true);
        setError(null);
      }

      const data = await conversationService.getMessages(selectedChat.wa_id);
      setMessages(data);
    } catch (err) {
      console.error("Error loading messages:", err);
      if (!silent) {
        setError(err.message);

        // Fallback to demo messages
        const demoMessages = getDemoMessages(selectedChat.wa_id);
        setMessages(demoMessages);
      }
    } finally {
      if (!silent) {
        setLoading(false);
      }
    }
  };

  const getDemoMessages = (waId) => [
    {
      id: "demo_1",
      text: { body: "Hey! How are you doing today?" },
      direction: "inbound",
      timestamp: new Date(Date.now() - 7200000), // 2 hours ago
      status: "read",
      from: waId,
      type: "text",
    },
    {
      id: "demo_2",
      text: { body: "I'm doing great! Thanks for asking 😊" },
      direction: "outbound",
      timestamp: new Date(Date.now() - 7000000),
      status: "read",
      to: waId,
      type: "text",
    },
    {
      id: "demo_3",
      text: { body: "That's awesome! Are we still on for lunch today?" },
      direction: "inbound",
      timestamp: new Date(Date.now() - 6800000),
      status: "read",
      from: waId,
      type: "text",
    },
    {
      id: "demo_4",
      text: { body: "Absolutely! See you at 1 PM at the usual place" },
      direction: "outbound",
      timestamp: new Date(Date.now() - 6600000),
      status: "delivered",
      to: waId,
      type: "text",
    },
    {
      id: "demo_5",
      text: { body: "Perfect! Can't wait 🍕" },
      direction: "inbound",
      timestamp: new Date(Date.now() - 300000), // 5 mins ago
      status: "delivered",
      from: waId,
      type: "text",
    },
  ];

  const markAsRead = async () => {
    if (!selectedChat) return;

    try {
      await contactService.markAsRead(selectedChat.wa_id);
    } catch (error) {
      console.error("Error marking as read:", error);
    }
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedChat) return;

    const messageText = newMessage.trim();
    const tempId = `temp_${Date.now()}`;

    // Optimistically add message to UI
    const tempMessage = {
      id: tempId,
      text: { body: messageText },
      direction: "outbound",
      timestamp: new Date(),
      status: "sent",
      to: selectedChat.wa_id,
      type: "text",
    };

    setMessages((prev) => [...prev, tempMessage]);
    setNewMessage("");

    try {
      // Send message via API
      const sentMessage = await conversationService.sendMessage(
        selectedChat.wa_id,
        messageText,
        "text"
      );

      // Replace temp message with actual message
      setMessages((prev) =>
        prev.map((msg) => (msg.id === tempId ? sentMessage : msg))
      );

      // Notify parent component
      onSendMessage?.({ text: messageText, to: selectedChat.wa_id });
    } catch (error) {
      console.error("Error sending message:", error);

      // Update temp message to show error or keep as delivered for demo
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === tempId
            ? {
                ...msg,
                status: connectionStatus === "error" ? "delivered" : "failed",
              }
            : msg
        )
      );
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleInputChange = (e) => {
    setNewMessage(e.target.value);

    // Simulate typing indicator
    setIsTyping(true);

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false);
    }, 1000);
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-whatsapp-primary mx-auto mb-2"></div>
          <p className="text-gray-500">Loading messages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Chat Header */}
      <div className="bg-gray-100 p-4 border-b border-gray-300 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {/* Back button for mobile */}
          {onBack && (
            <button onClick={onBack} className="md:hidden icon-button">
              <ArrowLeft size={20} className="text-gray-600" />
            </button>
          )}

          <div className="w-10 h-10 bg-gray-400 rounded-full flex items-center justify-center text-white font-semibold">
            {selectedChat.contact?.initials ||
              selectedChat.contact?.display_name?.charAt(0)?.toUpperCase() ||
              selectedChat.contact?.phone_number?.charAt(0) ||
              "?"}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-gray-800 truncate">
              {selectedChat.contact?.display_name ||
                selectedChat.contact?.phone_number ||
                selectedChat.wa_id}
            </h3>
            <p className="text-sm text-gray-500">
              {selectedChat.contact?.is_online
                ? "Online"
                : "Last seen recently"}
              {isTyping && " • typing..."}
            </p>
          </div>
        </div>

        <div className="flex space-x-1">
          <button className="icon-button">
            <Video size={20} className="text-gray-600" />
          </button>
          <button className="icon-button">
            <Phone size={20} className="text-gray-600" />
          </button>
          <button className="icon-button">
            <MoreVertical size={20} className="text-gray-600" />
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-3 m-4 rounded">
          <p className="text-sm">{error}</p>
          <button
            onClick={() => loadMessages()}
            className="text-sm underline hover:no-underline mt-1"
          >
            Try again
          </button>
        </div>
      )}

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto chat-background p-4 space-y-3 chat-messages">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center text-gray-500">
              <p className="mb-2">No messages yet</p>
              <p className="text-sm">Start a conversation!</p>
            </div>
          </div>
        ) : (
          messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))
        )}

        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="bg-gray-100 p-4 border-t border-gray-300">
        <div className="flex items-end space-x-3">
          <button className="icon-button mb-2">
            <Smile size={20} className="text-gray-600" />
          </button>

          <button className="icon-button mb-2">
            <Paperclip size={20} className="text-gray-600" />
          </button>

          <div className="flex-1">
            <textarea
              ref={inputRef}
              value={newMessage}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              placeholder="Type a message"
              rows={1}
              className="chat-input resize-none min-h-[40px] max-h-24 overflow-y-auto"
              style={{
                height: "auto",
                minHeight: "40px",
              }}
              onInput={(e) => {
                e.target.style.height = "auto";
                e.target.style.height =
                  Math.min(e.target.scrollHeight, 96) + "px";
              }}
            />
          </div>

          {newMessage.trim() ? (
            <button
              onClick={handleSendMessage}
              className="p-2 bg-whatsapp-primary hover:bg-whatsapp-secondary rounded-full text-white transition-colors duration-200 mb-2"
            >
              <Send size={20} />
            </button>
          ) : (
            <button className="icon-button mb-2">
              <Mic size={20} className="text-gray-600" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatArea;
