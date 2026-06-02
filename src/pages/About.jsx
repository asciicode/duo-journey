import { Bot, Code2, Heart, Lightbulb, Sparkles } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const interests = [
  { icon: Bot, label: "AI & Machine Learning" },
  { icon: Code2, label: "Software Engineering" },
  { icon: Lightbulb, label: "Creative Problem Solving" },
  { icon: Sparkles, label: "Prompt Engineering" },
]

function PersonCard({ name, role, bio, emoji }) {
  return (
    <Card className="min-w-[260px] flex-1">
      <CardHeader className="pb-2 text-center">
        <div className="mb-2 text-5xl">{emoji}</div>
        <CardTitle className="text-xl">{name}</CardTitle>
        <CardDescription>{role}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-center text-sm leading-relaxed text-muted-foreground">{bio}</p>
      </CardContent>
    </Card>
  )
}

export function About() {
  return (
    <main className="container mx-auto max-w-3xl space-y-10 px-4 py-12">
      <div className="space-y-2 text-center">
        <div className="flex justify-center">
          <Badge variant="secondary">
            <Heart className="mr-1 h-3 w-3 text-pink-500" /> Our Story
          </Badge>
        </div>
        <h1 className="text-3xl font-bold">About Us</h1>
        <p className="text-muted-foreground">
          We&apos;re Allen and Cecille — a couple on a shared mission to explore, learn, and share everything
          about Artificial Intelligence.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-6">
        <PersonCard
          emoji="👨‍💻"
          name="Allen"
          role="Software Engineer & AI Enthusiast"
          bio="Allen is a software engineer who loves diving deep into AI tools, automation, and building things that make life smarter. He experiments with large language models, coding agents, and enterprise integrations."
        />
        <PersonCard
          emoji="👩‍🎨"
          name="Cecille"
          role="Creative & Curious Learner"
          bio="Cecille brings the creative perspective — exploring how AI can enhance storytelling, content creation, and everyday tasks. She keeps the journey grounded and fun with fresh eyes on every experiment."
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" /> Our AI Journey
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            What started as individual curiosity grew into a shared adventure. We began exploring AI tools
            together — from conversational assistants to code generation, image creation, and beyond.
          </p>
          <p>
            We believe AI isn&apos;t just for tech experts. It&apos;s for everyone willing to explore. Our YouTube
            channel documents our experiments — the wins, the surprises, and the lessons learned.
          </p>
          <p>Join us as we navigate this fast-moving world, one experiment at a time. 🚀</p>
        </CardContent>
      </Card>

      <div className="space-y-3">
        <h2 className="text-center text-lg font-semibold">What We Explore</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {interests.map(({ icon: Icon, label }) => (
            <Badge key={label} variant="outline" className="flex items-center gap-1.5 px-3 py-1.5 text-sm">
              <Icon className="h-3.5 w-3.5 text-primary" /> {label}
            </Badge>
          ))}
        </div>
      </div>
    </main>
  )
}
