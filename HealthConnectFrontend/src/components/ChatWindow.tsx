import { useEffect, useState, useRef } from "react";
import { chatAPI, notificationsAPI } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Send, Video, Phone, MessageSquare, X } from "lucide-react";

interface Message {
  id: number;
  sender: {
    id: number;
    name: string;
    role: string;
  };
  message: string;
  message_type: string;
  created_at: string;
}

interface ChatWindowProps {
  appointmentId: number;
  patientName: string;
  communicationMode: string;
  isOpen: boolean;
  onClose: () => void;
  onStartMeeting: () => void;
}

const ChatWindow = ({ 
  appointmentId, 
  patientName, 
  communicationMode, 
  isOpen, 
  onClose,
  onStartMeeting 
}: ChatWindowProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen) {
      fetchMessages();
      const interval = setInterval(fetchMessages, 2000); // Poll for new messages
      return () => clearInterval(interval);
    }
  }, [isOpen, appointmentId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fetchMessages = async () => {
    if (!appointmentId) return;
    
    setLoading(true);
    try {
      const response = await chatAPI.getMessages(appointmentId);
      setMessages(response.data);
      await chatAPI.markAsRead(appointmentId);
    } catch (error) {
      console.error("Error fetching messages:", error);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || sending) return;

    setSending(true);
    try {
      const response = await chatAPI.sendMessage({
        appointment_id: appointmentId,
        message: newMessage.trim(),
        message_type: 'text'
      });
      
      setMessages(prev => [...prev, response.data]);
      setNewMessage("");
    } catch (error) {
      console.error("Error sending message:", error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setSending(false);
    }
  };

  const startMeeting = async () => {
    try {
      // Send meeting started notification
      await notificationsAPI.sendMeetingNotification({
        appointment_id: appointmentId,
        type: 'meeting_started',
        message: `Dr. ${user?.name} has started the ${getCommunicationLabel(communicationMode).toLowerCase()}.`
      });

      // Send a message in chat
      await chatAPI.sendMessage({
        appointment_id: appointmentId,
        message: `${getCommunicationLabel(communicationMode)} consultation has started.`,
        message_type: 'text'
      });

      onStartMeeting();
      
      toast({
        title: "Meeting Started",
        description: `${getCommunicationLabel(communicationMode)} consultation initiated with ${patientName}`,
      });
    } catch (error) {
      console.error("Error starting meeting:", error);
      toast({
        title: "Error",
        description: "Failed to start meeting. Please try again.",
        variant: "destructive",
      });
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const getCommunicationIcon = (mode: string) => {
    switch (mode) {
      case 'video': return <Video className="h-5 w-5" />;
      case 'audio': return <Phone className="h-5 w-5" />;
      case 'text': return <MessageSquare className="h-5 w-5" />;
      default: return <MessageSquare className="h-5 w-5" />;
    }
  };

  const getCommunicationLabel = (mode: string) => {
    switch (mode) {
      case 'video': return 'Video Call';
      case 'audio': return 'Audio Call';
      case 'text': return 'Text Chat';
      default: return 'Chat';
    }
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl h-96 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b flex items-center justify-between">
          <div className="flex items-center gap-3">
            {getCommunicationIcon(communicationMode)}
            <div>
              <h3 className="font-semibold">Chat with {patientName}</h3>
              <p className="text-sm text-muted-foreground">
                {getCommunicationLabel(communicationMode)} Consultation
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={startMeeting} className="gap-2">
              {getCommunicationIcon(communicationMode)}
              Start {getCommunicationLabel(communicationMode)}
            </Button>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {loading ? (
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
            </div>
          ) : messages.length === 0 ? (
            <div className="text-center text-muted-foreground py-8">
              <MessageSquare className="h-8 w-8 mx-auto mb-2" />
              <p>Start the conversation</p>
            </div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender.id === user?.id ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-3 py-2 rounded-lg ${
                    message.sender.id === user?.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  }`}
                >
                  <p className="text-sm">{message.message}</p>
                  <div className="flex items-center justify-between gap-2 mt-1">
                    <span className="text-xs opacity-70">
                      {message.sender.name}
                    </span>
                    <span className="text-xs opacity-70">
                      {formatTime(message.created_at)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <form onSubmit={sendMessage} className="p-4 border-t flex gap-2">
          <Input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            disabled={sending}
            className="flex-1"
          />
          <Button type="submit" disabled={sending || !newMessage.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default ChatWindow;