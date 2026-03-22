import { FadeIn } from "@/components/FadeIn"

export default function Index() {
  return (
    <div className="container py-12">
      <FadeIn>
        <h1 className="text-4xl font-bold">Welcome</h1>
        <p className="mt-4 text-muted-foreground">Welcome to my portfolio website.</p>
      </FadeIn>
    </div>
  )
}
