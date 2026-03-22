# Workspace Page Wire Spec

## Role
- This page is the canonical single-property decision surface.
- It combines property identity, summary judgment, risks, next actions, report detail, and property-bound chat.
- It should feel like a buyer decision desk, not a portal listing and not a PDF viewer.

## Priority Order
1. property identity rail
2. summary decision hero
3. highlights vs concerns
4. what you need to do to proceed
5. report / evidence blocks
6. property chat

## Desktop Layout
- `AppNavigator`
- utility row
  - back to dashboard
  - open general chat
- hero shell
  - left: square overview image
  - right: identity rail + summary decision + one next move + action row
- content shell
  - main column
    - highlights vs concerns
    - what you need to do to proceed
    - report summary / evidence
  - side column
    - property-bound chat

## Mobile Layout
- utility row stacks
- square overview image stays first
- identity rail sits directly under image
- summary decision hero follows immediately
- action row wraps but keeps one primary CTA first
- highlights vs concerns becomes single-column stack
- proceed section stays above report details
- chat moves below main content

## Component Tree
- `WorkspaceShell`
- `WorkspaceUtilityRow`
- `WorkspaceHero`
- `PropertyIdentityRail`
- `SummaryDecisionCard`
- `HeroActionRow`
- `HighlightsConcernsGrid`
- `ProceedChecklist`
- `ReportEvidenceStack`
- `PropertyChatPanel`

## Property Identity Rail
- Type: compact metadata rail
- Contents:
  - address
  - suburb
  - price guide
  - property type
  - bedrooms
  - report version
  - updated time
- Rules:
  - compact and horizontal on desktop
  - wraps naturally on mobile
  - never becomes a large listing card

## Summary Decision Hero
- Type: dominant decision card
- Contents:
  - label: `Summary decision`
  - verdict chip
  - one-line summary decision
  - `Why this is promising`
  - `Biggest risk`
  - `Next move`
- Rules:
  - this is the first thing the user should understand
  - score is supporting only
  - risk must be visible in first screen, not buried

## Hero Action Row
- Type: primary + secondary action cluster
- Contents:
  - primary CTA: proceed action
  - secondary: `Save to watch`
  - secondary: `Jump to chat`
- Rules:
  - proceed CTA is visually dominant
  - save and chat are visible but subordinate
  - do not give all three equal weight

## Highlights vs Concerns
- Type: two-column comparison block on desktop
- Left:
  - 2-3 strongest reasons to keep this property in play
- Right:
  - 2-3 strongest concerns / risks / unknowns
- Rules:
  - this is a fast judgment layer
  - keep entries short and scannable
  - do not replace the fuller proceed / risk section below

## What You Need To Do To Proceed
- Type: checklist / action module
- Contents:
  - heading
  - 3-4 concrete next checks
  - optional status cue for how ready the property is
- Rules:
  - should answer: "what do I need to do before I can keep going?"
  - action phrasing should be direct and specific

## Report / Evidence Stack
- Type: modular structured cards
- Contents:
  - report summary
  - risk posture / evidence posture
  - optional extracted snippets later
- Rules:
  - feels like a structured readout
  - supports the decision, does not outrank it

## Property Chat Panel
- Type: contextual support panel
- Contents:
  - property label
  - suggested prompts
  - message list
  - composer
- Rules:
  - property-bound, not general chat
  - should feel secondary to the decision hero
  - on mobile it moves below the main report flow

## One-Line Principle
- The workspace should answer:
  - what is this property
  - what do we think
  - why
  - what is the biggest risk
  - what must happen next
