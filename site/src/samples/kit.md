This page shows every building block a lesson can use, written in plain Markdown. Each block also renders on GitHub. It is a style sample, not a lesson. Open any lesson in the tree on the left to see real text in this layout.

## Text and new terms

Body text sits in one column of about 70 characters, which is the width the eye reads most easily. A word in bold at first use, such as **semi-implicit Euler**, is shown in its own colour. That makes it a definition marker: the reader can scan back for it later.

Inline code such as `integrate(body, dt)` is for names that exist in the code.

## Formulas

Inline maths sits in the sentence: velocity changes by $g\,\Delta t$ each step. A displayed formula gets its own line:

$$
v_{n+1} = v_n + g\,\Delta t, \qquad x_{n+1} = x_n + v_{n+1}\,\Delta t
$$

## Code

```ts
// Exercise code is always a short snippet with the change in context.
velocity.y += gravity * dt;   // first: update the speed
position.y += velocity.y * dt; // then: move with the new speed
```

## Callouts

Four kinds, written as GitHub alerts. Use them sparingly: one or two per lesson.

> [!IMPORTANT]
> Key idea. The one sentence a reader should remember from this section.

> [!NOTE]
> Side note. Useful, but the main path makes sense without it.

> [!WARNING]
> Gotcha. A mistake people actually make, and what it looks like on screen.

> [!TIP]
> Try it. Something to poke at on this page: drag a vector, change a number, press Run.

<details>
<summary>Why it works (the maths)</summary>

A deeper dive is a plain `<details>` block. It stays closed, so the main path is short, and readers who want the derivation open it.

</details>

## Live visuals

Visuals are the part that sets this course apart: they run here, on the page. The same comment used in lessons drops one in.

<!-- visual: v0-dot -->

## Tables

| Kind | Use it for | Markdown |
|---|---|---|
| Key idea | The sentence to remember | `> [!IMPORTANT]` |
| Side note | Optional context | `> [!NOTE]` |
| Gotcha | A common mistake | `> [!WARNING]` |
| Try it | Something to do on the page | `> [!TIP]` |
| Deeper dive | Derivations, history | `<details>` |
