# Explanation style: what we learn from LearnOpenGL and Vulkan Tutorial

A reference for writing and proofreading lessons. We aim for the same clarity, not the same words.
Both sites were read on 2026-12-01: learnopengl.com (Hello Triangle, Transformations, Coordinate Systems, Basic Lighting) and vulkan-tutorial.com (Introduction, Overview, Validation layers, Graphics pipeline basics, Vertex input description, Descriptor set layout). Quotes are kept to a few words.

## Why they are easy to follow

| # | What they do | Why it works |
|---|---|---|
| 1 | **Start from where you are, then name what is missing.** "So far it's static. What if it moved?" | The new idea answers a question you already have. Nothing arrives unmotivated. |
| 2 | **Show the pain first.** The clumsy version (repeated setup, duplicated vertices, a see-through cube), then the tool that fixes it. | You feel the problem before you see the fix, so you remember the fix. |
| 3 | **Big picture, then the parts.** A map (pipeline diagram, "the global picture", Vulkan's 8-step overview), then one section per part. | You always know where the current piece fits. Vulkan tells you outright to come back to the map when lost. |
| 4 | **Show the destination.** A picture of the end result before the steps. | You know what "done" looks like. |
| 5 | **One new idea per section.** Short sections titled by concept, paragraphs of 2 to 5 sentences. | The reader never has to hold two new things at once. |
| 6 | **Define at first use.** The term is marked, defined in one sentence, then used in a concrete example. Abbreviation given once, synonyms in brackets. | No undefined jargon. The marked term is easy to find again. |
| 7 | **Intuition, then formula, then numbers.** Words, then the formula, then a worked example with real numbers, then why it matters later. | The formula confirms an idea you already have instead of introducing it. |
| 8 | **Analogies from everyday life**, and "X is to Y as A is to B" links to things already built. | New ideas hook onto old ones. |
| 9 | **Small steps, each checked.** Code in snippets of 1 to 10 lines, each followed by what every part does. A screenshot or "run it now" checkpoint after each milestone. | Errors are caught one step after they are made, not ten. |
| 10 | **Why before how.** Almost every step carries its reason, and alternatives are named with when to use them. | You can make the next decision yourself. |
| 11 | **Honest about difficulty.** "This is hard", "come back to it later", "congratulations, that was the worst part". | The reader blames the topic, not themselves, and keeps going. |
| 12 | **Open deferrals.** "We'll get to that later" instead of a half explanation. Scope limits stated once. | A gap is clearly marked as on purpose, so it does not feel like a hole. |
| 13 | **Side material kept off the main path.** LearnOpenGL's coloured boxes: green for notes, red for warnings, a collapsed box for deep dives. | The main path stays short. Curious readers still get the detail. |
| 14 | **Voice: "we" for doing, "you" for your screen and your mistakes, "I" for opinions.** | It feels like building together, and opinions are clearly marked as opinions. |
| 15 | **A clean ending.** Where we are, what is next, full code linked, a few exercises (one is "explain why"). | Every chapter closes the loop and opens the next. |

## What they get wrong (avoid)

| Weakness | Our rule |
|---|---|
| Very long pages (Transformations is a full linear algebra primer) | One topic per lesson. If it needs an "On this page" list longer than 7 items, split it. |
| Loose definitions ("a scalar is a single digit") | Every definition must be correct as stated. Simplify, never falsify. |
| Too many "later" promises | At most two deferrals per lesson, each with a link once the target exists. |
| No checks until the end | A "Try it" or a question inside the lesson, not only at the end. |
| Vulkan: no visual split between main path and asides | Use our callouts (below). |
| Screenshots of results | Our advantage: the result runs on the page. A live visual beats a screenshot. |
| Typos left in | Proofread. |

## Where we go further: it runs on the page

Both sites ask you to build, run elsewhere, and compare to a screenshot. We can close that loop on the page:

- **Destination:** a live visual of the finished behaviour at the top, not a picture.
- **Pain first:** show the broken version running (explicit Euler gaining energy), not a screenshot of it.
- **Checkpoint:** the in-page editor and the Box2D outline (blue = differs, green = matches) replace "compare your screen with this picture".
- **Try it:** every visual gets one thing to change and one thing to notice.

## Our toolkit (see `/try/layout/` on the site)

| Block | Markdown | Use for | Limit |
|---|---|---|---|
| New term | `**term**` at first use | The definition, in the same sentence | Once per term |
| Key idea | `> [!IMPORTANT]` | The one sentence to remember | One per section at most |
| Side note | `> [!NOTE]` | Optional context | Sparingly |
| Gotcha | `> [!WARNING]` | A real, common mistake and what it looks like | Sparingly |
| Try it | `> [!TIP]` | Something to do on this page | One per visual |
| Deeper dive | `<details><summary>…</summary>…</details>` | Derivations, history, alternatives | As needed |
| Formula | `$…$`, `$$…$$` | After the idea in words, followed by numbers | |
| Visual | `<!-- visual: id -->` | The destination, the pain, the check | |

## Proofreading checklist

Use this when Gio asks for a review of a lesson. Report findings as a short table: line, issue, suggestion.

**Opening**
- [ ] Opens from what the reader already knows (or a recap in one line).
- [ ] States the problem or limitation before the new idea.
- [ ] Shows the destination (a visual or one sentence on what we will have built).

**Order**
- [ ] Big picture before the parts.
- [ ] One new idea per section; section titles name the concept.
- [ ] The clumsy or broken version comes before the fix, where there is one.

**Words**
- [ ] Every new term is bold at first use and defined in the same or next sentence.
- [ ] No term is used before it is defined.
- [ ] Paragraphs of 2 to 5 sentences. Sentences mostly under 25 words.
- [ ] Analogies from everyday life, with where they break down if it matters.
- [ ] Voice: "we" for doing, "you" for the reader's screen, "I" only for opinions.
- [ ] Passes the grandma test (D-037): could a curious non-programmer follow the main path?

**Maths**
- [ ] Words, then formula, then a worked example with real numbers.
- [ ] Every number carries its derivation (AGENTS.md rule 7).
- [ ] Each symbol is named the first time it appears.

**Code**
- [ ] Snippets of 10 lines or fewer, each with a sentence before (what) and after (why).
- [ ] Says where the code goes (file and function).
- [ ] No solution code (AGENTS.md rule 4).

**Checks and asides**
- [ ] At least one "Try it" or checkpoint inside the lesson.
- [ ] Side material is in a callout or a deeper dive, not in the main path.
- [ ] Difficulty is named honestly where it is real.
- [ ] Two "later" deferrals at most.

**Ending**
- [ ] One or two sentences: where we are, what comes next.
- [ ] Exercises (if any) include one "explain why".
- [ ] Every fact is correct as stated; simplifications are flagged as such.
