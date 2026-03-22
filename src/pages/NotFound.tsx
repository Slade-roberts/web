import { Link } from "react-router-dom"

export default function NotFound() {
  return (
    <div className="container flex flex-col items-center justify-center py-24">
      <h1 className="text-6xl font-bold">404</h1>
      <p className="mt-4 text-xl text-muted-foreground">Page not found</p>
      <Link to="/" className="mt-8 text-primary hover:underline">
        Go back home
      </Link>
    </div>
  )
}
