import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, MapPin, Heart, Grid3x3, Map as MapIcon, X } from 'lucide-react';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { ConversationSidebar, Conversation } from './ConversationSidebar';
import { PropertyCard, Property } from './PropertyCard';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  properties?: Property[];
  timestamp: string;
}

const QUICK_PROMPTS = [
  "Find 2-bedroom apartments in Melbourne under $800k",
  "Show me investment properties with 5%+ yield in Sydney",
  "Coastal properties near good schools on the Gold Coast",
  "Brunswick townhouses with parking under $1.2M",
];

const CONTEXTUAL_PROMPTS = {
  initial: [
    "Find 2-bedroom apartments in Melbourne under $800k",
    "Show me investment properties with 5%+ yield in Sydney",
    "Coastal properties near good schools on the Gold Coast",
    "Brunswick townhouses with parking under $1.2M",
  ],
  afterSearch: [
    "Filter by properties with gym access",
    "Show me only properties near train stations",
    "Compare prices in nearby suburbs",
    "What are the rental yields for these properties?",
  ],
  refinement: [
    "Show me cheaper alternatives",
    "Find similar properties in other suburbs",
    "Which properties have the best investment potential?",
    "Show properties with outdoor space",
  ],
};

const MOCK_PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Modern 2-Bedroom Apartment',
    address: '45 Smith Street',
    suburb: 'Brunswick, VIC',
    price: 'AUD $750,000',
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    landSize: '85m²',
    propertyType: 'Apartment',
    imageUrl: 'https://images.unsplash.com/photo-1559329146-807aff9ff1fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBleHRlcmlvcnxlbnwxfHx8fDE3NjIzMjY4NDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['New Build', 'Gym'],
    estimatedYield: '4.2%',
    lat: -37.7719,
    lng: 144.9631,
  },
  {
    id: '2',
    title: 'Luxury Family Home',
    address: '128 Park Avenue',
    suburb: 'Richmond, VIC',
    price: 'AUD $1,150,000',
    bedrooms: 3,
    bathrooms: 2,
    parking: 2,
    landSize: '180m²',
    propertyType: 'House',
    imageUrl: 'https://images.unsplash.com/photo-1564703048291-bcf7f001d83d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3VzZSUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NjIzNDQxMTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['Pool', 'Garden'],
    lat: -37.8195,
    lng: 144.9975,
  },
  {
    id: '3',
    title: 'Contemporary Townhouse',
    address: '67 Victoria Street',
    suburb: 'South Yarra, VIC',
    price: 'AUD $920,000',
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    landSize: '120m²',
    propertyType: 'Townhouse',
    imageUrl: 'https://images.unsplash.com/photo-1630404515111-2fc17457daa6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjB0b3duaG91c2V8ZW58MXx8fHwxNzYyMjYwMzI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['Tram Access'],
    estimatedYield: '3.8%',
    lat: -37.8398,
    lng: 144.9902,
  },
  {
    id: '4',
    title: 'Urban Living Apartment',
    address: '234 Collins Street',
    suburb: 'Melbourne CBD, VIC',
    price: 'AUD $680,000',
    bedrooms: 1,
    bathrooms: 1,
    parking: 1,
    landSize: '65m²',
    propertyType: 'Apartment',
    imageUrl: 'https://images.unsplash.com/photo-1736007917095-88dd6bc641e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGFwYXJ0bWVudCUyMGJ1aWxkaW5nfGVufDF8fHx8MTc2MjI3MTIxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['CBD', 'Concierge'],
    estimatedYield: '5.1%',
    lat: -37.8136,
    lng: 144.9631,
  },
];

interface ChatInterfaceProps {
  onBack: () => void;
  initialMessage?: string;
}

export function ChatInterface({ onBack, initialMessage }: ChatInterfaceProps) {
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: '1',
      title: 'Melbourne apartments search',
      lastMessage: "I'm after a two-bedroom in Melbourne...",
      timestamp: '2 hours ago',
    },
  ]);
  const [currentConversationId, setCurrentConversationId] = useState('1');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! I'm your Brick AI Property Agent. Tell me what you're looking for and I'll help you find the perfect Australian property. You can describe your budget, preferred location, property type, or any specific features you need.",
      timestamp: new Date().toISOString(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [favorites, setFavorites] = useState<Property[]>([]);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [canvasView, setCanvasView] = useState<'grid' | 'map' | 'empty'>('empty');
  const [canvasProperties, setCanvasProperties] = useState<Property[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Get contextual prompts based on conversation state
  const getCurrentPrompts = () => {
    if (messages.length <= 1) {
      return CONTEXTUAL_PROMPTS.initial;
    } else if (canvasProperties.length > 0) {
      return CONTEXTUAL_PROMPTS.afterSearch;
    } else {
      return CONTEXTUAL_PROMPTS.refinement;
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (initialMessage) {
      handleSendMessage(initialMessage);
    }
  }, [initialMessage]);

  const handleSendMessage = (text?: string) => {
    const messageText = text || inputMessage;
    if (!messageText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage('');

    // Simulate AI response with properties
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `I found ${MOCK_PROPERTIES.length} properties matching your criteria in Melbourne. These options offer great value with convenient CBD access via train and tram. Would you like me to filter by specific features like gym access or secure parking?`,
        properties: MOCK_PROPERTIES,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      
      // Update canvas with properties
      setCanvasProperties(MOCK_PROPERTIES);
      setCanvasView('grid');
    }, 1000);
  };

  const handleQuickPrompt = (prompt: string) => {
    handleSendMessage(prompt);
  };

  const handleToggleFavorite = (propertyId: string) => {
    const property = MOCK_PROPERTIES.find((p) => p.id === propertyId);
    if (!property) return;

    setFavorites((prev) => {
      const exists = prev.find((p) => p.id === propertyId);
      if (exists) {
        return prev.filter((p) => p.id !== propertyId);
      }
      return [...prev, { ...property, isFavorite: true }];
    });
  };

  const handleNewConversation = () => {
    const newConv: Conversation = {
      id: Date.now().toString(),
      title: 'New property search',
      lastMessage: 'Start a new conversation',
      timestamp: 'Just now',
    };
    setConversations((prev) => [newConv, ...prev]);
    setCurrentConversationId(newConv.id);
    setMessages([
      {
        id: '1',
        role: 'assistant',
        content: "Hello! I'm your Brick AI Property Agent. Tell me what you're looking for and I'll help you find the perfect Australian property.",
        timestamp: new Date().toISOString(),
      },
    ]);
    // Reset canvas
    setCanvasView('empty');
    setCanvasProperties([]);
  };

  const handleDeleteConversation = (id: string) => {
    setConversations((prev) => prev.filter((c) => c.id !== id));
    if (currentConversationId === id && conversations.length > 1) {
      setCurrentConversationId(conversations[0].id);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 text-gray-900">
      {/* Sidebar */}
      {sidebarOpen && (
        <div className="w-64 flex-shrink-0 overflow-hidden">
          <ConversationSidebar
            conversations={conversations}
            currentConversationId={currentConversationId}
            onSelectConversation={setCurrentConversationId}
            onNewConversation={handleNewConversation}
            onDeleteConversation={handleDeleteConversation}
            onBack={onBack}
            onToggleSidebar={() => setSidebarOpen(false)}
          />
        </div>
      )}

      {/* Main Chat Area */}
      <div className="flex flex-1 flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4">
          <div className="flex items-center gap-3">
            {!sidebarOpen && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(true)}
                className="text-gray-600 hover:text-gray-900"
              >
                <Grid3x3 className="h-4 w-4" />
              </Button>
            )}
            <div>
              <h2 className="font-medium text-gray-900">Property Search</h2>
              <p className="text-xs text-gray-500">AI-powered recommendations</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedProperty(null)}
              className="relative text-gray-600 hover:text-gray-900"
            >
              <Heart className="h-4 w-4" />
              {favorites.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                  {favorites.length}
                </span>
              )}
            </Button>
            {sidebarOpen && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(false)}
                className="text-gray-600 hover:text-gray-900"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        {/* Split Layout: Chat and Canvas */}
        <div className="flex flex-1 overflow-hidden">
          {/* Chat Section */}
          <div className="flex w-1/2 flex-col border-r border-gray-200">
            {/* Messages */}
            <ScrollArea className="flex-1 p-6" ref={scrollRef}>
              <div className="space-y-6">
                {messages.map((message) => (
                  <div key={message.id}>
                    <div
                      className={`flex ${
                        message.role === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                          message.role === 'user'
                            ? 'bg-gray-900 text-white'
                            : 'bg-white border border-gray-200 text-gray-900'
                        }`}
                      >
                        <p className="text-sm leading-relaxed">{message.content}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Quick Prompts - Always visible */}
            <div className="border-t border-gray-200 bg-gray-50 px-6 py-3">
              <div>
                <p className="mb-2 text-xs text-gray-500">
                  {messages.length <= 1 ? 'Try asking:' : 'You might also ask:'}
                </p>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {getCurrentPrompts().map((prompt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleQuickPrompt(prompt)}
                      className="shrink-0 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs text-gray-700 transition hover:border-gray-300 hover:bg-gray-50"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Input */}
            <div className="border-t border-gray-200 bg-white p-6">
              <div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="relative flex items-center"
                >
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Describe your ideal property..."
                    className="h-14 w-full rounded-2xl border border-gray-300 bg-white px-6 pr-14 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!inputMessage.trim()}
                    className="absolute right-3 flex h-9 w-9 items-center justify-center rounded-full bg-gray-900 text-white transition hover:bg-gray-800 disabled:bg-gray-300"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Canvas Section */}
          <div className="flex w-1/2 flex-col bg-white">
            {/* Canvas Header */}
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                {canvasView !== 'empty' && (
                  <>
                    <MapPin className="h-4 w-4" />
                    <span>{canvasProperties.length} properties found</span>
                  </>
                )}
              </div>
              {canvasView !== 'empty' && (
                <div className="flex gap-2">
                  <Button
                    variant={canvasView === 'grid' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setCanvasView('grid')}
                    className={canvasView === 'grid' ? 'bg-gray-900 text-white' : 'text-gray-600'}
                  >
                    <Grid3x3 className="mr-2 h-4 w-4" />
                    Grid
                  </Button>
                  <Button
                    variant={canvasView === 'map' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setCanvasView('map')}
                    className={canvasView === 'map' ? 'bg-gray-900 text-white' : 'text-gray-600'}
                  >
                    <MapIcon className="mr-2 h-4 w-4" />
                    Map
                  </Button>
                </div>
              )}
            </div>

            {/* Canvas Content */}
            <ScrollArea className="flex-1 p-6">
              {canvasView === 'empty' && (
                <div className="flex h-full items-center justify-center text-gray-400">
                  <div className="text-center">
                    <Sparkles className="mx-auto mb-4 h-16 w-16" />
                    <p className="mb-2">Start a conversation</p>
                    <p className="text-sm">Properties and map will appear here</p>
                  </div>
                </div>
              )}

              {canvasView === 'grid' && canvasProperties.length > 0 && (
                <div className="grid gap-4">
                  {canvasProperties.map((property) => (
                    <PropertyCard
                      key={property.id}
                      property={{
                        ...property,
                        isFavorite: favorites.some((f) => f.id === property.id),
                      }}
                      onToggleFavorite={handleToggleFavorite}
                      onViewDetails={setSelectedProperty}
                    />
                  ))}
                </div>
              )}

              {canvasView === 'map' && canvasProperties.length > 0 && (
                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-8">
                  <div className="flex h-[600px] items-center justify-center text-gray-400">
                    <div className="text-center">
                      <MapIcon className="mx-auto mb-4 h-16 w-16" />
                      <p className="mb-2">Map view</p>
                      <p className="text-sm">Showing {canvasProperties.length} properties</p>
                      <div className="mt-6 space-y-2 text-left">
                        {canvasProperties.map((property) => (
                          <div
                            key={property.id}
                            className="rounded-lg bg-white p-4 shadow-sm cursor-pointer hover:shadow-md transition"
                            onClick={() => setSelectedProperty(property)}
                          >
                            <p className="font-medium text-gray-900">{property.title}</p>
                            <p className="text-sm text-gray-600">{property.suburb}</p>
                            <p className="text-sm text-gray-900">{property.price}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </ScrollArea>
          </div>
        </div>
      </div>

      {/* Property Details Sheet */}
      <Sheet open={!!selectedProperty} onOpenChange={() => setSelectedProperty(null)}>
        <SheetContent className="w-full border-gray-200 bg-white text-gray-900 sm:max-w-lg">
          {selectedProperty && (
            <>
              <SheetHeader>
                <SheetTitle className="text-gray-900">{selectedProperty.title}</SheetTitle>
              </SheetHeader>
              <div className="mt-6 space-y-6">
                <img
                  src={selectedProperty.imageUrl}
                  alt={selectedProperty.title}
                  className="w-full rounded-xl"
                />
                <div>
                  <div className="mb-2">{selectedProperty.price}</div>
                  <p className="text-sm text-gray-600">
                    {selectedProperty.address}, {selectedProperty.suburb}
                  </p>
                </div>
                <div className="flex gap-4">
                  <Badge variant="outline" className="border-gray-300 text-gray-700">
                    {selectedProperty.bedrooms} bed
                  </Badge>
                  <Badge variant="outline" className="border-gray-300 text-gray-700">
                    {selectedProperty.bathrooms} bath
                  </Badge>
                  <Badge variant="outline" className="border-gray-300 text-gray-700">
                    {selectedProperty.landSize}
                  </Badge>
                </div>
                <Button className="w-full rounded-xl bg-gray-900 text-white hover:bg-gray-800">
                  Contact Agent
                </Button>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}