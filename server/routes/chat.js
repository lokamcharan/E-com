const express = require('express');
const OpenAI = require('openai');
const router = express.Router();

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// In-memory conversation storage (replace with database in production)
let conversations = {};

// Start a new conversation
router.post('/start', async (req, res) => {
  try {
    const { userId } = req.body;
    
    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }

    const conversationId = Date.now().toString();
    conversations[conversationId] = {
      id: conversationId,
      userId: userId,
      messages: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    res.json({
      success: true,
      conversationId: conversationId,
      message: 'Conversation started successfully'
    });

  } catch (error) {
    console.error('Start conversation error:', error);
    res.status(500).json({ error: 'Failed to start conversation' });
  }
});

// Send a message in a conversation
router.post('/message', async (req, res) => {
  try {
    const { conversationId, message, model = 'gpt-3.5-turbo' } = req.body;

    if (!conversationId || !message) {
      return res.status(400).json({ error: 'Conversation ID and message are required' });
    }

    const conversation = conversations[conversationId];
    if (!conversation) {
      return res.status(404).json({ error: 'Conversation not found' });
    }

    // Add user message to conversation
    const userMessage = {
      role: 'user',
      content: message,
      timestamp: new Date().toISOString()
    };
    conversation.messages.push(userMessage);

    // Prepare messages for OpenAI (include system message and conversation history)
    const messages = [
      {
        role: 'system',
        content: 'You are a helpful AI assistant. Provide clear, accurate, and engaging responses. Keep responses concise but informative.'
      },
      ...conversation.messages.map(msg => ({
        role: msg.role,
        content: msg.content
      }))
    ];

    // Get AI response
    const completion = await openai.chat.completions.create({
      model: model,
      messages: messages,
      max_tokens: 1000,
      temperature: 0.7,
    });

    const aiResponse = completion.choices[0].message.content;

    // Add AI response to conversation
    const aiMessage = {
      role: 'assistant',
      content: aiResponse,
      timestamp: new Date().toISOString()
    };
    conversation.messages.push(aiMessage);
    conversation.updatedAt = new Date().toISOString();

    res.json({
      success: true,
      response: aiResponse,
      conversation: conversation,
      usage: completion.usage
    });

  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({ 
      error: 'Failed to send message',
      message: error.message 
    });
  }
});

// Get conversation history
router.get('/conversation/:conversationId', (req, res) => {
  try {
    const { conversationId } = req.params;
    
    const conversation = conversations[conversationId];
    if (!conversation) {
      return res.status(404).json({ error: 'Conversation not found' });
    }

    res.json({
      success: true,
      conversation: conversation
    });

  } catch (error) {
    console.error('Get conversation error:', error);
    res.status(500).json({ error: 'Failed to get conversation' });
  }
});

// Get all conversations for a user
router.get('/conversations/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    
    const userConversations = Object.values(conversations)
      .filter(conv => conv.userId === userId)
      .map(conv => ({
        id: conv.id,
        createdAt: conv.createdAt,
        updatedAt: conv.updatedAt,
        messageCount: conv.messages.length,
        lastMessage: conv.messages.length > 0 ? conv.messages[conv.messages.length - 1].content.substring(0, 100) + '...' : 'No messages'
      }))
      .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

    res.json({
      success: true,
      conversations: userConversations
    });

  } catch (error) {
    console.error('Get conversations error:', error);
    res.status(500).json({ error: 'Failed to get conversations' });
  }
});

// Delete a conversation
router.delete('/conversation/:conversationId', (req, res) => {
  try {
    const { conversationId } = req.params;
    
    if (!conversations[conversationId]) {
      return res.status(404).json({ error: 'Conversation not found' });
    }

    delete conversations[conversationId];

    res.json({
      success: true,
      message: 'Conversation deleted successfully'
    });

  } catch (error) {
    console.error('Delete conversation error:', error);
    res.status(500).json({ error: 'Failed to delete conversation' });
  }
});

// Clear all conversations for a user
router.delete('/conversations/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    
    const conversationIds = Object.keys(conversations);
    conversationIds.forEach(id => {
      if (conversations[id].userId === userId) {
        delete conversations[id];
      }
    });

    res.json({
      success: true,
      message: 'All conversations deleted successfully'
    });

  } catch (error) {
    console.error('Clear conversations error:', error);
    res.status(500).json({ error: 'Failed to clear conversations' });
  }
});

// Export conversation as text
router.get('/export/:conversationId', (req, res) => {
  try {
    const { conversationId } = req.params;
    
    const conversation = conversations[conversationId];
    if (!conversation) {
      return res.status(404).json({ error: 'Conversation not found' });
    }

    let exportText = `Conversation Export - ${new Date(conversation.createdAt).toLocaleString()}\n`;
    exportText += '='.repeat(50) + '\n\n';

    conversation.messages.forEach((message, index) => {
      const timestamp = new Date(message.timestamp).toLocaleString();
      const role = message.role === 'user' ? 'You' : 'AI Assistant';
      exportText += `[${timestamp}] ${role}:\n${message.content}\n\n`;
    });

    res.setHeader('Content-Type', 'text/plain');
    res.setHeader('Content-Disposition', `attachment; filename="conversation-${conversationId}.txt"`);
    res.send(exportText);

  } catch (error) {
    console.error('Export conversation error:', error);
    res.status(500).json({ error: 'Failed to export conversation' });
  }
});

module.exports = router; 