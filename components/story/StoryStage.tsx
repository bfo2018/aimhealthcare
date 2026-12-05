"use client";

import { useEffect, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SceneArt, STORY_VIEWBOX } from "@/components/story/scenes";
import { getStoryScenes } from "@/lib/service-stories";
import type { ServiceId } from "@/lib/data";

/**
 * The animated part of a story: draws the active scene and crossfades /
 * slides between scenes with a slight camera drift. Loaded with next/dynamic
 * (ssr: false) from <ServiceStory>, so none of this is in the first bundle.
 *
 * Decorative: the whole stage is aria-hidden; the steps next to it carry the
 * real text. Only transform and opacity animate.
 */
export default function StoryStage({
  serviceId,
  index,
  animate,
  reduced,
  onReady,
}: {
  serviceId: ServiceId;
  /** Index of the active scene. */
  index: number;
  /** Motion on (false = frozen final frame). */
  animate: boolean;
  /** Prefers reduced motion: swap scenes instantly, no slide. */
  reduced: boolean;
  onReady: () => void;
}) {
  const scenes = getStoryScenes(serviceId);
  const scene = scenes[Math.min(index, scenes.length - 1)];

  useEffect(() => {
    onReady();
  }, [onReady]);

  return (
    <div
      data-story
      data-story-live={animate ? "" : undefined}
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden"
    >
      <AnimatePresence initial>
        <motion.div
          key={scene.id}
          className="absolute inset-0"
          initial={{ opacity: 0, x: reduced ? 0 : 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: reduced ? 0 : -20 }}
          transition={{
            duration: reduced ? 0 : 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div
            className="st-camera size-full"
            style={{ "--scene-ms": `${scene.durationMs}ms` } as CSSProperties}
          >
            <svg
              viewBox={STORY_VIEWBOX}
              focusable="false"
              className="block size-full"
              preserveAspectRatio="xMidYMid meet"
            >
              <SceneArt scene={scene} />
            </svg>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
