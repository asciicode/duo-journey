import { Bot, Heart, Sparkles, Youtube } from "lucide-react"
import { Link } from "react-router-dom"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export function Home() {
  return (
    <main className="flex min-h-[calc(100vh-3.5rem)] flex-col items-center justify-center px-4 text-center">
      <div className="max-w-2xl space-y-6">
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute -inset-1 animate-pulse rounded-full bg-gradient-to-r from-primary/60 to-purple-400/60 opacity-75 blur-lg" />
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-primary/20 bg-primary/10">
              <Bot className="h-10 w-10 text-primary" />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-center">
            <Badge variant="secondary" className="text-xs">
              <Sparkles className="mr-1 h-3 w-3" /> Exploring AI Together
            </Badge>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Allen <span className="text-2xl text-muted-foreground">×</span> Cecille
          </h1>
          <p className="text-xl text-muted-foreground">Our AI Journey</p>
        </div>

        <p className="leading-relaxed text-muted-foreground">
          Two curious minds navigating the exciting world of artificial intelligence — sharing discoveries,
          experiments, and real-world experiences along the way.
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Button asChild>
            <Link to="/about">
              <Heart className="h-4 w-4" /> About Us
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/videos">
              <Youtube className="h-4 w-4" /> Watch Our Videos
            </Link>
          </Button>
        </div>
      </div>
    </main>
  )
}
