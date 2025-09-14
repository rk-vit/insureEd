export function TypingIndicator() {
  return (
    <div className="flex gap-3 justify-start">
      <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center">
        <div className="text-primary-foreground text-xs font-bold">AI</div>
      </div>
      <div className="bg-card p-3 rounded-lg border">
        <div className="flex gap-1">
          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
          <div
            className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
            style={{ animationDelay: "150ms" }}
          />
          <div
            className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
            style={{ animationDelay: "300ms" }}
          />
        </div>
      </div>
    </div>
  )
}
