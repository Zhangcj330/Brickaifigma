import { useState, useRef, useEffect } from 'react';
import { Heart, X, Star, Info, Bed, Bath, Car, Maximize2, TrendingUp, MapPin, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { motion, useMotionValue, useTransform, PanInfo } from 'motion/react';

interface Property {
  id: string;
  title: string;
  address: string;
  suburb: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  parking: number;
  landSize: string;
  propertyType: string;
  imageUrl: string;
  tags?: string[];
  estimatedYield?: string;
  description?: string;
  listingAge?: string;
}

interface UserPersona {
  id: string;
  name: string;
  type: string;
  avatar: string;
  bio: string;
  preferences: {
    budget: string;
    location: string[];
    propertyType: string[];
    mustHaves: string[];
    lifestyle: string;
  };
  swipePreferences: {
    right: string;
    left: string;
    up: string;
    down: string;
  };
}

const USER_PERSONAS: UserPersona[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    type: '首次购房者 (First Home Buyer)',
    avatar: '👩‍💼',
    bio: '28岁，市场营销经理，希望在墨尔本CBD附近购买第一套公寓',
    preferences: {
      budget: 'AUD $600k - $800k',
      location: ['Brunswick', 'Richmond', 'Fitzroy', 'South Yarra'],
      propertyType: ['Apartment', 'Studio'],
      mustHaves: ['公共交通', '咖啡文化', '健身房', '安全停车'],
      lifestyle: '城市便利 + 社交活跃 + 步行友好',
    },
    swipePreferences: {
      right: '感兴趣 - 符合预算和位置',
      left: '不合适 - 超预算或位置不佳',
      up: '收藏 - 非常喜欢，需要再看',
      down: '查看详情 - 了解更多信息',
    },
  },
  {
    id: '2',
    name: 'Michael & Emma',
    type: '家庭购房者 (Family Buyers)',
    avatar: '👨‍👩‍👧‍👦',
    bio: '35岁夫妻，两个孩子（5岁和3岁），寻找适合家庭的住宅',
    preferences: {
      budget: 'AUD $1.2M - $1.5M',
      location: ['Brighton', 'Camberwell', 'Kew', 'Balwyn'],
      propertyType: ['House', 'Townhouse'],
      mustHaves: ['好学区', '后院', '安静街区', '多个卧室'],
      lifestyle: '家庭友好 + 学校附近 + 公园绿地',
    },
    swipePreferences: {
      right: '适合家庭 - 符合学区和空间需求',
      left: '不适合 - 空间不足或学区不佳',
      up: '必看清单 - 完美匹配家庭需求',
      down: '深入了解 - 检查学区和社区设施',
    },
  },
  {
    id: '3',
    name: 'David Zhang',
    type: '投资者 (Property Investor)',
    avatar: '💼',
    bio: '42岁，资深投资者，寻找高收益和增值潜力的物业',
    preferences: {
      budget: 'AUD $500k - $900k',
      location: ['Footscray', 'Sunshine', 'Werribee', 'Craigieburn'],
      propertyType: ['Apartment', 'Townhouse', 'Unit'],
      mustHaves: ['租赁需求高', '交通枢纽', '新开发区', '低维护'],
      lifestyle: '投资回报 + 资本增值 + 低空置率',
    },
    swipePreferences: {
      right: '投资价值 - 收益率和增值潜力好',
      left: '回报低 - 收益率不达标',
      up: '高潜力 - 需要详细分析',
      down: '查看数据 - 检查租金和市场趋势',
    },
  },
  {
    id: '4',
    name: 'Jessica Liu',
    type: '单身专业人士 (Young Professional)',
    avatar: '👩‍💻',
    bio: '26岁，软件工程师，希望在CBD工作地点附近找到时尚公寓',
    preferences: {
      budget: 'AUD $450k - $650k',
      location: ['Melbourne CBD', 'Southbank', 'Docklands', 'Carlton'],
      propertyType: ['Apartment', 'Studio'],
      mustHaves: ['步行上班', '现代设计', '健身房', '屋顶露台'],
      lifestyle: '都市生活 + 工作便利 + 社交场所',
    },
    swipePreferences: {
      right: '喜欢 - 现代且交通便利',
      left: '跳过 - 风格不符或距离远',
      up: '最爱 - 设计和位置完美',
      down: '了解更多 - 查看设施和楼层平面图',
    },
  },
  {
    id: '5',
    name: 'Robert & Anne',
    type: '退休换房者 (Downsizers)',
    avatar: '👴👵',
    bio: '62岁夫妻，孩子已独立，希望换成更小但舒适的住宅',
    preferences: {
      budget: 'AUD $800k - $1.1M',
      location: ['Sandringham', 'Elwood', 'Brighton', 'Black Rock'],
      propertyType: ['Apartment', 'Villa', 'Townhouse'],
      mustHaves: ['无需维护', '一层居住', '海滨', '成熟社区'],
      lifestyle: '休闲生活 + 海滨步道 + 低维护 + 安全',
    },
    swipePreferences: {
      right: '合适 - 低维护且位置优越',
      left: '不适合 - 维护要求高',
      up: '理想选择 - 完美的退休住宅',
      down: '查看详情 - 了解维护费和设施',
    },
  },
  {
    id: '6',
    name: 'Tom Wilson',
    type: '海滨生活追求者 (Coastal Lifestyle Seeker)',
    avatar: '🏄‍♂️',
    bio: '33岁，远程工作者，热爱冲浪和海滨生活',
    preferences: {
      budget: 'AUD $700k - $950k',
      location: ['Torquay', 'Mooloolaba', 'Byron Bay', 'Gold Coast'],
      propertyType: ['Apartment', 'Townhouse'],
      mustHaves: ['步行到海滩', '冲浪点', '咖啡馆', '户外空间'],
      lifestyle: '海滨生活 + 户外活动 + 社区氛围',
    },
    swipePreferences: {
      right: '喜欢 - 海滨位置和生活方式匹配',
      left: '不符 - 离海滩太远',
      up: '梦想之家 - 完美海滨物业',
      down: '详细信息 - 查看海滩距离和社区',
    },
  },
];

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
    imageUrl: 'https://images.unsplash.com/photo-1559329146-807aff9ff1fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBleHRlcmlvcnxlbnwxfHx8fDE3NjIzMjY4NDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['New Build', 'Gym Access', 'Tram Stop'],
    estimatedYield: '4.2%',
    description: 'Contemporary apartment with open-plan living, premium appliances, and city views.',
    listingAge: '2 days ago',
  },
  {
    id: '2',
    title: 'Luxury Family Home',
    address: '128 Park Avenue',
    suburb: 'Kew, VIC',
    price: 'AUD $1,350,000',
    bedrooms: 4,
    bathrooms: 3,
    parking: 2,
    landSize: '450m²',
    propertyType: 'House',
    imageUrl: 'https://images.unsplash.com/photo-1564703048291-bcf7f001d83d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3VzZSUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NjIzNDQxMTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Pool', 'Garden', 'Top School Zone'],
    description: 'Spacious family home with pool, manicured gardens, and close to premium schools.',
    listingAge: '1 week ago',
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
    imageUrl: 'https://images.unsplash.com/photo-1630404515111-2fc17457daa6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjB0b3duaG91c2V8ZW58MXx8fHwxNzYyMjYwMzI0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Tram Access', 'Courtyard'],
    estimatedYield: '3.8%',
    description: 'Stylish townhouse with private courtyard, moments from Chapel Street.',
    listingAge: '3 days ago',
  },
  {
    id: '4',
    title: 'CBD Studio Apartment',
    address: '234 Collins Street',
    suburb: 'Melbourne CBD, VIC',
    price: 'AUD $480,000',
    bedrooms: 1,
    bathrooms: 1,
    parking: 0,
    landSize: '42m²',
    propertyType: 'Apartment',
    imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkaW8lMjBhcGFydG1lbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjIzNDQxODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['CBD Location', 'Gym', 'Rooftop'],
    estimatedYield: '4.5%',
    description: 'Compact studio perfect for young professionals, walking distance to everything.',
    listingAge: '5 days ago',
  },
  {
    id: '5',
    title: 'Investment Unit',
    address: '89 Station Road',
    suburb: 'Footscray, VIC',
    price: 'AUD $520,000',
    bedrooms: 2,
    bathrooms: 1,
    parking: 1,
    landSize: '65m²',
    propertyType: 'Unit',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBidWlsZGluZ3xlbnwxfHx8fDE3NjIzNDQyMTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Train Station', 'High Demand', 'Low Maintenance'],
    estimatedYield: '5.1%',
    description: 'Solid investment near major transport hub, strong rental demand.',
    listingAge: '1 day ago',
  },
  {
    id: '6',
    title: 'Beachside Apartment',
    address: '12 Ocean Parade',
    suburb: 'Mooloolaba, QLD',
    price: 'AUD $825,000',
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    landSize: '95m²',
    propertyType: 'Apartment',
    imageUrl: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMGFwYXJ0bWVudCUyMGJhbGNvbnl8ZW58MXx8fHwxNzYyMzQ0MjQxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Ocean Views', 'Beach Access', 'Pool'],
    estimatedYield: '4.0%',
    description: 'Stunning beachfront apartment with ocean views and resort-style amenities.',
    listingAge: '4 days ago',
  },
  {
    id: '7',
    title: 'Low Maintenance Villa',
    address: '56 Seaside Boulevard',
    suburb: 'Brighton, VIC',
    price: 'AUD $950,000',
    bedrooms: 2,
    bathrooms: 2,
    parking: 2,
    landSize: '140m²',
    propertyType: 'Villa',
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB2aWxsYSUyMGV4dGVyaW9yfGVufDF8fHx8MTc2MjM0NDI2N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Single Level', 'Coastal', 'Secure'],
    description: 'Perfect downsizer villa near beach, low maintenance and secure living.',
    listingAge: '6 days ago',
  },
];

interface SwipeablePropertyCardsProps {
  onBack: () => void;
}

export function SwipeablePropertyCards({ onBack }: SwipeablePropertyCardsProps) {
  const [currentPersona, setCurrentPersona] = useState<UserPersona>(USER_PERSONAS[0]);
  const [properties, setProperties] = useState<Property[]>(MOCK_PROPERTIES);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [swipeStats, setSwipeStats] = useState({
    right: 0,
    left: 0,
    up: 0,
    down: 0,
  });

  const currentProperty = properties[currentIndex];

  const handleSwipe = (direction: 'left' | 'right' | 'up' | 'down') => {
    setSwipeStats(prev => ({
      ...prev,
      [direction]: prev[direction] + 1,
    }));

    // Move to next card
    setTimeout(() => {
      setCurrentIndex(prev => prev + 1);
    }, 300);
  };

  const resetCards = () => {
    setCurrentIndex(0);
    setSwipeStats({ right: 0, left: 0, up: 0, down: 0 });
  };

  if (currentIndex >= properties.length) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-medium text-gray-900 mb-4">已查看所有房产！</h2>
          <p className="text-gray-600 mb-6">
            你已经浏览完所有房产。查看你的滑动统计或重新开始。
          </p>
          
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">滑动统计</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                  <Heart className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-600">感兴趣</div>
                  <div className="text-lg font-medium text-gray-900">{swipeStats.right}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center">
                  <X className="h-5 w-5 text-red-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-600">跳过</div>
                  <div className="text-lg font-medium text-gray-900">{swipeStats.left}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-yellow-100 flex items-center justify-center">
                  <Star className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-600">收藏</div>
                  <div className="text-lg font-medium text-gray-900">{swipeStats.up}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <Info className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-600">查看详情</div>
                  <div className="text-lg font-medium text-gray-900">{swipeStats.down}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" onClick={onBack} className="flex-1">
              返回首页
            </Button>
            <Button onClick={resetCards} className="flex-1">
              重新开始
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition"
          >
            <ArrowLeft className="h-4 w-4" />
            返回
          </button>
          <h1 className="text-lg font-medium text-gray-900">Brick AI 滑动选房</h1>
          <div className="text-sm text-gray-600">
            {currentIndex + 1} / {properties.length}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: User Persona */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">用户画像</h2>
              
              <div className="space-y-4">
                <select
                  value={currentPersona.id}
                  onChange={(e) => {
                    const persona = USER_PERSONAS.find(p => p.id === e.target.value);
                    if (persona) setCurrentPersona(persona);
                  }}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                >
                  {USER_PERSONAS.map(persona => (
                    <option key={persona.id} value={persona.id}>
                      {persona.avatar} {persona.name} - {persona.type}
                    </option>
                  ))}
                </select>

                <div>
                  <div className="text-6xl mb-3 text-center">{currentPersona.avatar}</div>
                  <h3 className="font-medium text-gray-900">{currentPersona.name}</h3>
                  <p className="text-sm text-gray-600 mb-4">{currentPersona.bio}</p>
                </div>

                <div className="space-y-3 pt-3 border-t border-gray-100">
                  <div>
                    <div className="text-xs font-medium text-gray-500 uppercase mb-1">预算</div>
                    <div className="text-sm text-gray-900">{currentPersona.preferences.budget}</div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-gray-500 uppercase mb-1">偏好区域</div>
                    <div className="flex flex-wrap gap-1">
                      {currentPersona.preferences.location.map((loc, i) => (
                        <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded">
                          {loc}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-gray-500 uppercase mb-1">房产类型</div>
                    <div className="flex flex-wrap gap-1">
                      {currentPersona.preferences.propertyType.map((type, i) => (
                        <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded">
                          {type}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-gray-500 uppercase mb-1">必备条件</div>
                    <div className="text-sm text-gray-900">
                      {currentPersona.preferences.mustHaves.join(' • ')}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Swipe Instructions */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="font-medium text-gray-900 mb-4">滑动操作说明</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <Heart className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="text-sm">
                    <div className="font-medium text-gray-900">右滑 →</div>
                    <div className="text-gray-600">{currentPersona.swipePreferences.right}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <X className="h-4 w-4 text-red-600" />
                  </div>
                  <div className="text-sm">
                    <div className="font-medium text-gray-900">左滑 ←</div>
                    <div className="text-gray-600">{currentPersona.swipePreferences.left}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0">
                    <Star className="h-4 w-4 text-yellow-600" />
                  </div>
                  <div className="text-sm">
                    <div className="font-medium text-gray-900">上滑 ↑</div>
                    <div className="text-gray-600">{currentPersona.swipePreferences.up}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Info className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="text-sm">
                    <div className="font-medium text-gray-900">下滑 ↓</div>
                    <div className="text-gray-600">{currentPersona.swipePreferences.down}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="font-medium text-gray-900 mb-4">当前统计</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-medium text-green-600">{swipeStats.right}</div>
                  <div className="text-xs text-gray-600">感兴趣</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-medium text-red-600">{swipeStats.left}</div>
                  <div className="text-xs text-gray-600">跳过</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-medium text-yellow-600">{swipeStats.up}</div>
                  <div className="text-xs text-gray-600">收藏</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-medium text-blue-600">{swipeStats.down}</div>
                  <div className="text-xs text-gray-600">查看详情</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Swipeable Cards */}
          <div className="lg:col-span-2">
            <SwipeCard
              property={currentProperty}
              onSwipe={handleSwipe}
              remainingCards={properties.length - currentIndex - 1}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

interface SwipeCardProps {
  property: Property;
  onSwipe: (direction: 'left' | 'right' | 'up' | 'down') => void;
  remainingCards: number;
}

function SwipeCard({ property, onSwipe, remainingCards }: SwipeCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateZ = useTransform(x, [-200, 200], [-15, 15]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 100;
    
    if (Math.abs(info.offset.x) > threshold || Math.abs(info.offset.y) > threshold) {
      if (Math.abs(info.offset.x) > Math.abs(info.offset.y)) {
        // Horizontal swipe
        if (info.offset.x > 0) {
          onSwipe('right');
        } else {
          onSwipe('left');
        }
      } else {
        // Vertical swipe
        if (info.offset.y < 0) {
          onSwipe('up');
        } else {
          onSwipe('down');
        }
      }
    } else {
      // Reset position
      x.set(0);
      y.set(0);
    }
  };

  return (
    <div className="relative h-[600px] flex items-center justify-center">
      {/* Background cards for depth effect */}
      {remainingCards > 0 && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="absolute w-full max-w-md bg-white rounded-2xl shadow-lg"
            style={{
              transform: 'scale(0.95) translateY(10px)',
              opacity: 0.5,
            }}
          >
            <div className="h-[600px]" />
          </div>
        </div>
      )}

      {/* Main card */}
      <motion.div
        className="absolute w-full max-w-md cursor-grab active:cursor-grabbing"
        style={{ x, y, rotateZ, opacity }}
        drag
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        onDragEnd={handleDragEnd}
        whileTap={{ scale: 1.05 }}
      >
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
          {/* Image */}
          <div className="relative h-80 bg-gray-200">
            <img
              src={property.imageUrl}
              alt={property.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4">
              <Badge className="bg-white/90 text-gray-900 backdrop-blur-sm">
                {property.listingAge}
              </Badge>
            </div>
            {property.estimatedYield && (
              <div className="absolute top-4 right-4">
                <Badge className="bg-green-600 text-white">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  {property.estimatedYield} yield
                </Badge>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-xl font-medium text-gray-900 mb-1">
                  {property.title}
                </h3>
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <MapPin className="h-4 w-4" />
                  <span>{property.address}, {property.suburb}</span>
                </div>
              </div>
            </div>

            <div className="text-2xl font-medium text-gray-900 mb-4">
              {property.price}
            </div>

            {/* Stats */}
            <div className="flex items-center gap-4 mb-4 pb-4 border-b border-gray-100">
              <div className="flex items-center gap-1.5 text-sm text-gray-700">
                <Bed className="h-4 w-4" />
                <span>{property.bedrooms}</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-gray-700">
                <Bath className="h-4 w-4" />
                <span>{property.bathrooms}</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-gray-700">
                <Car className="h-4 w-4" />
                <span>{property.parking}</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-gray-700">
                <Maximize2 className="h-4 w-4" />
                <span>{property.landSize}</span>
              </div>
            </div>

            {/* Tags */}
            {property.tags && property.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {property.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center rounded-md bg-gray-100 px-2 py-1 text-xs text-gray-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Description */}
            <p className="text-sm text-gray-600 leading-relaxed">
              {property.description}
            </p>
          </div>

          {/* Action buttons */}
          <div className="px-6 pb-6 flex items-center justify-center gap-4">
            <button
              onClick={() => onSwipe('left')}
              className="h-14 w-14 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center hover:border-red-500 hover:bg-red-50 transition group"
            >
              <X className="h-6 w-6 text-gray-600 group-hover:text-red-600" />
            </button>
            <button
              onClick={() => onSwipe('down')}
              className="h-12 w-12 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center hover:border-blue-500 hover:bg-blue-50 transition group"
            >
              <Info className="h-5 w-5 text-gray-600 group-hover:text-blue-600" />
            </button>
            <button
              onClick={() => onSwipe('up')}
              className="h-12 w-12 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center hover:border-yellow-500 hover:bg-yellow-50 transition group"
            >
              <Star className="h-5 w-5 text-gray-600 group-hover:text-yellow-600" />
            </button>
            <button
              onClick={() => onSwipe('right')}
              className="h-14 w-14 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center hover:border-green-500 hover:bg-green-50 transition group"
            >
              <Heart className="h-6 w-6 text-gray-600 group-hover:text-green-600" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
