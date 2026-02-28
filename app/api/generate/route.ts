import OpenAI from "openai"
import { NextRequest, NextResponse } from "next/server"

// 使用阿里云百炼 API
const openai = new OpenAI({
  apiKey: process.env.DASHSCOPE_API_KEY,
  baseURL: "https://dashscope.aliyuncs.com/compatible-mode/v1",
})

const platformGuides: Record<string, string> = {
  douyin: "抖音：短视频平台，适合15-60秒视频，文案要抓眼球，前3秒必须有吸引力",
  xiaohongshu: "小红书：图文平台，标题要有emoji，正文要分段，结尾要有互动引导",
  bilibili: "B站：中长视频平台，标题要有梗或干货，文案要有深度，适合知识分享",
  shipinhao: "视频号：微信生态，适合朋友圈传播，内容要接地气",
  kuaishou: "快手：短视频平台，适合接地气的内容，老铁文化",
  youtube: "YouTube：国际视频平台，标题要关键词优化，描述要详细",
  tiktok: "TikTok：国际短视频平台，前3秒决定生死，要有hook",
  instagram: "Instagram：图文+短视频平台，视觉效果重要，标签要用好",
  twitter: "Twitter/X：短文本平台，280字限制，要简洁有力",
}

export async function POST(req: NextRequest) {
  try {
    const { topic, platforms } = await req.json()

    if (!topic) {
      return NextResponse.json({ error: "请输入话题" }, { status: 400 })
    }

    const selectedPlatforms = platforms.length > 0 
      ? platforms.map((p: string) => platformGuides[p] || p).join("\n")
      : "通用内容，适合各平台"

    const prompt = `你是一位专业的内容创作者，擅长为各社交媒体平台创作内容。

用户话题：${topic}

目标平台要求：
${selectedPlatforms}

请根据话题和平台特点，创作一份内容。格式要求：
1. 先给出一个吸引人的标题
2. 然后是正文内容
3. 如果有多个平台，请针对每个平台给出适配建议
4. 添加合适的emoji表情让内容更生动

直接输出内容，不要有多余解释。`

    // 使用阿里云百炼的 qwen 模型
    const completion = await openai.chat.completions.create({
      model: "qwen-plus",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 2000,
    })

    const content = completion.choices[0]?.message?.content || "生成失败，请重试"

    return NextResponse.json({ content })
  } catch (error) {
    console.error("生成错误:", error)
    return NextResponse.json(
      { error: "生成失败，请检查API配置" },
      { status: 500 }
    )
  }
}