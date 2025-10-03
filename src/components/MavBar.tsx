import { Badge } from "./ui/badge";

export function NavBar() {
  return (
    <div className="flex gap-4 items-center">
      <h1 className="text-4xl font-medium">KeyForge</h1>
      <Badge
        variant="secondary"
        className="w-12 rounded-2xl border border-white"
      >
        <span className="text-lg">v1</span>
      </Badge>
    </div>
  );
}
