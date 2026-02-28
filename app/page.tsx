"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { 
  Sparkles, 
  Globe, 
  Zap, 
  Languages, 
  BarChart3, 
  Users,
  Video,
  Image,
  FileText,
  Send,
  Loader2
} from "lucide-react"

const platforms = [
  { id: "douyin", name: "抖音", icon: "📱" },
  { id: "xiaohongshu", name: "小红书", icon: "📕" },
  { id: "bilibili", name: "B站", icon: "📺" },
  { id: "shipinhao", name: "视频号", icon: "🎬" },
  { id: "kuaishou", name: "快手", icon: "⚡" },
  { id: "youtube", name: "YouTube", icon: "▶️" },
  { id: "tiktok", name: "TikTok", icon: "🎵" },
  { id: "instagram", name: "Instagram", icon: "📸" },
  { id: "twitter", name: "Twitter/X", icon: "🐦" },
]

export default function Home() {
  const [topic, setTopic] = useState("")
  const [generatedContent, setGeneratedContent] = useState("")
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const handlePlatformChange = (platformId: string, checked: boolean) => {
    if (checked) {
      setSelectedPlatforms([...selectedPlatforms, platformId])
    } else {
      setSelectedPlatforms(selectedPlatforms.filter(id => id !== platformId))
    }
  }

  const generateContent = async () => {
    if (!topic.trim()) return
    
    setIsLoading(true)
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, platforms: selectedPlatforms }),
      })
      const data = await res.json()
      setGeneratedContent(data.content)
    } catch (error) {
      console.error("生成失败:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              ContentForge
            </span>
          </div>
          <nav className="flex items-center gap-4">
            <Button variant="ghost">功能</Button>
            <Button variant="ghost">定价</Button>
            <Button variant="outline">登录</Button>
            <Button>免费开始</Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-violet-200 to-cyan-200 bg-clip-text text-transparent leading-tight">
            一个工具<br />打通全球内容发布
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            AI 帮你创作，一键发布到抖音、小红书、B站、YouTube、TikTok、Instagram 等所有主流平台。中国 + 海外，一个平台搞定。
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {platforms.map(p => (
              <Badge key={p.id} variant="secondary" className="px-3 py-1">
                {p.icon} {p.name}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Generator */}
      <section className="py-12 px-4">
        <div className="container max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Left: Input */}
            <Card className="border-border/50 bg-card/50 backdrop-blur">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-violet-400" />
                  AI 内容生成
                </CardTitle>
                <CardDescription>输入话题或关键词，AI 自动生成适合各平台的内容</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>内容类型</Label>
                  <div className="flex gap-2 mt-2">
                    <Button variant="outline" size="sm" className="gap-1">
                      <Video className="w-4 h-4" /> 视频
                    </Button>
                    <Button variant="outline" size="sm" className="gap-1">
                      <Image className="w-4 h-4" /> 图文
                    </Button>
                    <Button variant="outline" size="sm" className="gap-1">
                      <FileText className="w-4 h-4" /> 文章
                    </Button>
                  </div>
                </div>
                <div>
                  <Label>话题/关键词</Label>
                  <Textarea 
                    placeholder="例如：AI工具推荐、科技新闻、个人成长经验..."
                    className="mt-2"
                    rows={3}
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                  />
                </div>
                <div>
                  <Label>发布平台（可多选）</Label>
                  <div className="grid grid-cols-3 gap-3 mt-2">
                    {platforms.map(platform => (
                      <div key={platform.id} className="flex items-center space-x-2">
                        <Checkbox 
                          id={platform.id}
                          checked={selectedPlatforms.includes(platform.id)}
                          onCheckedChange={(checked) => handlePlatformChange(platform.id, checked as boolean)}
                        />
                        <label htmlFor={platform.id} className="text-sm cursor-pointer">
                          {platform.icon} {platform.name}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
                <Button 
                  className="w-full bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600"
                  onClick={generateContent}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> 生成中...</>
                  ) : (
                    <><Sparkles className="w-4 h-4 mr-2" /> 生成内容</>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Right: Output */}
            <Card className="border-border/50 bg-card/50 backdrop-blur">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-cyan-400" />
                  生成结果
                </CardTitle>
                <CardDescription>AI 为各平台优化的内容</CardDescription>
              </CardHeader>
              <CardContent>
                {generatedContent ? (
                  <div className="space-y-4">
                    <Textarea 
                      value={generatedContent} 
                      onChange={(e) => setGeneratedContent(e.target.value)}
                      rows={12}
                      className="font-mono text-sm"
                    />
                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1">
                        复制内容
                      </Button>
                      <Button className="flex-1 gap-1">
                        <Send className="w-4 h-4" /> 一键发布
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="h-64 flex items-center justify-center text-muted-foreground border-2 border-dashed border-border/50 rounded-lg">
                    <div className="text-center">
                      <Sparkles className="w-12 h-12 mx-auto mb-3 opacity-20" />
                      <p>输入话题并选择平台<br />AI 将为你生成内容</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">为什么选择 ContentForge？</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Sparkles, title: "AI 智能创作", desc: "输入话题，AI 自动生成适合各平台的文案、脚本、配图建议" },
              { icon: Globe, title: "全球平台覆盖", desc: "国内：抖音、小红书、B站。海外：YouTube、TikTok、Instagram" },
              { icon: Zap, title: "智能格式适配", desc: "同一份内容，自动适配各平台格式要求" },
              { icon: Languages, title: "多语言出海", desc: "中文内容一键翻译成英文、日文、韩文等" },
              { icon: BarChart3, title: "数据看板", desc: "跨平台数据汇总，一眼看清哪个平台表现最好" },
              { icon: Users, title: "批量操作", desc: "矩阵账号批量管理，效率提升 10 倍" },
            ].map((feature, i) => (
              <Card key={i} className="border-border/50 bg-card/50 backdrop-blur hover:border-violet-500/50 transition-colors">
                <CardContent className="pt-6">
                  <feature.icon className="w-10 h-10 text-violet-400 mb-4" />
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="container max-w-2xl mx-auto text-center">
          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardContent className="pt-8 pb-8">
              <h3 className="text-2xl font-bold mb-4">🎯 适合谁？</h3>
              <div className="text-left text-muted-foreground space-y-2 mb-6">
                <p>✅ 内容创作者：想同时运营国内+海外账号</p>
                <p>✅ 自媒体团队：需要矩阵账号批量管理</p>
                <p>✅ 跨境电商：想用内容带货打开海外市场</p>
                <p>✅ 个人品牌：想建立全球影响力</p>
              </div>
              <div className="flex gap-3">
                <Input placeholder="留下邮箱，内测优先体验" className="flex-1" />
                <Button className="bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600">
                  立即加入
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8">
        <div className="container text-center text-muted-foreground">
          <p>© 2026 ContentForge. 让创作无国界。</p>
        </div>
      </footer>
    </main>
  )
}