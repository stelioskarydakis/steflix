# Frontend Assignment & Code Review

# Setup instructions

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Tests: `npm run test` (watch) or `npm run test:run`.

No env vars needed—the app uses mock data and localStorage.

---

# Architectural decisions

- **Routes** — Two groups: `(root)` for the main app (home, movies, player, my-list) with shared layout (navbar, footer), and `(auth)` for login and signup.
- **Navbars** — Login and signup use a different navbar so the auth flow stays simple. On the main app, one navbar switches by auth: logged out → sign-up button, no My list or avatar; logged in → My list and avatar menu.
- **Data** — Pages that need data call API routes (`/api/homepage`, `/api/movies`, etc.) from the client and show skeletons until the response is back.
- **Logic** — Business logic (filtering, auth, content) lives in `lib/` so API routes stay thin and the same logic can be reused.
- **State** — React Context for auth and toasts; everything else comes from the API or localStorage (session, watch history, my list).
- **Components** — Reusable UI in `components/common` and `components/ui`; page-specific pieces in `components/pages` and `components/auth-pages`.

---

# Key decisions

**Next.js (App Router)** — I wanted routing, API routes, and server/client split out of the box so I could focus on the UI. Tradeoff: we follow their conventions; for this scope that was fine. If we needed heavily custom routing or data loading we’d have to work around it.

**Context API** — I use it for auth and toasts instead of Redux or Zustand. The app only needs a bit of global state, a full global store would be unnecessary for this case. Context is built in and enough. Tradeoff: if we added a lot more global state or needed fine-grained updates, we’d get more re-renders and might switch to something like Zustand.

**shadcn** — Buttons, inputs, tooltips, popovers, progress, dialogs, toasts. I wanted solid, accessible primitives without building a design system; the components live in the repo so I can tweak them. No real tradeoff for this project—it gave me what I needed without a heavy design system or maintaining everything from scratch.

**Video.js + ImageKit** — Video.js handles HLS and adaptive bitrate; I put the sample clips on ImageKit so they’re real streams from a CDN. Tradeoff: Video.js adds to the bundle and ImageKit is an external service (cost, vendor); for my demo it was the right call.

**Embla** — Carousels on the home page. Small and controllable (arrows, drag), no heavy UI lib—just the behaviour, styling is ours. Tradeoff: we had to style and wire everything myself.

**react-hook-form** — Login and signup. Validation and form state in one place, fewer re-renders, easy to plug into auth. Tradeoff: you follow their API (register, errors, handleSubmit) so the form model is theirs—if we needed a different pattern we'd have to work around it. For login and signup it was a good fit.

**No database** — I didn't want to use a DB for this project, so everything that would normally live in a backend is in localStorage. Keeps the app self-contained and runnable without a server. Tradeoff: data is client-only and goes away if you clear site data or switch device.

- **steflix_session** — Current logged-in user and token. Read on load to restore the session; written on login/signup and cleared on logout.
- **steflix_users** — All registered users (id, name, email, password). Signup adds a new entry here; login checks against it. A demo user is seeded on first load.
- **steflix_my_list** — Saved movies per user: `userId → list of movie IDs`. Add/remove from list updates this.
- **steflix_watch_history** — Watch progress per user: `userId → { movieId: percent }`. The player updates progress as you watch; "Continue watching" reads from here.

So auth, my list, and continue are all client-side only. Clear site data or switch browser and it's gone.

**Player (auth only)** — Only authenticated users can reach the full player and watch the movie. Logged-out users can open the trailer/preview view but the actual player is hidden.

---

# Assumptions made

- No database — Auth and session are in `localStorage`; everything is scoped to a single browser/tab.
- Movie data is mocked; search and filters run in memory.
- Watch progress and "my list" are in `localStorage` only and are lost if the user clears site data or switches device.
- Modals (filters, preview, etc.) are full overlay, so the rest of the page isn't interactive while they're open.
- The trailer/preview view is open to everyone; the full player is hidden and only authenticated users can reach it and watch.

---

# ContentBrowser.tsx — Code Review Original File

```tsx
const fetchContent = async (
  page: number,
  signal: AbortSignal,
): Promise<ApiResponse> => {
  const response = await fetch(`/api/content?page=${page}`, { signal });
  if (!response.ok) throw new Error("Network response was not ok");
  return response.json();
};

const ContentBrowser: React.FC = () => {
  const [trendingContent, setTrendingContent] = useState<ContentItem[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<ContentItem | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    fetchContent(page, controller.signal)
      .then((data) => {
        setTrendingContent(data.categories.trending);
        setError(null);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError("Failed to load content");
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [page]);

  const handleItemClick = useCallback((item: ContentItem) => {
    setSelectedItem(item);
  }, []); // <-- examine this carefully

  return (
    <div role="main">
      {loading && <div aria-live="polite">Loading content...</div>}
      {error && (
        <div role="alert" style={{ color: "red" }}>
          {error}
        </div>
      )}
      <section aria-labelledby="trending-heading">
        <h2 id="trending-heading">Trending Now</h2>
        <div
          className="content-grid"
          style={{ display: "flex", overflowX: "scroll", gap: "16px" }}
        >
          {trendingContent.map((item) => (
            <div key={item.id} onClick={() => handleItemClick(item)}>
              <img src={item.thumbnail} alt={item.title} />
              <h3>{item.title}</h3>
            </div>
          ))}
        </div>
      </section>
      {selectedItem && (
        <div role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <h2 id="modal-title">{selectedItem.title}</h2>
          <button onClick={() => setSelectedItem(null)}>Close</button>
        </div>
      )}
    </div>
  );
};
```

---

# Code Review

## 1 — Clickable cards are not accessible

**What breaks and under what conditions**

Movie cards are clickable but implemented as `div` elements.  
Keyboard users cannot focus them and screen readers do not treat them as interactive controls.

**Before**

```tsx
<div key={item.id} onClick={() => handleItemClick(item)}>
  <img src={item.thumbnail} alt={item.title} />
  <h3>{item.title}</h3>
</div>
```

**After**

```tsx
<button
  key={item.id}
  type="button"
  onClick={() => handleItemClick(item)}
  className="content-card"
>
  <img src={item.thumbnail} alt={item.title || "Untitled"} />
  <h3>{item.title || "Untitled"}</h3>
</button>
```

**Why this matters in a production streaming platform**

Using proper interactive elements ensures accessibility compliance and predictable focus behavior.

---

## 2 — API response shape is assumed

**What breaks and under what conditions**

The code assumes `data.categories.trending` always exists and is an array.  
If the API response changes or returns partial data, `trendingContent.map()` will throw an error.

**Before**

```tsx
.then((data) => {
  setTrendingContent(data.categories.trending);
})
```

**After**

```tsx
.then((data) => {
  const trending = Array.isArray(data.categories?.trending)
    ? data.categories.trending
    : [];

  setTrendingContent(trending);
})
```

**Why this matters in a production streaming platform**

APIs may return incomplete data, so handling it safely prevents the UI from breaking.

---

## 3 — Empty state is missing

**What breaks and under what conditions**

If the API returns an empty list, the UI renders nothing.  
Users may assume the interface is broken instead of understanding that no content is available.

**Before**

```tsx
{trendingContent.map((item) => (
  ...
))}
```

**After**

```tsx
{
  trendingContent.length === 0 ? (
    <p>No trending content available.</p>
  ) : (
    trendingContent.map((item) => (
      <button key={item.id} onClick={() => handleItemClick(item)}>
        <img src={item.thumbnail} alt={item.title} />
        <h3>{item.title}</h3>
      </button>
    ))
  );
}
```

**Why this matters in a production streaming platform**

Clear empty states prevent confusion and improve the UX.

---

## 4 — Pagination state exists but cannot be changed

**What breaks and under what conditions**

The component keeps track of the `page` state and fetches content based on it, but there is no UI allowing the user to change pages.

**Before**

```tsx
const [page, setPage] = useState(1);
```

(no UI control)

**After**

```tsx
<nav aria-label="Trending pagination">
  <button
    type="button"
    onClick={() => setPage((p) => Math.max(1, p - 1))}
    disabled={page === 1}
  >
    Previous
  </button>

  <span>Page {page}</span>

  <button type="button" onClick={() => setPage((p) => p + 1)}>
    Next
  </button>
</nav>
```

**Why this matters in a production streaming platform**

Pagination or infinite scrolling is necessary to allow users to explore beyond the first page of results.

---

## 5 — Modal accessibility is incomplete

**What breaks and under what conditions**

The dialog opens but lacks keyboard interaction support.  
Users cannot close it with the Escape key and focus management is not handled.

**Before**

```tsx
{selectedItem && (
  <div role="dialog" aria-modal="true">
```

**After**

```tsx
useEffect(() => {
  if (!selectedItem) return;

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") setSelectedItem(null);
  };

  document.addEventListener("keydown", onKeyDown);
  return () => document.removeEventListener("keydown", onKeyDown);
}, [selectedItem]);
```

**Why this matters in a production streaming platform**

Content detail dialogs are a common interaction pattern.  
Proper keyboard support ensures accessibility compliance and consistent navigation.

---

# Additional Improvements

These are smaller improvements that would improve maintainability and UX.

### Avoid inline styles

```tsx
style={{ display: "flex", overflowX: "scroll", gap: "16px" }}
```

Moving layout styles to CSS or styled components improves maintainability.

---

### Use skeleton loading instead of text

Instead of:

```
Loading content...
```

Skeleton placeholders maintain layout stability and improve perceived performance.

---

### Extract the API call

Moving `fetchContent` to a dedicated API module (e.g. `api/content.ts`) would improve reusability and make the logic easier to test.

---

### I Assume that it is a full overlay modal

If the modal is not a full overlay and the user can change page while it’s open, set `selectedItem` to `null` when `page` changes so the modal closes and the list stays in sync.
