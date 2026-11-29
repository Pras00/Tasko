"use client"

import * as React from "react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { LandingNav } from "./landing-nav"
import { HeroSection } from "./act-hero/hero-section"
import { BoardSection } from "./act-board/board-section"
import { TeamsSection } from "./act-teams/teams-section"
import { DeadlinesSection } from "./act-deadlines/deadlines-section"
import { CloseSection } from "./act-close/close-section"
import { ReducedMotionStory } from "./reduced-motion-story"

export function LandingExperience() {
  const reducedMotion = useReducedMotion()

  return (
    <div className="landing-world relative min-h-screen w-full">
      <LandingNav />
      {reducedMotion ? (
        <ReducedMotionStory />
      ) : (
        <main>
          <HeroSection />
          <BoardSection />
          <TeamsSection />
          <DeadlinesSection />
          <CloseSection />
        </main>
      )}
    </div>
  )
}
