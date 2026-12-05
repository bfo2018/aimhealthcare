import { SceneArt, STORY_VIEWBOX } from "@/components/story/scenes";
import { getStoryScenes } from "@/lib/service-stories";
import type { ServiceId } from "@/lib/data";
import { cn } from "@/lib/utils";

/**
 * Static "final frame" of a service's story, rendered on the server with no
 * client JavaScript. Used as the first frame of <ServiceStory> (so nothing
 * shifts when the animation loads) and on the home page service cards.
 *
 * Picks the last scene of the first step, so it shows a finished moment
 * rather than an empty stage. Colours come from the `data-accent` ancestor.
 */
export function StoryPoster({
  serviceId,
  className,
}: {
  serviceId: ServiceId;
  className?: string;
}) {
  const scenes = getStoryScenes(serviceId);
  const firstStep = scenes[0].step;
  const scene = [...scenes].reverse().find((item) => item.step === firstStep) ?? scenes[0];
  return (
    <div data-story aria-hidden="true" className={cn("size-full", className)}>
      <svg
        viewBox={STORY_VIEWBOX}
        focusable="false"
        className="block size-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <SceneArt scene={scene} />
      </svg>
    </div>
  );
}
