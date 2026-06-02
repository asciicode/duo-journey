import { ExternalLink, Youtube } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const videos = [
  {
    id: 1,
    title: "Getting Started with GitHub Copilot",
    description: "Our first look at AI-powered coding with GitHub Copilot.",
    date: "Coming soon",
    url: "#",
    tags: ["Copilot", "Coding"],
  },
  {
    id: 2,
    title: "ChatGPT vs Claude — Which is Better?",
    description: "We compare the two most popular AI assistants side by side.",
    date: "Coming soon",
    url: "#",
    tags: ["ChatGPT", "Claude", "Comparison"],
  },
  {
    id: 3,
    title: "AI for Everyday Life",
    description: "Practical ways we use AI daily — from meal planning to emails.",
    date: "Coming soon",
    url: "#",
    tags: ["Productivity", "Lifestyle"],
  },
  {
    id: 4,
    title: "Building a React App with AI Assistance",
    description: "Live coding session: building a full app using AI pair programming.",
    date: "Coming soon",
    url: "#",
    tags: ["React", "Coding", "Live"],
  },
  {
    id: 5,
    title: "Prompt Engineering 101",
    description: "Tips and tricks for writing better prompts to get amazing results.",
    date: "Coming soon",
    url: "#",
    tags: ["Prompts", "Tips"],
  },
]

export function Videos() {
  return (
    <main className="container mx-auto max-w-4xl space-y-8 px-4 py-12">
      <div className="space-y-2 text-center">
        <div className="flex justify-center">
          <Badge variant="secondary">
            <Youtube className="mr-1 h-3 w-3 text-red-500" /> YouTube
          </Badge>
        </div>
        <h1 className="text-3xl font-bold">Our Videos</h1>
        <p className="text-muted-foreground">
          Watch Allen & Cecille explore the world of AI — experiments, tutorials, and honest takes.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="p-4 text-left font-medium text-muted-foreground">#</th>
              <th className="p-4 text-left font-medium text-muted-foreground">Title</th>
              <th className="hidden p-4 text-left font-medium text-muted-foreground md:table-cell">Description</th>
              <th className="hidden p-4 text-left font-medium text-muted-foreground sm:table-cell">Tags</th>
              <th className="p-4 text-left font-medium text-muted-foreground">Date</th>
              <th className="p-4 text-right font-medium text-muted-foreground">Watch</th>
            </tr>
          </thead>
          <tbody>
            {videos.map((video, idx) => (
              <tr key={video.id} className="border-b transition-colors last:border-0 hover:bg-muted/30">
                <td className="p-4 text-muted-foreground">{idx + 1}</td>
                <td className="p-4 font-medium">{video.title}</td>
                <td className="hidden max-w-xs p-4 text-muted-foreground md:table-cell">{video.description}</td>
                <td className="hidden p-4 sm:table-cell">
                  <div className="flex flex-wrap gap-1">
                    {video.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </td>
                <td className="whitespace-nowrap p-4 text-muted-foreground">{video.date}</td>
                <td className="p-4 text-right">
                  {video.url === "#" ? (
                    <span className="text-xs italic text-muted-foreground">Soon</span>
                  ) : (
                    <Button size="sm" variant="outline" asChild>
                      <a href={video.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-center text-xs text-muted-foreground">
        Videos are being uploaded soon — subscribe to stay updated! 🎬
      </p>
    </main>
  )
}
