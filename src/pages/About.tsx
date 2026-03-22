import { FadeIn } from "@/components/FadeIn"

export default function About() {
  return (
    <div className="container py-12">
      <FadeIn>
        <h1 className="text-4xl font-bold">About</h1>
        <p className="mt-4 text-muted-foreground">Learn more about me and my background.</p>
      </FadeIn>
    </div>
  )
}
