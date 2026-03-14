import { useState } from 'react';
import { ArrowLeft, Send, Sparkles, MapPin, Heart, Grid3x3, Map as MapIcon, X, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';

interface DesignSystemProps {
  onBack: () => void;
}

type ColorToken = {
  name: string;
  value: string;
  text: string;
  border?: boolean;
  description?: string;
};

type ColorGroup = {
  category: string;
  colors: ColorToken[];
};

export function DesignSystem({ onBack }: DesignSystemProps) {
  const [activeTab, setActiveTab] = useState<'colors' | 'typography' | 'components' | 'spacing' | 'gradients'>('colors');

  const colorTokens: ColorGroup[] = [
    {
      category: '主色调 (Primary)',
      colors: [
        { name: 'primary', value: '#030213', text: 'white' },
        { name: 'primary-foreground', value: '#ffffff', text: 'black', border: true },
      ]
    },
    {
      category: '背景色 (Background)',
      colors: [
        { name: 'background', value: '#ffffff', text: 'black', border: true },
        { name: 'foreground', value: '#252525', text: 'white' },
      ]
    },
    {
      category: '次要色调 (Secondary)',
      colors: [
        { name: 'secondary', value: '#f3f3f5', text: 'black', border: true },
        { name: 'secondary-foreground', value: '#030213', text: 'white' },
      ]
    },
    {
      category: '中性色 (Muted)',
      colors: [
        { name: 'muted', value: '#ececf0', text: 'black', border: true },
        { name: 'muted-foreground', value: '#717182', text: 'white' },
      ]
    },
    {
      category: '强调色 (Accent)',
      colors: [
        { name: 'accent', value: '#e9ebef', text: 'black', border: true },
        { name: 'accent-foreground', value: '#030213', text: 'white' },
      ]
    },
    {
      category: '语义色 (Semantic)',
      colors: [
        { name: 'destructive', value: '#d4183d', text: 'white' },
        { name: 'destructive-foreground', value: '#ffffff', text: 'black', border: true },
      ]
    },
    {
      category: '边框与输入 (Border & Input)',
      colors: [
        { name: 'border', value: 'rgba(0, 0, 0, 0.1)', text: 'black', border: true },
        { name: 'input-background', value: '#f3f3f5', text: 'black', border: true },
        { name: 'switch-background', value: '#cbced4', text: 'black' },
      ]
    },
    {
      category: '文本灰度 (Text Grays)',
      colors: [
        { name: 'gray-900', value: '#111827', text: 'white', description: '主要文本' },
        { name: 'gray-700', value: '#374151', text: 'white', description: '悬停文本' },
        { name: 'gray-600', value: '#4b5563', text: 'white', description: '次要文本' },
        { name: 'gray-500', value: '#6b7280', text: 'white', description: '辅助信息' },
        { name: 'gray-400', value: '#9ca3af', text: 'white', description: '占位符' },
        { name: 'gray-300', value: '#d1d5db', text: 'black', border: true, description: '边框' },
        { name: 'gray-200', value: '#e5e7eb', text: 'black', border: true, description: '分隔线' },
        { name: 'gray-50', value: '#f9fafb', text: 'black', border: true, description: '背景' },
      ]
    },
  ];

  const typographyExamples = [
    { tag: 'h1', label: 'Heading 1', size: 'text-2xl', weight: 'font-medium', sample: 'Discover Australian property with AI' },
    { tag: 'h2', label: 'Heading 2', size: 'text-xl', weight: 'font-medium', sample: 'Modern 2-Bedroom Apartment' },
    { tag: 'h3', label: 'Heading 3', size: 'text-lg', weight: 'font-medium', sample: 'Property Features' },
    { tag: 'h4', label: 'Heading 4', size: 'text-base', weight: 'font-medium', sample: 'Brunswick, VIC' },
    { tag: 'p', label: 'Paragraph', size: 'text-base', weight: 'font-normal', sample: 'Talk naturally about your property goals and let AI instantly surface Australian recommendations.' },
    { tag: 'label', label: 'Label', size: 'text-base', weight: 'font-medium', sample: 'Start chatting now' },
    { tag: 'small', label: 'Small Text', size: 'text-sm', weight: 'font-normal', sample: 'Additional information and details' },
    { tag: 'tiny', label: 'Tiny Text', size: 'text-xs', weight: 'font-normal', sample: 'AUSTRALIAN PROPERTY INTELLIGENCE' },
  ];

  const spacingExamples = [
    { name: 'gap-2', value: '0.5rem', pixels: '8px', usage: '紧密元素间距' },
    { name: 'gap-4', value: '1rem', pixels: '16px', usage: '标准元素间距' },
    { name: 'gap-6', value: '1.5rem', pixels: '24px', usage: '松散元素间距' },
    { name: 'px-4', value: '1rem', pixels: '16px', usage: '按钮/输入横向内边距' },
    { name: 'py-1.5', value: '0.375rem', pixels: '6px', usage: '按钮纵向内边距' },
    { name: 'p-6', value: '1.5rem', pixels: '24px', usage: '卡片内边距（移动端）' },
    { name: 'p-8', value: '2rem', pixels: '32px', usage: '卡片内边距（桌面端）' },
    { name: 'mt-6', value: '1.5rem', pixels: '24px', usage: '小区块间距' },
    { name: 'mt-12', value: '3rem', pixels: '48px', usage: '中区块间距' },
    { name: 'mt-24', value: '6rem', pixels: '96px', usage: '大区块间距' },
  ];

  const radiusExamples = [
    { name: 'rounded-md', value: '6px', usage: '小圆角' },
    { name: 'rounded-lg', value: '8px', usage: '标准圆角' },
    { name: 'rounded-xl', value: '12px', usage: '中等圆角' },
    { name: 'rounded-2xl', value: '16px', usage: '大圆角' },
    { name: 'rounded-3xl', value: '24px', usage: '超大圆角' },
    { name: 'rounded-full', value: '9999px', usage: '完全圆形' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition"
            >
              <ArrowLeft className="h-4 w-4" />
              返回
            </button>
            <div className="h-6 w-px bg-gray-300" />
            <h1 className="text-lg font-medium text-gray-900">Brick AI 设计系统</h1>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveTab('colors')}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
              activeTab === 'colors'
                ? 'bg-gray-900 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            颜色系统
          </button>
          <button
            onClick={() => setActiveTab('typography')}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
              activeTab === 'typography'
                ? 'bg-gray-900 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            排版
          </button>
          <button
            onClick={() => setActiveTab('components')}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
              activeTab === 'components'
                ? 'bg-gray-900 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            组件
          </button>
          <button
            onClick={() => setActiveTab('spacing')}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
              activeTab === 'spacing'
                ? 'bg-gray-900 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            间距 & 圆角
          </button>
          <button
            onClick={() => setActiveTab('gradients')}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
              activeTab === 'gradients'
                ? 'bg-gray-900 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            渐变背景
          </button>
        </div>

        {/* Content */}
        <ScrollArea className="h-[calc(100vh-220px)]">
          {activeTab === 'colors' && (
            <div className="space-y-8">
              {colorTokens.map((group) => (
                <div key={group.category} className="bg-white rounded-xl border border-gray-200 p-6">
                  <h2 className="text-lg font-medium text-gray-900 mb-4">{group.category}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {group.colors.map((color) => (
                      <div
                        key={color.name}
                        className="flex flex-col gap-2"
                      >
                        <div
                          className={`h-24 rounded-lg flex items-center justify-center ${color.border ? 'border border-gray-300' : ''}`}
                          style={{ backgroundColor: color.value }}
                        >
                          <span className={`text-sm font-medium ${color.text === 'white' ? 'text-white' : 'text-gray-900'}`}>
                            Aa
                          </span>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{color.name}</div>
                          <div className="text-xs text-gray-500 font-mono">{color.value}</div>
                          {color.description && (
                            <div className="text-xs text-gray-600 mt-1">{color.description}</div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'typography' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-6">字体层级</h2>
                <div className="space-y-6">
                  {typographyExamples.map((example) => (
                    <div key={example.tag} className="flex items-start gap-6 pb-6 border-b border-gray-100 last:border-0">
                      <div className="w-32 flex-shrink-0">
                        <div className="text-sm font-medium text-gray-900">{example.label}</div>
                        <div className="text-xs text-gray-500 mt-1">{example.size}</div>
                        <div className="text-xs text-gray-500">{example.weight}</div>
                      </div>
                      <div className={`flex-1 ${example.size} ${example.weight} text-gray-900`}>
                        {example.sample}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-4">字重 (Font Weight)</h2>
                <div className="space-y-3">
                  <div className="flex items-center gap-4">
                    <span className="w-40 text-sm text-gray-600">font-normal (400)</span>
                    <span className="font-normal text-gray-900">用于正文和输入框</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="w-40 text-sm text-gray-600">font-medium (500)</span>
                    <span className="font-medium text-gray-900">用于标题、按钮和标签</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-4">特殊排版</h2>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-600 mb-2">大写标签 (Uppercase Label)</div>
                    <div className="inline-flex items-center rounded-full border border-gray-200 bg-white/60 px-4 py-1 text-xs font-medium uppercase tracking-[0.3em] text-gray-600 backdrop-blur-sm">
                      AUSTRALIAN PROPERTY INTELLIGENCE
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'components' && (
            <div className="space-y-6">
              {/* Buttons */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-6">按钮变体</h2>
                <div className="space-y-6">
                  <div>
                    <div className="text-sm text-gray-600 mb-3">Primary</div>
                    <div className="flex flex-wrap items-center gap-3">
                      <Button variant="default" size="sm">Small</Button>
                      <Button variant="default">Default</Button>
                      <Button variant="default" size="lg">Large</Button>
                      <Button variant="default" size="icon"><Heart className="h-4 w-4" /></Button>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-3">Outline</div>
                    <div className="flex flex-wrap items-center gap-3">
                      <Button variant="outline" size="sm">Small</Button>
                      <Button variant="outline">Default</Button>
                      <Button variant="outline" size="lg">Large</Button>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-3">Ghost</div>
                    <div className="flex flex-wrap items-center gap-3">
                      <Button variant="ghost" size="sm">Small</Button>
                      <Button variant="ghost">Default</Button>
                      <Button variant="ghost" size="lg">Large</Button>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-3">Secondary</div>
                    <div className="flex flex-wrap items-center gap-3">
                      <Button variant="secondary" size="sm">Small</Button>
                      <Button variant="secondary">Default</Button>
                      <Button variant="secondary" size="lg">Large</Button>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-3">Destructive</div>
                    <div className="flex flex-wrap items-center gap-3">
                      <Button variant="destructive" size="sm">Small</Button>
                      <Button variant="destructive">Default</Button>
                      <Button variant="destructive" size="lg">Large</Button>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-3">自定义圆形按钮</div>
                    <div className="flex flex-wrap items-center gap-3">
                      <button className="rounded-full border border-gray-300 px-4 py-1.5 text-sm text-gray-700 hover:border-gray-400 hover:text-gray-900 transition">
                        Sign in
                      </button>
                      <button className="rounded-full bg-gray-900 px-4 py-1.5 text-sm font-medium text-white hover:bg-gray-800 transition">
                        Try the chat
                      </button>
                      <button className="h-9 w-9 rounded-full bg-gray-900 text-white hover:bg-gray-800 transition flex items-center justify-center">
                        <Send className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Badges */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-6">标签 (Badges)</h2>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-600 mb-3">标准标签</div>
                    <div className="flex flex-wrap items-center gap-3">
                      <Badge variant="default">Default</Badge>
                      <Badge variant="secondary">Secondary</Badge>
                      <Badge variant="outline">Outline</Badge>
                      <Badge variant="destructive">Destructive</Badge>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-3">房产标签</div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-md bg-gray-100 px-2 py-1 text-xs text-gray-700">
                        New Build
                      </span>
                      <span className="inline-flex items-center rounded-md bg-gray-100 px-2 py-1 text-xs text-gray-700">
                        Gym Access
                      </span>
                      <span className="inline-flex items-center rounded-md bg-gray-100 px-2 py-1 text-xs text-gray-700">
                        Pool
                      </span>
                      <span className="inline-flex items-center rounded-md bg-gray-100 px-2 py-1 text-xs text-gray-700">
                        Garden
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Message Bubbles */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-6">消息气泡</h2>
                <div className="space-y-4 max-w-2xl">
                  <div className="flex justify-end">
                    <div className="max-w-[80%] rounded-2xl border border-gray-900 bg-gray-900 px-4 py-3 text-sm text-white">
                      I'm after a two-bedroom in Melbourne around AUD 1.2M with an easy CBD commute.
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="max-w-[80%] rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900">
                      No worries. Brunswick, Richmond, and South Yarra match the budget and have frequent train and tram links. Do you prefer an apartment or townhouse?
                    </div>
                  </div>
                </div>
              </div>

              {/* Input */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-6">输入框</h2>
                <div className="space-y-4">
                  <div className="relative flex items-center rounded-2xl border border-gray-300 bg-white px-4 py-1.5 max-w-2xl">
                    <input
                      type="text"
                      placeholder="Ask Brick AI for the home you want..."
                      className="h-14 w-full bg-transparent pr-12 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
                    />
                    <button className="absolute right-3 flex h-9 w-9 items-center justify-center rounded-full bg-gray-900 text-white hover:bg-gray-800 transition">
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Icons */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-6">图标 (Lucide React)</h2>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-600 mb-3">常用图标</div>
                    <div className="flex flex-wrap items-center gap-4">
                      <div className="flex flex-col items-center gap-2">
                        <div className="h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center">
                          <Send className="h-5 w-5 text-gray-700" />
                        </div>
                        <span className="text-xs text-gray-600">Send</span>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <div className="h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center">
                          <Sparkles className="h-5 w-5 text-gray-700" />
                        </div>
                        <span className="text-xs text-gray-600">Sparkles</span>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <div className="h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center">
                          <MapPin className="h-5 w-5 text-gray-700" />
                        </div>
                        <span className="text-xs text-gray-600">MapPin</span>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <div className="h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center">
                          <Heart className="h-5 w-5 text-gray-700" />
                        </div>
                        <span className="text-xs text-gray-600">Heart</span>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <div className="h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center">
                          <Grid3x3 className="h-5 w-5 text-gray-700" />
                        </div>
                        <span className="text-xs text-gray-600">Grid3x3</span>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <div className="h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center">
                          <MapIcon className="h-5 w-5 text-gray-700" />
                        </div>
                        <span className="text-xs text-gray-600">Map</span>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <div className="h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center">
                          <X className="h-5 w-5 text-gray-700" />
                        </div>
                        <span className="text-xs text-gray-600">X</span>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <div className="h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center">
                          <CheckCircle2 className="h-5 w-5 text-gray-700" />
                        </div>
                        <span className="text-xs text-gray-600">CheckCircle2</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-3">图标尺寸</div>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <Heart className="h-4 w-4 text-gray-700" />
                        <span className="text-xs text-gray-600">h-4 w-4 (小)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Heart className="h-5 w-5 text-gray-700" />
                        <span className="text-xs text-gray-600">h-5 w-5 (中)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Heart className="h-6 w-6 text-gray-700" />
                        <span className="text-xs text-gray-600">h-6 w-6 (大)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'spacing' && (
            <div className="space-y-6">
              {/* Spacing */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-6">间距系统</h2>
                <div className="space-y-4">
                  {spacingExamples.map((spacing) => (
                    <div key={spacing.name} className="flex items-center gap-6 pb-4 border-b border-gray-100 last:border-0">
                      <div className="w-32 flex-shrink-0">
                        <div className="text-sm font-medium text-gray-900 font-mono">{spacing.name}</div>
                        <div className="text-xs text-gray-500">{spacing.pixels}</div>
                      </div>
                      <div className="flex-1">
                        <div className="h-8 bg-blue-100 rounded" style={{ width: spacing.value }}></div>
                      </div>
                      <div className="w-48 text-sm text-gray-600">{spacing.usage}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Border Radius */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-6">圆角系统</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {radiusExamples.map((radius) => (
                    <div key={radius.name} className="space-y-3">
                      <div
                        className={`h-24 bg-gray-900 ${radius.name} flex items-center justify-center`}
                      >
                        <span className="text-white text-sm font-medium">{radius.value}</span>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900 font-mono">{radius.name}</div>
                        <div className="text-xs text-gray-500">{radius.usage}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shadows */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-6">阴影效果</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="h-32 bg-white rounded-2xl border border-gray-200 shadow-[0_20px_70px_-15px_rgba(0,0,0,0.1)] flex items-center justify-center">
                      <span className="text-sm text-gray-600">Card Shadow</span>
                    </div>
                    <div className="text-xs text-gray-500 font-mono">
                      shadow-[0_20px_70px_-15px_rgba(0,0,0,0.1)]
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-32 bg-white/80 backdrop-blur-xl rounded-2xl border border-gray-200 shadow-[0_20px_70px_-15px_rgba(0,0,0,0.1)] flex items-center justify-center">
                      <span className="text-sm text-gray-600">Card with Blur</span>
                    </div>
                    <div className="text-xs text-gray-500 font-mono">
                      bg-white/80 + backdrop-blur-xl
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'gradients' && (
            <div className="space-y-6">
              {/* Aurora */}
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="relative h-64 bg-gradient-to-b from-blue-50 via-white to-emerald-50">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(74,95,255,0.08),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(92,255,211,0.08),_transparent_45%)]" />
                  <div className="relative h-full flex items-center justify-center">
                    <div className="text-center">
                      <h3 className="text-xl font-medium text-gray-900">Aurora</h3>
                      <p className="text-sm text-gray-600 mt-2">蓝绿渐变 - 澳大利亚房产智能</p>
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-gray-50 border-t border-gray-200">
                  <div className="text-xs text-gray-600 space-y-1 font-mono">
                    <div>base: bg-gradient-to-b from-blue-50 via-white to-emerald-50</div>
                    <div className="text-[10px] text-gray-500 leading-relaxed">
                      overlay: bg-[radial-gradient(circle_at_top,_rgba(74,95,255,0.08),_transparent_55%), radial-gradient(circle_at_bottom,_rgba(92,255,211,0.08),_transparent_45%)]
                    </div>
                  </div>
                </div>
              </div>

              {/* Dusk */}
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="relative h-64 bg-gradient-to-b from-orange-50 via-white to-amber-50">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,148,74,0.12),_transparent_52%),radial-gradient(circle_at_bottom,_rgba(255,191,105,0.1),_transparent_50%)]" />
                  <div className="relative h-full flex items-center justify-center">
                    <div className="text-center">
                      <h3 className="text-xl font-medium text-gray-900">Dusk</h3>
                      <p className="text-sm text-gray-600 mt-2">橙黄渐变 - 投资者模式</p>
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-gray-50 border-t border-gray-200">
                  <div className="text-xs text-gray-600 space-y-1 font-mono">
                    <div>base: bg-gradient-to-b from-orange-50 via-white to-amber-50</div>
                    <div className="text-[10px] text-gray-500 leading-relaxed">
                      overlay: bg-[radial-gradient(circle_at_top,_rgba(255,148,74,0.12),_transparent_52%), radial-gradient(circle_at_bottom,_rgba(255,191,105,0.1),_transparent_50%)]
                    </div>
                  </div>
                </div>
              </div>

              {/* Coastal */}
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="relative h-64 bg-gradient-to-b from-cyan-50 via-white to-blue-50">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(76,201,240,0.12),_transparent_58%),radial-gradient(circle_at_bottom,_rgba(129,236,236,0.1),_transparent_48%)]" />
                  <div className="relative h-full flex items-center justify-center">
                    <div className="text-center">
                      <h3 className="text-xl font-medium text-gray-900">Coastal</h3>
                      <p className="text-sm text-gray-600 mt-2">青蓝渐变 - 海滨生活策展</p>
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-gray-50 border-t border-gray-200">
                  <div className="text-xs text-gray-600 space-y-1 font-mono">
                    <div>base: bg-gradient-to-b from-cyan-50 via-white to-blue-50</div>
                    <div className="text-[10px] text-gray-500 leading-relaxed">
                      overlay: bg-[radial-gradient(circle_at_top,_rgba(76,201,240,0.12),_transparent_58%), radial-gradient(circle_at_bottom,_rgba(129,236,236,0.1),_transparent_48%)]
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </ScrollArea>
      </div>
    </div>
  );
}
