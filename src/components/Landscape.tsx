import { Art } from "./Art";
import {
  Cloud,
  TreePine,
  TreeDeciduous,
  Star,
  Castle,
  LampCeiling,
  Bird,
} from "lucide-react";
const scenery: Record<string, React.ReactNode> = {
  garden: (
    <>
      <div className="arc" />
      <span>
        <Art id="kupu-kupu" />
      </span>
      <span>
        <Art id="kuning" />
      </span>
    </>
  ),
  forest: (
    <>
      <TreePine fill="#40996b" color="#286648" />
      <TreeDeciduous fill="#84d673" color="#388057" />
      <Bird fill="#ffc552" color="#995644" />
    </>
  ),
  moon: (
    <>
      <LampCeiling fill="#fff075" color="#ec9844" />
      <Castle fill="#cba1ff" color="#8154bb" />
      <Star fill="gold" color="#ffaf44" />
    </>
  ),
  sky: (
    <>
      <b>A</b>
      <b>3</b>
      <Bird color="#765dc4" fill="#b7a4ff" />
    </>
  ),
  castle: (
    <>
      <span>
        <Art id="bunga" />
      </span>
      <span>
        <Art id="kupu-kupu" />
      </span>
    </>
  ),
};
export function Landscape({
  world,
}: {
  world: { id: string; sky: string; icon: string };
}) {
  return (
    <div
      className={"land " + world.id}
      style={{ background: "linear-gradient(" + world.sky + ",white)" }}
    >
      <Cloud color="white" fill="white" className="drift" />
      {scenery[world.id]}
      <div className="scene">
        <Art id={world.icon} />
      </div>
    </div>
  );
}
