import { Button } from "@/components/ui/button";
import { CircleFadingArrowUpIcon } from "lucide-react";

export default function Page() {
  return (
    <div className="grid  grid-cols-5 gap-2">
      <Button>Default</Button>
      <Button variant="destructive" >Destructive</Button>
      <Button variant="ghost">ghost</Button>
      <Button variant="link">link</Button>
      <Button variant="outline">outline</Button>
      <Button variant="secondary" >secondary</Button>
      <Button disabled>Default</Button>
      <Button onClick={() => alert("Button clicked!")}>Click  Me</Button>
      <Button variant="success">success</Button>
      <Button capitalize={false}>capitalize FALSE</Button>
      <Button size="sm" variant="outline">Small</Button>
      <Button variant="outline" size="icon" aria-label="Submit">
        <CircleFadingArrowUpIcon />
    </Button>
    </div>
  )
}