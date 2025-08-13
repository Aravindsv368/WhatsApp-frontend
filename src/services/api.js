import axios from "axios";

// Create axios instance with default config
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add any auth headers here if needed
    if (import.meta.env.DEV) {
      console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    }
    return config;
  },
  (error) => {
    if (import.meta.env.DEV) {
      console.error("API Request Error:", error);
    }
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    if (import.meta.env.DEV) {
      console.log(`API Response: ${response.status} ${response.config.url}`);
    }
    return response;
  },
  (error) => {
    // Only log non-rate-limit errors to reduce console noise
    if (import.meta.env.DEV && error.response?.status !== 429) {
      console.error(
        "API Response Error:",
        error.response?.data || error.message
      );
    }

    // Handle common error cases
    if (error.response?.status === 404) {
      throw new Error("Resource not found");
    } else if (error.response?.status === 409) {
      throw new Error("Conflict: Please try sending the message again");
    } else if (error.response?.status === 429) {
      throw new Error("Too many requests, please try again later.");
    } else if (error.response?.status === 500) {
      throw new Error("Server error occurred");
    } else if (
      error.code === "NETWORK_ERROR" ||
      error.code === "ECONNREFUSED"
    ) {
      throw new Error("Unable to connect to server");
    }

    throw new Error(
      error.response?.data?.error || error.message || "An error occurred"
    );
  }
);

// Conversation service
export const conversationService = {
  // Get all conversations
  async getConversations() {
    try {
      const response = await api.get("/messages/conversations");
      return response.data;
    } catch (error) {
      console.error("Error fetching conversations:", error);
      throw error;
    }
  },

  // Get messages for a specific conversation
  async getMessages(waId, page = 1, limit = 50) {
    try {
      const response = await api.get(`/messages/conversation/${waId}`, {
        params: { page, limit },
      });
      return response.data;
    } catch (error) {
      console.error("Error fetching messages:", error);
      throw error;
    }
  },

  // Send a message
  async sendMessage(to, text, type = "text") {
    try {
      const response = await api.post("/messages/send", {
        to,
        text,
        type,
      });
      return response.data;
    } catch (error) {
      console.error("Error sending message:", error);
      throw error;
    }
  },

  // Update message status
  async updateMessageStatus(messageId, status) {
    try {
      const response = await api.patch(`/messages/${messageId}/status`, {
        status,
      });
      return response.data;
    } catch (error) {
      console.error("Error updating message status:", error);
      throw error;
    }
  },

  // Search messages
  async searchMessages(query, waId = null, limit = 20) {
    try {
      const params = { q: query, limit };
      if (waId) params.wa_id = waId;

      const response = await api.get("/messages/search", { params });
      return response.data;
    } catch (error) {
      console.error("Error searching messages:", error);
      throw error;
    }
  },
};

// Contact service
export const contactService = {
  // Get all contacts
  async getContacts(search = "", page = 1, limit = 50) {
    try {
      const response = await api.get("/contacts", {
        params: { search, page, limit },
      });
      return response.data;
    } catch (error) {
      console.error("Error fetching contacts:", error);
      throw error;
    }
  },

  // Get specific contact
  async getContact(waId) {
    try {
      const response = await api.get(`/contacts/${waId}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching contact:", error);
      throw error;
    }
  },

  // Create or update contact
  async upsertContact(waId, contactData) {
    try {
      const response = await api.put(`/contacts/${waId}`, contactData);
      return response.data;
    } catch (error) {
      console.error("Error updating contact:", error);
      throw error;
    }
  },

  // Mark conversation as read
  async markAsRead(waId) {
    try {
      const response = await api.patch(`/contacts/${waId}/read`);
      return response.data;
    } catch (error) {
      console.error("Error marking as read:", error);
      throw error;
    }
  },

  // Update contact online status
  async updateStatus(waId, isOnline) {
    try {
      const response = await api.patch(`/contacts/${waId}/status`, {
        is_online: isOnline,
      });
      return response.data;
    } catch (error) {
      console.error("Error updating contact status:", error);
      throw error;
    }
  },
};

// Webhook service (for testing purposes)
export const webhookService = {
  // Process webhook payload
  async processWebhook(payload) {
    try {
      const response = await api.post("/webhooks/process", payload);
      return response.data;
    } catch (error) {
      console.error("Error processing webhook:", error);
      throw error;
    }
  },

  // Bulk process webhooks
  async bulkProcessWebhooks(payloads) {
    try {
      const response = await api.post("/webhooks/bulk-process", { payloads });
      return response.data;
    } catch (error) {
      console.error("Error bulk processing webhooks:", error);
      throw error;
    }
  },
};

// Health check service
export const healthService = {
  async checkHealth() {
    try {
      const response = await api.get("/health");
      return response.data;
    } catch (error) {
      console.error("Health check failed:", error);
      throw error;
    }
  },
};

// Export the api instance for custom requests
export default api;
