import { Clip } from "@/types/clip";
import Feed from "./feed";

export default async function App() {
  const data: { clips: Clip[] } = await fetch(`http://localhost:3001/feed`).then((r) => r.json());
  console.log(data);

  return (
    <main className="w-full h-full flex flex-row justify-center items-center gap-10 p-2">
      <Feed
        clips={data.clips}
      />
    </main>
  )
}