# App shell

Category: Navigation. The frame around a web app: a sidebar for navigation next to a main area where the content lives. On phones the sidebar turns into a bottom tab bar or a drawer. The same frame also holds settings screens. Also called: app-shell, sidebar, side-nav, sidenav, nav-item, sidebar-item, nav-list.

**Classes**
- `.ayy-app-shell` — Root. A viewport-high (100dvh) grid: sidebar column (15rem) and a main column. Neither column grows the page; each scrolls on its own. Sets position: relative (the drawer and its scrim are placed inside it). To embed the shell in a box with a fixed height, set block-size: 100% on it. Below 48rem its phone layout follows its children: a .ayy-bottom-nav child shows as the tab bar and the sidebar hides; a __bar makes the sidebar a drawer; with neither, the sidebar becomes a sideways row.
- `.ayy-app-shell__sidebar` — The <aside>: surface background, hairline on its inline-end edge, brand at the top, nav below, footer pinned to the bottom. Scrolls vertically when its content is taller than the viewport. On phones it's hidden (bottom-nav layout) or a drawer, and keeps its full tree either way.
- `.ayy-app-shell__brand` — The logo link at the top of the sidebar: a mark (a direct-child svg, img or avatar) with the product name beside it, or with a __logotype. The mark takes the icon box of the size step (an img, an app's own icon, is 28px around the same centre), so its centre is on the same axis as the link icons, expanded and in the rail. A brand with no mark shows nothing in the rail.
- `.ayy-app-shell__logotype` — Modifier for a wide wordmark inside the __brand (an img, svg or text span) that only shows while the sidebar is open: in the rail it fades out and the mark stays. Without it an img or svg in the brand is taken for the mark.
- `.ayy-app-shell__nav` — <nav> holding the links, stacked vertically (side by side in the phone row). Links with icons may sit above the groups, as the top-level destinations; the first group keeps its distance from them.
- `.ayy-app-shell__link` — Destination link. aria-current="page" marks the page you're on: it gets a tint and a heavier weight.
- `.ayy-app-shell__glyph` — A non-SVG icon (an emoji or custom mark) inside a __link or __brand: takes the same icon box as an SVG and stays visible in the collapsed rail.
- `.ayy-app-shell__row` — A row with its own menu, on the <li>: the __link keeps the row and a __more button sits at its end. The button is a sibling of the link, never inside it.
- `.ayy-app-shell__row--tree` — Modifier on an <li> for a hierarchical tree row: indents by --ayy-depth (0 = top level) with an optional __twist fold button before the link. In the collapsed rail the indent eases to 0 so every glyph aligns on the icon axis.
- `.ayy-app-shell__twist` — Narrow fold chevron button (or spacer) before the __link inside a __row--tree. Eases to 0 width and hides in the collapsed rail.
- `.ayy-app-shell__more` — Square icon button at the end of a __row that opens the link's menu (⋯). Give it an aria-label naming the row ("Project options"); it shows on hover and focus, always on touch screens, and hides in the rail.
- `.ayy-app-shell__group` — A headed section of the nav: a __group-label (or __group-head) over a __list. Groups after the first keep a hairline divider above them in both expanded and collapsed views; in the rail headings ease away and the divider glides closer.
- `.ayy-app-shell__group-label` — The group's heading: a small muted <p>. Give it an id and point the list's aria-labelledby at it.
- `.ayy-app-shell__group-head` — A group heading row holding a __group-label (or fold button) and an optional trailing action such as a '+' button. Eases away with the label in the collapsed rail.
- `.ayy-app-shell__group--collapsible` — Makes a group optional to collapse: the group is a <details> and its label a <summary class="ayy-app-shell__group-label"> (give it an id; the list's aria-labelledby points at it). A chevron follows the label on hover and focus, and stays while the group is closed (always on touch screens). Add `open` to start open, and open it when it holds the current page. In the rail a closed group's links stay hidden.
- `.ayy-app-shell__link--action` — An action row such as "New": the link's icon sits in a filled circle (a spread shadow, so it stays in the icon column).
- `.ayy-app-shell__list` — The <ul> of a group. Each <li> holds a link, a link followed by a __sublist, or a __collapse.
- `.ayy-app-shell__sublist` — A nested <ul> of child links, indented along a guide line. One level only. Follows a parent link, or sits inside a __collapse. Give it an aria-label when it follows a link.
- `.ayy-app-shell__collapse` — A native <details> for a group of child links that opens and closes. Its <summary class="ayy-app-shell__link"> is the toggle, with a chevron at the inline end; put the links in a __sublist inside it. Add `open` when it holds the current page.
- `.ayy-app-shell__link--sub` — Modifier for a child link inside a __sublist: a smaller control and a lighter weight.
- `.ayy-app-shell__footer` — Pinned to the bottom of the sidebar (the end of the row on phones): settings, account, help link. Keep it short.
- `.ayy-app-shell__main` — The <main> content column. Scrolls on its own and has the page gutter. In a settings dialog it's a <div>: the page behind already has the one <main>.
- `.ayy-app-shell__bar` — Phone top bar, first child of the shell, hidden from 48rem: the brand, then one or two actions (search, account), which sit at the inline end. Add a __toggle to it when the sidebar should open as a drawer. With a bar or a bottom nav the phone sidebar is off-screen; it slides in from the inline-start edge over a scrim while a toggle has aria-expanded="true".
- `.ayy-app-shell--settings` — Settings mode, on the root of a shell inside a <dialog class="ayy-dialog ayy-dialog--full">, which it fills; the dialog's close button is the way out. The sidebar holds an __title and a nav of settings sections (groups of links, one aria-current="page"); the main holds the open section, starting with a Top bar whose title names it and whose back button shows on phones only; the section's content sits in a column of --ayy-size-measure, centred. On wide screens the top is roomy: "Settings" and the section title, both xl, sit on one line with space above them, and the section's Top bar has no divider. No __bar and no bottom nav. (On a page of its own instead of a dialog, start the sidebar with an __back.) Below 48rem: with no section link current the sidebar is the whole screen (a large title and rows with chevrons) and the main is hidden; with one current, the main is the screen and the sidebar is hidden.
- `.ayy-app-shell__back` — Only for a settings shell on a page of its own (in a dialog, the close button is the way out). First in the sidebar: an <a href> back to the page settings were opened from (or a <button>), with a directional arrow icon and "Back to <app name>". In settings mode, Esc follows it.
- `.ayy-app-shell__head` — The sidebar's top row for a collapsible sidebar: the __brand first, then any actions, and the __toggle. The mark shows at rest, expanded or in the rail; the pointer anywhere on the sidebar (or keyboard focus on the toggle) swaps it for the toggle in the same spot, so nothing in the row moves. Where nothing can hover (touch), the expanded sidebar shows both, the toggle at the inline end. A brand with no mark always shows its toggle, at the inline end. Mark and toggle icon sit on the same axis as the link icons. A Tooltip around the toggle takes its place.
- `.ayy-app-shell__title` — A settings sidebar's heading, an <h2> "Settings" that names the dialog (aria-labelledby). Large on the phone's section list.
- `.ayy-app-shell__toggle` — The button that opens the sidebar as a drawer on phones: in the __bar (with ayy-button ayy-button--ghost ayy-button--icon and a menu icon), or as the "More" tab of the bottom nav (<button class="ayy-bottom-nav__link ayy-app-shell__toggle">). Its aria-expanded is the drawer's state. In the sidebar (last in an __head, with a directional sidebar icon) it is a row-sized square that takes the place of the brand's mark while the pointer is on the sidebar, and collapses and expands the sidebar on wide screens, and its aria-expanded is whether the sidebar is open. There it shows a tooltip naming the action (Collapse / Expand) on hover and focus. connectAppShell() / <ayy-app-shell> / React AppShell manage it.
- `.ayy-app-shell--collapsed` — Collapsed sidebar mode on wide screens: the sidebar narrows to an icon rail, animating its width with the main column. Rows stay on one line and in place, so icons keep their spot while labels and group labels fade and clip (wrap a link's label in a <span> to fade it); links without an icon fade out and leave the tab order; sub-lists hide. The toggle's aria-expanded reflects the state.
- `.ayy-app-shell--hover-preview` — With --collapsed: resting the pointer on the rail (after a short pause) or moving keyboard focus into it widens the sidebar to full width over the main area with the overlay shadow, without moving the main content; it closes a moment after the pointer leaves, unless a menu or popover inside it (an account or settings menu) is open: then it stays open until that closes. A mouse click inside doesn't keep it open. Right after the sidebar's toggle collapses it, connectAppShell sets data-ayy-hold on the sidebar so it doesn't reopen under the pointer, until the pointer leaves or focus moves on.
- `.ayy-app-shell--drawer` — Root modifier: below 48rem the sidebar is a drawer even with no __bar and no bottom nav (instead of the sideways row), and the __toggle may sit in the main area, in an app's own top bar. Wide screens are unchanged.
- `.ayy-app-shell__detail` — A third column at the inline end (an <aside>), for what's picked in the main area: a task, a message. Surface background, hairline on its inline-start edge, scrolls on its own, --ayy-detail-w wide (22rem). Show and hide it with the hidden attribute: hidden, the shell is two columns again. Below 48rem it covers the screen, so start it with a Top bar and a back button.
- `.ayy-app-shell__resize` — A drag handle on the sidebar's inline-end edge, a direct child of the shell with role="separator" aria-orientation="vertical" tabindex="0" (added for you). Dragging, the arrow keys (Shift for big steps), Home and End set --ayy-sidebar-w on the shell; a double click resets it. Limits come from aria-valuemin / aria-valuemax in px (default 192 and 384), and the main area always keeps 320px. Hidden below 48rem and while the sidebar is collapsed.
- `.ayy-app-shell__resize--detail` — Modifier: the handle for the detail pane's inline-start edge, setting --ayy-detail-w (limits default 288 and 640). Shown only while the detail pane is.
- `.ayy-app-shell--resizing` — Set by connectAppShell while a handle is being dragged: columns follow the pointer without animating. Don't set it yourself.
- `.ayy-app-shell--md` — Medium size: 32px compact rows with 16px icons, 8px from the row edge to the icon.
- `.ayy-app-shell--sm` — Small size, for long navigation such as a docs tree: sm-height links with no gap between them, regular weight, sm icons and the control radius. Big (lg, no modifier) is the default for apps.
- `.ayy-app-shell--contained` — Contained layout type, on wide screens: a __rail of top-level destinations sits on the surface background, outside the panels, and the sidebar, the main area and the detail pane are full-height rounded panels with an outline beside it. When the rail has a __brand, the sidebar's brand drops its mark, and when it has a __footer, the sidebar's __footer is hidden, so nothing shows twice; the phone drawer keeps both. Use it when the sidebar lists one section of a bigger product. Below 48rem it is the ordinary phone layout, and the rail is hidden.
- `.ayy-app-shell--floating` — Floating layout type, on wide screens: the main area is the shared background, edge to edge, and every other part floats on it with its own outline: the __bar across the top, and the full-height sidebar and detail pane. The main area keeps its content clear of them. The sidebar's __head is hidden, because the bar holds the brand, and the bar's __toggle collapses the sidebar. Use it for canvases and editors. Below 48rem it is the ordinary phone layout.
- `.ayy-app-shell--header` — Header layout type, on wide screens: the __bar runs across the top, with the sidebar and the main area under it. The sidebar's __head is hidden, because the bar holds the brand, and the bar's __toggle collapses the sidebar. Use it when global search or account actions matter on every page. Below 48rem it is the ordinary phone layout.
- `.ayy-app-shell__rail` — The contained layout's thin column of top-level destinations, a <nav> and a direct child of the shell: a __brand with only a mark, __link rows with an icon and an aria-label, each in a Tooltip naming it (aria-current="true" marks the area you're in), and an optional __footer pinned to the bottom. Hidden in the other layout types and below 48rem, so repeat its destinations in a Bottom nav.

**States**
- `default` — A 15rem surface sidebar with a hairline at the inline end, and the main area on the page background; each scrolls on its own. Links are muted pills.
- `hover` (`.ayy-app-shell__link:hover; a row's .ayy-app-shell__more:hover; on a collapsed shell with hover preview, .ayy-app-shell__sidebar:hover expands the sidebar as an overlay`) — Link gets a wash fill and the text colour; a row's More button gets a wash-hover square and shows for the whole row. In hover preview, the sidebar animates to its full width with the overlay shadow over the content.
- `pressed` — doesn't apply: Links have no pressed look.
- `focus` (`links, brand, a row's __more, sidebar and main :focus-visible`) — Links, brand and a row's More button: 2px ring, 2px offset; focusing the More button also reveals it. A focused scroll area (sidebar or main with tabindex="0") gets the ring inset.
- `disabled` — doesn't apply: Sidebar links are never disabled: leave out pages the user can't open.
- `selected` (`.ayy-app-shell__link[aria-current="page"]; in a __rail, aria-current="true" for the area you're in`) — Current page: wash-hover fill, text colour, semibold (not colour alone). A rail link has the wash-hover fill. A closed collapse holding it shows its summary in text colour and semibold. Forced colours: Highlight. In settings mode the current section link is the open section; below 48rem it decides whether the section list or the section fills the screen.
- `error` — doesn't apply: Errors belong in the main content (Alert).
- `loading` — doesn't apply: The frame renders at once; show Skeletons in the main area while a screen loads.
- `open` (`__toggle[aria-expanded="true"] (below 48rem, with a __bar or a Bottom nav); <details open> for a collapse; a row's __more[aria-expanded="true"]`) — Phone: the sidebar slides in from the inline-start edge as a drawer (at most 18rem) over a scrim, with the overlay shadow. A collapse's chevron turns up. A row's More button keeps its wash fill while its menu is open and stays visible.

**Sizes**
- `sm` — Small: links at the sm control height (28px compact), sub-links sm, no gap between rows, regular weight, 16px icons (6px from the row edge), the control radius.
- `md` — Medium: links at the md control height (32px compact), sub-links sm, 16px icons.
- `lg` (default) — Big (default): links at the lg control height (40px compact), sub-links md, --ayy-space-0-5 between rows, medium weight, 20px icons (10px from the row edge), pill radius.
- Density — Big links are at least the lg control height (40px compact, 48 comfortable, 52 touch) with lg control text, Medium ones md (32, 40, 44) with md control text, Small ones sm (28, 32, 40) with sm control text; sub-links one step down. Grows with data-density. Links, sidebar buttons, the logo row and the toggle share one row height, and every icon sits centred in a square that wide at the start of the row, so icons, the brand's mark and the toggle's icon line up in a column, in the full sidebar and in the rail alike. The sub-list's guide line runs down that column too. A row's __more button is the sm control size (28, 32, 40) with a 16px icon, so it fits inside the row at every size.
- Width — Fills the viewport (100dvh) or its box (block-size: 100%). Wide screens: 15rem sidebar or collapsed icon rail. Below 48rem: a top __bar, a Bottom nav and a drawer, or one scrolling row when it holds neither. The layout types change wide screens only: a contained shell adds a rail one row wide plus its padding, and a contained or floating shell keeps a small gutter around its panels.

**Custom element** `<ayy-app-shell>` (@danitesler/ayywi/elements) — A <div class="ayy-app-shell">. Wires the phone drawer when the shell has a __toggle in its __bar or its .ayy-bottom-nav: the toggle opens and closes the sidebar; Esc, the scrim, a link in the drawer or widening past 48rem close it. On wide screens, wires sidebar collapsing and optional hover-preview. On a settings shell, Esc follows the __back. A __row with a __more button is an ordinary button after the link: wire its menu with <ayy-menu>. A sidebar toggle's data-ayy-label-expanded / data-ayy-label-collapsed, also on its .ayy-tooltip__content, keep its label and tooltip text on the action it now performs.
- attribute `size`: lg | md | sm — Big (default), Medium (sets ayy-app-shell--md) or Small (sets ayy-app-shell--sm).
- attribute `layout`: docked | contained | floating | header — how the parts sit on wide screens (sets ayy-app-shell--contained, --floating or --header). Docked is the default.
- attribute `collapsed`: boolean — collapse the sidebar to an icon rail on wide screens (sets ayy-app-shell--collapsed).
- attribute `hover-preview`: On by default: when collapsed, hovering or focusing the sidebar expands it as an overlay preview (sets ayy-app-shell--hover-preview). hover-preview="false" keeps the icon rail until the toggle opens it.
- event `ayy-collapse-change`: { collapsed: boolean } — fired when the sidebar is collapsed or expanded via a toggle button or the collapsed property.
- event `ayy-resize`: { edge: "sidebar" | "detail", width: number | null } — fired when a resize handle's drag or key press ends; width in px, null when reset to the default.

**React** — `import { AppShell, AppShellBack, AppShellTitle, AppShellHead, AppShellBar, AppShellToggle, AppShellSidebar, AppShellBrand, AppShellNav, AppShellLink, AppShellGroup, AppShellItem, AppShellMore, AppShellSublist, AppShellCollapse, AppShellFooter, AppShellMain, AppShellDetail, AppShellResize, AppShellRail } from "@danitesler/ayywi/react";`
- `<AppShell>` renders <div class="ayy-app-shell">; wires the phone drawer when it holds an AppShellToggle (in the AppShellBar) or a BottomNavButton with className="ayy-app-shell__toggle". Props: `size` "sm" | "md" | "lg" — Big (lg, default, for apps), Medium (md) or Small (sm, for long navigation such as a docs tree).; `layout` "docked" | "contained" | "floating" | "header" — how the parts sit on wide screens. Docked (default) has the sidebar on the edge. Contained adds an AppShellRail outside the panels. Floating outlines the AppShellBar and each panel on a shared background. Header runs the AppShellBar across the top. Phones are the same for all four.; `settings` boolean — settings mode (ayy-app-shell--settings), inside <DialogContent size="full">: the sidebar holds AppShellTitle and the sections.; `collapsed` boolean — collapse the sidebar to an icon rail on wide screens (ayy-app-shell--collapsed).; `hoverPreview` boolean, default true — when collapsed, hovering or focusing the sidebar expands it as an overlay preview (ayy-app-shell--hover-preview). false keeps the icon rail until the toggle opens it.; `onCollapseChange` (collapsed: boolean) => void — called when the sidebar is collapsed or expanded via a toggle button.; `drawer` boolean — below 48rem the sidebar is a drawer even without an AppShellBar or a BottomNav; the AppShellToggle may sit in the main area (ayy-app-shell--drawer).; `onResize` (edge: "sidebar" | "detail", width: number | null) => void — a resize ended (drag or key); width in px, null when reset. Save it and start the next session with style={{ "--ayy-sidebar-w": `${width}px` }}.
- `<AppShellBack>` renders <a class="ayy-app-shell__back" href> with a directional arrow and the children in a <span>; a <button type="button"> without href. Props: `href` string — where leaving settings goes. Without it, pass onClick.; `children` "Back to <app name>" (translate it).
- `<AppShellHead>` renders <div class="ayy-app-shell__head">. Props: `children` The AppShellBrand (a mark, then a name or an element with className="ayy-app-shell__logotype"), then an AppShellToggle (the collapse toggle, a sidebar icon).
- `<AppShellTitle>` renders <h2 class="ayy-app-shell__title">. Props: `children` "Settings". Give it an id and point the DialogContent's aria-labelledby at it.
- `<AppShellSidebar>` renders <aside class="ayy-app-shell__sidebar">.
- `<AppShellBrand>` renders <a class="ayy-app-shell__brand">. Props: `children` A mark (an Icon, img, svg or Avatar) and the name in a <span>, or a mark and a className="ayy-app-shell__logotype" element.
- `<AppShellNav>` renders <nav class="ayy-app-shell__nav">. Props: `aria-label` Defaults to "Main" (translate it).
- `<AppShellLink>` renders <a class="ayy-app-shell__link">. Props: `current` boolean — sets aria-current="page".; `sub` boolean — a child link (ayy-app-shell__link--sub).
- `<AppShellGroup>` renders <div class="ayy-app-shell__group"> (a <details> with collapsible) with a label <p> and a <ul>. Props: `label` The heading. Names the list.; `collapsible` boolean — renders a <details> with the label as its <summary> (ayy-app-shell__group--collapsible); a chevron shows on hover.; `defaultOpen` boolean — with collapsible, whether it starts open. Default true.
- `<AppShellItem>` renders <li>.
- `<AppShellMore>` renders <button type="button" class="ayy-app-shell__more">. Props: `aria-label` Required: name the row it belongs to, e.g. "Project options".; `children` The icon (e.g. a MoreHorizontal Icon).; `className` Add ayy-app-shell__row to the AppShellItem around it and the link; wrap the button in a DropdownMenuTrigger asChild to open a menu.
- `<AppShellSublist>` renders <ul class="ayy-app-shell__sublist">. Props: `aria-label` Required. Names the list.
- `<AppShellCollapse>` renders <details class="ayy-app-shell__collapse"> with a link-styled <summary> and a <ul>. Props: `label` The toggle row: an icon and a short label.; `open` Start open. Set it when the group holds the current page.
- `<AppShellDetail>` renders <aside class="ayy-app-shell__detail"> — pass the hidden attribute to hide it; the shell goes back to two columns.
- `<AppShellResize>` renders <div class="ayy-app-shell__resize" role="separator" tabindex="0"> — a direct child of AppShell. Props: `edge` "sidebar" | "detail", default "sidebar" — which edge it drags.; `aria-valuemin / aria-valuemax` Limits in px.; `aria-label` Defaults to "Resize sidebar" / "Resize detail pane" (translate it).
- `<AppShellRail>` renders <nav class="ayy-app-shell__rail"> — a direct child of AppShell, shown with layout="contained". Props: `aria-label` Defaults to "Apps" (translate it).; `children` An AppShellBrand with only a mark, AppShellLinks with an icon and an aria-label, and an optional AppShellFooter.
- `<AppShellFooter>` renders <div class="ayy-app-shell__footer">.
- `<AppShellMain>` renders <main class="ayy-app-shell__main">. Props: `as` "main" | "div" — "div" in a settings dialog, so the page keeps one <main>. Default "main".
- `<AppShellBar>` renders <header class="ayy-app-shell__bar"> — first child; brand, then actions.
- `<AppShellToggle>` renders <button class="ayy-button ayy-button--ghost ayy-button--icon ayy-app-shell__toggle"> with a menu icon; in an AppShellHead it is wrapped in a Tooltip (opening below) that names the collapse action. Props: `aria-label` Defaults to "Menu" in the phone bar, and to the action ("Collapse sidebar" / "Expand sidebar") in an AppShellHead (translate it).; `children` Replaces the default menu icon.; `tooltip` Tooltip text. In an AppShellHead it defaults to the action ("Collapse" / "Expand"); the phone drawer's menu has none. false disables it.; `tooltipSide` "top" | "bottom" | "start" | "end", default "bottom" in an AppShellHead.

**Accessibility**
- The sidebar is an <aside> (a complementary landmark) and the content is a <main>: one <main> per page, and no other element with that landmark.
- Keep one <nav aria-label="Main"> in the sidebar. The bottom nav repeats its top destinations and only one of the two shows at a time, so it can use the same label. Give any other nav (a settings menu) its own label.
- Mark the current page with aria-current="page" in both the sidebar and the bottom nav. The link also gets a tint and a heavier weight, so colour is not the only cue; High Contrast mode fills it with the system highlight.
- Put a .ayy-skip-link before the shell, pointing at an id on <main>, so keyboard users can jump past the sidebar.
- A row's __more is a real button after the link, not inside it (buttons can't nest), and its aria-label names the row ("Project options") so a list of identical "More" buttons isn't ambiguous.
- Group with a heading and a list: the <p> label names the <ul> through aria-labelledby, so a screen reader announces "Workspace, list, 3 items".
- A collapse is a native <details>: Enter and Space toggle it, and the open state is exposed for you. Don't add aria-expanded to the <summary>.
- Mark the current child with aria-current="page" and open its collapse. A closed collapse that holds the current page is drawn bolder, so the location isn't hidden.
- Both columns are scroll containers. If a column can scroll but holds nothing focusable, give it tabindex="0" so keyboard users can scroll it.
- The drawer's toggle is a real <button> with aria-expanded and aria-controls pointing at the sidebar (set for you). Opening moves focus to the first link in the drawer and makes the rest of the shell inert; Esc closes it and returns focus to the toggle.
- Settings mode: name the dialog by the sidebar title (aria-labelledby on the <dialog>), give the sections' nav its own label ("Settings"), mark the open section with aria-current="page", and make the section's Top bar title its <h1> (the sidebar title is an <h2>). Render the main as a <div> so the page keeps one <main>. On phones, opening a section moves focus to the main, and its back button returns it to the section's link.
- A collapsed sidebar with hover preview opens when keyboard focus moves into it (:focus-visible), so every link is reachable and readable from the keyboard; links without an icon are only in the tab order while it's open. Give rail links a title for a tooltip with the pointer.
- The sidebar's collapse toggle says what it does: in React, its aria-label and tooltip change between "Collapse sidebar" and "Expand sidebar" with the state, so the icon is never a guess. It is hidden only from sight until the pointer or keyboard focus reaches it: it stays in the tab order, and focus shows it in place of the mark. In plain markup, write the label and an <ayy-tooltip> for the state shown.
- In a dialog, Esc closes settings and focus returns to what opened them. A settings shell on a page of its own leaves through its __back on Esc, except when focus is in a text field or an open menu, popover or dialog has it.
- A resize handle is a separator you can focus: arrow keys move the edge by 16px (Shift 64), Home and End jump to the limits, and aria-valuenow / min / max are kept in px.
- The detail pane is an <aside>: label it (aria-label) for what it shows, and move focus into it when you open it from the main area.
- A contained shell has two navs: the rail (aria-label "Apps" by default) and the sidebar's own, which needs a different label. Rail links have no visible text, so each needs an aria-label. The rail link for the area you're in takes aria-current="true", because aria-current="page" belongs to the sidebar link for the page itself.
- With layout="header" or "floating" the bar's toggle says whether the sidebar is open on wide screens (aria-expanded), and whether the drawer is open on phones.
- The phone sidebar (closed drawer) is visibility: hidden, and the bottom nav is display: none from 48rem, so hidden links are out of the tab order and the accessibility tree.

**Do**
- Use it as the outer layout of a signed-in app or dashboard.
- Keep the same destinations, icons and order on every screen.
- Use size="sm" for long navigation such as a docs tree.
- Use layout="contained" when a rail of products or areas sits above a sidebar of pages, layout="floating" for canvases and editors, and layout="header" when global search or account actions matter on every page.
- With more than five destinations, put the four most used in the bottom nav and end with a "More" tab that opens the drawer.
- Group destinations under headings once there are more than about six.
- Keep each link to one line: an icon and a short label. Put account and help in the footer.
- Give a destination that people manage (a project, a page, a folder) an ayy-app-shell__row with an AppShellMore at its end: the link still opens it, and the ⋯ opens rename, duplicate and archive.
- Give the brand a mark (an icon or your logo) and a name or a __logotype: the rail shows the mark, and resting the pointer on it reveals the expand button.
- Start each page in the main with a Page header.
- Add a __resize handle when people have long names to read, and save the width from onResize / ayy-resize.
- Open settings in a Dialog with size="full", sections grouped, each starting with a Top bar.

**Don't**
- Don't use it for a marketing site (use Navbar) or to switch views of one object (use Tabs).
- Don't put a Navbar in it or nest a second app shell.
- Don't nest links deeper than one level.
- Don't use a layout type on a settings shell: settings has its own frame in a Dialog.
- Don't put the only way to reach a page in a __rail: it hides on phones.
- Don't rely on the sideways row for a real app: it hides links. Use a bottom nav, a __bar, or the --drawer modifier.
- Don't make the detail pane the only place to do something: on phones it covers the screen, so give it a back button.
- Don't show or hide the sidebar with your own media queries; the shell switches at 48rem.
- Don't scroll the page body as well, or cap the main width.
- Don't put settings in Tabs or a small Dialog.

## App shell — Playground — one shell, every variation

HTML (also Vue/Svelte/Angular templates, server templates):

```html
<!-- One shell, every variation: flip the switches in the React version (they need JS) to explore size, collapse, hover preview, the phone bar and bottom nav, the drawer, grouped nav, a logotype in place of the name, resizing, the layout types (ayy-app-shell--contained, --floating or --header on the shell) and the settings dialog (whose Props button, beside its close button, sets the settings sidebar's size, grouping, collapsible sections and search). In plain HTML the switches below are inert; toggle the classes they name on the shell instead. The shell is 100dvh high; this box only stands in for the browser window. -->
<div class="ayy-stack" style="inline-size:100%;--ayy-gap:var(--ayy-space-4)"><div style="inline-size:100%;block-size:32rem;overflow:hidden;border:1px solid var(--ayy-color-line);border-radius:var(--ayy-radius-xl)"><ayy-app-shell><div class="ayy-app-shell ayy-app-shell--md ayy-app-shell--hover-preview" style="block-size:100%"><header class="ayy-app-shell__bar"><button type="button" class="ayy-button ayy-button--ghost ayy-button--icon ayy-app-shell__toggle" aria-label="Menu" aria-expanded="false"><svg class="ayy-icon" data-ayy-icon="menu" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 5L20 5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M4 12L20 12" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M4 19L20 19" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path></svg></button><a class="ayy-app-shell__brand" href="#dashboard">Northwind</a><button type="button" class="ayy-button ayy-button--ghost ayy-button--icon" aria-label="Search"><svg class="ayy-icon" data-ayy-icon="search" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M17 17L21 21" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19C15.4183 19 19 15.4183 19 11Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path></svg></button></header><nav class="ayy-app-shell__rail" aria-label="Apps"><a class="ayy-app-shell__brand" href="#home" aria-label="Northwind"><svg class="ayy-icon" data-ayy-icon="layers" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8.64298 3.14559L6.93816 3.93362C4.31272 5.14719 3 5.75397 3 6.75C3 7.74603 4.31272 8.35281 6.93817 9.56638L8.64298 10.3544C10.2952 11.1181 11.1214 11.5 12 11.5C12.8786 11.5 13.7048 11.1181 15.357 10.3544L17.0618 9.56638C19.6873 8.35281 21 7.74603 21 6.75C21 5.75397 19.6873 5.14719 17.0618 3.93362L15.357 3.14559C13.7048 2.38186 12.8786 2 12 2C11.1214 2 10.2952 2.38186 8.64298 3.14559Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M20.788 11.0972C20.9293 11.2959 21 11.5031 21 11.7309C21 12.7127 19.6873 13.3109 17.0618 14.5072L15.357 15.284C13.7048 16.0368 12.8786 16.4133 12 16.4133C11.1214 16.4133 10.2952 16.0368 8.64298 15.284L6.93817 14.5072C4.31272 13.3109 3 12.7127 3 11.7309C3 11.5031 3.07067 11.2959 3.212 11.0972" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M20.3767 16.2661C20.7922 16.5971 21 16.927 21 17.3176C21 18.2995 19.6873 18.8976 17.0618 20.0939L15.357 20.8707C13.7048 21.6236 12.8786 22 12 22C11.1214 22 10.2952 21.6236 8.64298 20.8707L6.93817 20.0939C4.31272 18.8976 3 18.2995 3 17.3176C3 16.927 3.20778 16.5971 3.62334 16.2661" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path></svg></a><ayy-tooltip class="ayy-tooltip" side="end"><a class="ayy-app-shell__link" aria-current="true" href="#dashboard" aria-label="Dashboard"><svg class="ayy-icon" data-ayy-icon="layout-dashboard" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13.6903 19.4567C13.5 18.9973 13.5 18.4149 13.5 17.25C13.5 16.0851 13.5 15.5027 13.6903 15.0433C13.944 14.4307 14.4307 13.944 15.0433 13.6903C15.5027 13.5 16.0851 13.5 17.25 13.5C18.4149 13.5 18.9973 13.5 19.4567 13.6903C20.0693 13.944 20.556 14.4307 20.8097 15.0433C21 15.5027 21 16.0851 21 17.25C21 18.4149 21 18.9973 20.8097 19.4567C20.556 20.0693 20.0693 20.556 19.4567 20.8097C18.9973 21 18.4149 21 17.25 21C16.0851 21 15.5027 21 15.0433 20.8097C14.4307 20.556 13.944 20.0693 13.6903 19.4567Z" stroke="currentColor" stroke-linecap="square" stroke-linejoin="round" stroke-width="1.5"></path><path d="M13.6903 8.95671C13.5 8.49728 13.5 7.91485 13.5 6.75C13.5 5.58515 13.5 5.00272 13.6903 4.54329C13.944 3.93072 14.4307 3.44404 15.0433 3.1903C15.5027 3 16.0851 3 17.25 3C18.4149 3 18.9973 3 19.4567 3.1903C20.0693 3.44404 20.556 3.93072 20.8097 4.54329C21 5.00272 21 5.58515 21 6.75C21 7.91485 21 8.49728 20.8097 8.95671C20.556 9.56928 20.0693 10.056 19.4567 10.3097C18.9973 10.5 18.4149 10.5 17.25 10.5C16.0851 10.5 15.5027 10.5 15.0433 10.3097C14.4307 10.056 13.944 9.56928 13.6903 8.95671Z" stroke="currentColor" stroke-linecap="square" stroke-linejoin="round" stroke-width="1.5"></path><path d="M3.1903 19.4567C3 18.9973 3 18.4149 3 17.25C3 16.0851 3 15.5027 3.1903 15.0433C3.44404 14.4307 3.93072 13.944 4.54329 13.6903C5.00272 13.5 5.58515 13.5 6.75 13.5C7.91485 13.5 8.49728 13.5 8.95671 13.6903C9.56928 13.944 10.056 14.4307 10.3097 15.0433C10.5 15.5027 10.5 16.0851 10.5 17.25C10.5 18.4149 10.5 18.9973 10.3097 19.4567C10.056 20.0693 9.56928 20.556 8.95671 20.8097C8.49728 21 7.91485 21 6.75 21C5.58515 21 5.00272 21 4.54329 20.8097C3.93072 20.556 3.44404 20.0693 3.1903 19.4567Z" stroke="currentColor" stroke-linecap="square" stroke-linejoin="round" stroke-width="1.5"></path><path d="M3.1903 8.95671C3 8.49728 3 7.91485 3 6.75C3 5.58515 3 5.00272 3.1903 4.54329C3.44404 3.93072 3.93072 3.44404 4.54329 3.1903C5.00272 3 5.58515 3 6.75 3C7.91485 3 8.49728 3 8.95671 3.1903C9.56928 3.44404 10.056 3.93072 10.3097 4.54329C10.5 5.00272 10.5 5.58515 10.5 6.75C10.5 7.91485 10.5 8.49728 10.3097 8.95671C10.056 9.56928 9.56928 10.056 8.95671 10.3097C8.49728 10.5 7.91485 10.5 6.75 10.5C5.58515 10.5 5.00272 10.5 4.54329 10.3097C3.93072 10.056 3.44404 9.56928 3.1903 8.95671Z" stroke="currentColor" stroke-linecap="square" stroke-linejoin="round" stroke-width="1.5"></path></svg></a><span class="ayy-tooltip__content" role="tooltip" data-side="end">Dashboard</span></ayy-tooltip><ayy-tooltip class="ayy-tooltip" side="end"><a class="ayy-app-shell__link" href="#projects" aria-label="Projects"><svg class="ayy-icon" data-ayy-icon="folder" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 7H16.75C18.8567 7 19.91 7 20.6667 7.50559C20.9943 7.72447 21.2755 8.00572 21.4944 8.33329C22 9.08996 22 10.1433 22 12.25C22 15.7612 22 17.5167 21.1573 18.7779C20.7926 19.3238 20.3238 19.7926 19.7779 20.1573C18.5167 21 16.7612 21 13.25 21H12C7.28595 21 4.92893 21 3.46447 19.5355C2 18.0711 2 15.714 2 11V7.94427C2 6.1278 2 5.21956 2.38032 4.53806C2.65142 4.05227 3.05227 3.65142 3.53806 3.38032C4.21956 3 5.1278 3 6.94427 3C8.10802 3 8.6899 3 9.19926 3.19101C10.3622 3.62712 10.8418 4.68358 11.3666 5.73313L12 7" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"></path></svg></a><span class="ayy-tooltip__content" role="tooltip" data-side="end">Projects</span></ayy-tooltip><ayy-tooltip class="ayy-tooltip" side="end"><a class="ayy-app-shell__link" href="#team" aria-label="Team"><svg class="ayy-icon" data-ayy-icon="users-group" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18.4995 20.5C18.2663 17.5685 15.8417 15.2477 12.808 15.0521L11.9995 15C11.7107 15.0076 11.4416 15.0178 11.1877 15.0298C8.18075 15.1723 5.7304 17.5974 5.49951 20.5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M15.2495 9.25C15.2495 11.0449 13.7944 12.5 11.9995 12.5C10.2046 12.5 8.74952 11.0449 8.74952 9.25C8.74952 7.45507 10.2046 6 11.9995 6C13.7944 6 15.2495 7.45507 15.2495 9.25Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M5.50249 8.5C5.17908 7.99485 4.99158 7.39432 4.99158 6.75C4.99158 4.95507 6.44665 3.5 8.24157 3.5C8.68752 3.5 9.1125 3.58982 9.49939 3.75235" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M18.4963 8.5C18.8197 7.99485 19.0072 7.39432 19.0072 6.75C19.0072 4.95507 17.5521 3.5 15.7572 3.5C15.3113 3.5 14.8863 3.58982 14.4994 3.75235" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M22.0007 17.9996C21.8208 15.7374 19.9995 13.5 17.9995 13" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M1.99927 17.9996C2.17923 15.7374 4.00049 13.5 6.00049 13" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path></svg></a><span class="ayy-tooltip__content" role="tooltip" data-side="end">Team</span></ayy-tooltip><div class="ayy-app-shell__footer"><ayy-tooltip class="ayy-tooltip" side="end"><a class="ayy-app-shell__link" href="#settings" aria-label="Settings"><svg class="ayy-icon" data-ayy-icon="cog" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15.5 12C15.5 13.933 13.933 15.5 12 15.5C10.067 15.5 8.5 13.933 8.5 12C8.5 10.067 10.067 8.5 12 8.5C13.933 8.5 15.5 10.067 15.5 12Z" stroke="currentColor" stroke-width="1.5"></path><path d="M21.011 14.0965C21.5329 13.9558 21.7939 13.8854 21.8969 13.7508C22 13.6163 22 13.3998 22 12.9669V11.0332C22 10.6003 22 10.3838 21.8969 10.2493C21.7938 10.1147 21.5329 10.0443 21.011 9.90358C19.0606 9.37759 17.8399 7.33851 18.3433 5.40087C18.4817 4.86799 18.5509 4.60156 18.4848 4.44529C18.4187 4.28902 18.2291 4.18134 17.8497 3.96596L16.125 2.98673C15.7528 2.77539 15.5667 2.66972 15.3997 2.69222C15.2326 2.71472 15.0442 2.90273 14.6672 3.27873C13.208 4.73448 10.7936 4.73442 9.33434 3.27864C8.95743 2.90263 8.76898 2.71463 8.60193 2.69212C8.43489 2.66962 8.24877 2.77529 7.87653 2.98663L6.15184 3.96587C5.77253 4.18123 5.58287 4.28891 5.51678 4.44515C5.45068 4.6014 5.51987 4.86787 5.65825 5.4008C6.16137 7.3385 4.93972 9.37763 2.98902 9.9036C2.46712 10.0443 2.20617 10.1147 2.10308 10.2492C2 10.3838 2 10.6003 2 11.0332V12.9669C2 13.3998 2 13.6163 2.10308 13.7508C2.20615 13.8854 2.46711 13.9558 2.98902 14.0965C4.9394 14.6225 6.16008 16.6616 5.65672 18.5992C5.51829 19.1321 5.44907 19.3985 5.51516 19.5548C5.58126 19.7111 5.77092 19.8188 6.15025 20.0341L7.87495 21.0134C8.24721 21.2247 8.43334 21.3304 8.6004 21.3079C8.76746 21.2854 8.95588 21.0973 9.33271 20.7213C10.7927 19.2644 13.2088 19.2643 14.6689 20.7212C15.0457 21.0973 15.2341 21.2853 15.4012 21.3078C15.5682 21.3303 15.7544 21.2246 16.1266 21.0133L17.8513 20.034C18.2307 19.8187 18.4204 19.711 18.4864 19.5547C18.5525 19.3984 18.4833 19.132 18.3448 18.5991C17.8412 16.6616 19.0609 14.6226 21.011 14.0965Z" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"></path></svg></a><span class="ayy-tooltip__content" role="tooltip" data-side="end">Settings</span></ayy-tooltip></div></nav><aside class="ayy-app-shell__sidebar"><div class="ayy-app-shell__head"><a class="ayy-app-shell__brand" href="#home"><svg class="ayy-icon" data-ayy-icon="layers" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8.64298 3.14559L6.93816 3.93362C4.31272 5.14719 3 5.75397 3 6.75C3 7.74603 4.31272 8.35281 6.93817 9.56638L8.64298 10.3544C10.2952 11.1181 11.1214 11.5 12 11.5C12.8786 11.5 13.7048 11.1181 15.357 10.3544L17.0618 9.56638C19.6873 8.35281 21 7.74603 21 6.75C21 5.75397 19.6873 5.14719 17.0618 3.93362L15.357 3.14559C13.7048 2.38186 12.8786 2 12 2C11.1214 2 10.2952 2.38186 8.64298 3.14559Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M20.788 11.0972C20.9293 11.2959 21 11.5031 21 11.7309C21 12.7127 19.6873 13.3109 17.0618 14.5072L15.357 15.284C13.7048 16.0368 12.8786 16.4133 12 16.4133C11.1214 16.4133 10.2952 16.0368 8.64298 15.284L6.93817 14.5072C4.31272 13.3109 3 12.7127 3 11.7309C3 11.5031 3.07067 11.2959 3.212 11.0972" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M20.3767 16.2661C20.7922 16.5971 21 16.927 21 17.3176C21 18.2995 19.6873 18.8976 17.0618 20.0939L15.357 20.8707C13.7048 21.6236 12.8786 22 12 22C11.1214 22 10.2952 21.6236 8.64298 20.8707L6.93817 20.0939C4.31272 18.8976 3 18.2995 3 17.3176C3 16.927 3.20778 16.5971 3.62334 16.2661" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg><span>Northwind Docs</span></a><ayy-tooltip class="ayy-tooltip" side="bottom"><button type="button" class="ayy-button ayy-button--ghost ayy-button--icon ayy-app-shell__toggle" aria-label="Collapse sidebar" data-ayy-label-expanded="Collapse sidebar" data-ayy-label-collapsed="Expand sidebar" aria-expanded="true"><svg class="ayy-icon ayy-icon--directional" data-ayy-icon="panel-left" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 12C2 8.31087 2 6.4663 2.81382 5.15877C3.1149 4.67502 3.48891 4.25427 3.91891 3.91554C5.08116 3 6.72077 3 10 3H14C17.2792 3 18.9188 3 20.0811 3.91554C20.5111 4.25427 20.8851 4.67502 21.1862 5.15877C22 6.4663 22 8.31087 22 12C22 15.6891 22 17.5337 21.1862 18.8412C20.8851 19.325 20.5111 19.7457 20.0811 20.0845C18.9188 21 17.2792 21 14 21H10C6.72077 21 5.08116 21 3.91891 20.0845C3.48891 19.7457 3.1149 19.325 2.81382 18.8412C2 17.5337 2 15.6891 2 12Z" stroke="currentColor" stroke-width="1.5"></path><path d="M9.5 3L9.5 21" stroke="currentColor" stroke-linejoin="round" stroke-width="1.5"></path><path d="M5 7H6M5 10H6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path></svg></button><span class="ayy-tooltip__content" role="tooltip" data-side="bottom" data-ayy-label-expanded="Collapse" data-ayy-label-collapsed="Expand">Collapse</span></ayy-tooltip></div><nav class="ayy-app-shell__nav" aria-label="Docs"><a class="ayy-app-shell__link" href="#inbox" title="Inbox"><svg class="ayy-icon" data-ayy-icon="inbox" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2.5 12C2.5 7.52166 2.5 5.28249 3.89124 3.89124C5.28249 2.5 7.52166 2.5 12 2.5C16.4783 2.5 18.7175 2.5 20.1088 3.89124C21.5 5.28249 21.5 7.52166 21.5 12C21.5 16.4783 21.5 18.7175 20.1088 20.1088C18.7175 21.5 16.4783 21.5 12 21.5C7.52166 21.5 5.28249 21.5 3.89124 20.1088C2.5 18.7175 2.5 16.4783 2.5 12Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M21.5 13.5H16.5743C15.7322 13.5 15.0706 14.2036 14.6995 14.9472C14.2963 15.7551 13.4889 16.5 12 16.5C10.5111 16.5 9.70373 15.7551 9.30054 14.9472C8.92942 14.2036 8.26777 13.5 7.42566 13.5H2.5" stroke="currentColor" stroke-linejoin="round" stroke-width="1.5"></path></svg><span>Inbox</span></a><a class="ayy-app-shell__link" href="#updates" title="Updates"><svg class="ayy-icon" data-ayy-icon="bell-2" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 18.5011L18.349 7.93407C17.8603 4.80601 15.166 2.5 12 2.5C8.83398 2.5 6.13971 4.80601 5.65098 7.93407L4 18.5011" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M20 18.5C20 16.8431 16.4183 15.5 12 15.5C7.58172 15.5 4 16.8431 4 18.5C4 20.1569 7.58172 21.5 12 21.5C16.4183 21.5 20 20.1569 20 18.5Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M13 18.5H11" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path></svg><span>Updates</span></a><a class="ayy-app-shell__link" href="#calendar" title="Calendar"><svg class="ayy-icon" data-ayy-icon="calendar" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M16 2V6M8 2V6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M13 4H11C7.22876 4 5.34315 4 4.17157 5.17157C3 6.34315 3 8.22876 3 12V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V12C21 8.22876 21 6.34315 19.8284 5.17157C18.6569 4 16.7712 4 13 4Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M3 10H21" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M12.1258 14H12.0008M12.1258 18H12.0008M7.625 14H7.5M7.625 18H7.5M16.625 14H16.5M12.2508 14C12.2508 14.1381 12.1389 14.25 12.0008 14.25C11.8628 14.25 11.7508 14.1381 11.7508 14C11.7508 13.8619 11.8628 13.75 12.0008 13.75C12.1389 13.75 12.2508 13.8619 12.2508 14ZM12.2508 18C12.2508 18.1381 12.1389 18.25 12.0008 18.25C11.8628 18.25 11.7508 18.1381 11.7508 18C11.7508 17.8619 11.8628 17.75 12.0008 17.75C12.1389 17.75 12.2508 17.8619 12.2508 18ZM7.75 14C7.75 14.1381 7.63807 14.25 7.5 14.25C7.36193 14.25 7.25 14.1381 7.25 14C7.25 13.8619 7.36193 13.75 7.5 13.75C7.63807 13.75 7.75 13.8619 7.75 14ZM7.75 18C7.75 18.1381 7.63807 18.25 7.5 18.25C7.36193 18.25 7.25 18.1381 7.25 18C7.25 17.8619 7.36193 17.75 7.5 17.75C7.63807 17.75 7.75 17.8619 7.75 18ZM16.75 14C16.75 14.1381 16.6381 14.25 16.5 14.25C16.3619 14.25 16.25 14.1381 16.25 14C16.25 13.8619 16.3619 13.75 16.5 13.75C16.6381 13.75 16.75 13.8619 16.75 14Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path></svg><span>Calendar</span></a><div class="ayy-app-shell__group"><p class="ayy-app-shell__group-label" id="_R_1ci_">Start</p><ul class="ayy-app-shell__list" aria-labelledby="_R_1ci_"><li><a class="ayy-app-shell__link" href="#overview">Overview</a></li><li><a class="ayy-app-shell__link" href="#get-started">Get started</a><ul class="ayy-app-shell__sublist" aria-label="Get started sections"><li><a class="ayy-app-shell__link ayy-app-shell__link--sub" href="#install">Install</a></li><li><a class="ayy-app-shell__link ayy-app-shell__link--sub" href="#first-screen">Build your first screen</a></li></ul></li></ul></div><div class="ayy-app-shell__group"><p class="ayy-app-shell__group-label" id="_R_2ci_">Foundations</p><ul class="ayy-app-shell__list" aria-labelledby="_R_2ci_"><li><details class="ayy-app-shell__collapse" open=""><summary class="ayy-app-shell__link">Colors</summary><ul class="ayy-app-shell__sublist"><li><a class="ayy-app-shell__link ayy-app-shell__link--sub" aria-current="page" href="#themes">Themes</a></li><li><a class="ayy-app-shell__link ayy-app-shell__link--sub" href="#surfaces">Surfaces</a></li><li><a class="ayy-app-shell__link ayy-app-shell__link--sub" href="#status">Status</a></li></ul></details></li><li><details class="ayy-app-shell__collapse"><summary class="ayy-app-shell__link">Typography</summary><ul class="ayy-app-shell__sublist"><li><a class="ayy-app-shell__link ayy-app-shell__link--sub" href="#scale">Scale</a></li><li><a class="ayy-app-shell__link ayy-app-shell__link--sub" href="#fonts">Fonts</a></li></ul></details></li><li><a class="ayy-app-shell__link" href="#spacing">Spacing</a></li></ul></div></nav><div class="ayy-app-shell__footer"><a class="ayy-app-shell__link" href="#settings" title="Settings"><svg class="ayy-icon" data-ayy-icon="cog" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15.5 12C15.5 13.933 13.933 15.5 12 15.5C10.067 15.5 8.5 13.933 8.5 12C8.5 10.067 10.067 8.5 12 8.5C13.933 8.5 15.5 10.067 15.5 12Z" stroke="currentColor" stroke-width="1.5"></path><path d="M21.011 14.0965C21.5329 13.9558 21.7939 13.8854 21.8969 13.7508C22 13.6163 22 13.3998 22 12.9669V11.0332C22 10.6003 22 10.3838 21.8969 10.2493C21.7938 10.1147 21.5329 10.0443 21.011 9.90358C19.0606 9.37759 17.8399 7.33851 18.3433 5.40087C18.4817 4.86799 18.5509 4.60156 18.4848 4.44529C18.4187 4.28902 18.2291 4.18134 17.8497 3.96596L16.125 2.98673C15.7528 2.77539 15.5667 2.66972 15.3997 2.69222C15.2326 2.71472 15.0442 2.90273 14.6672 3.27873C13.208 4.73448 10.7936 4.73442 9.33434 3.27864C8.95743 2.90263 8.76898 2.71463 8.60193 2.69212C8.43489 2.66962 8.24877 2.77529 7.87653 2.98663L6.15184 3.96587C5.77253 4.18123 5.58287 4.28891 5.51678 4.44515C5.45068 4.6014 5.51987 4.86787 5.65825 5.4008C6.16137 7.3385 4.93972 9.37763 2.98902 9.9036C2.46712 10.0443 2.20617 10.1147 2.10308 10.2492C2 10.3838 2 10.6003 2 11.0332V12.9669C2 13.3998 2 13.6163 2.10308 13.7508C2.20615 13.8854 2.46711 13.9558 2.98902 14.0965C4.9394 14.6225 6.16008 16.6616 5.65672 18.5992C5.51829 19.1321 5.44907 19.3985 5.51516 19.5548C5.58126 19.7111 5.77092 19.8188 6.15025 20.0341L7.87495 21.0134C8.24721 21.2247 8.43334 21.3304 8.6004 21.3079C8.76746 21.2854 8.95588 21.0973 9.33271 20.7213C10.7927 19.2644 13.2088 19.2643 14.6689 20.7212C15.0457 21.0973 15.2341 21.2853 15.4012 21.3078C15.5682 21.3303 15.7544 21.2246 16.1266 21.0133L17.8513 20.034C18.2307 19.8187 18.4204 19.711 18.4864 19.5547C18.5525 19.3984 18.4833 19.132 18.3448 18.5991C17.8412 16.6616 19.0609 14.6226 21.011 14.0965Z" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"></path></svg><span>Settings</span></a></div></aside><div role="separator" aria-orientation="vertical" tabindex="0" aria-label="Resize sidebar" class="ayy-app-shell__resize"></div><main class="ayy-app-shell__main"><div class="ayy-stack" style="--ayy-gap:var(--ayy-space-4)"><h2 class="ayy-h3">Dashboard</h2><p class="ayy-muted">What&#x27;s moving across your projects this week.</p><div class="ayy-grid" style="--ayy-min:9rem"><div class="ayy-stat"><p class="ayy-stat__label">Open projects</p><p class="ayy-stat__value">12</p></div><div class="ayy-stat"><p class="ayy-stat__label">Shipped this week</p><p class="ayy-stat__value">38</p></div><div class="ayy-stat"><p class="ayy-stat__label">Team members</p><p class="ayy-stat__value">9</p></div></div></div></main><nav class="ayy-bottom-nav" aria-label="Main"><a class="ayy-bottom-nav__link" aria-current="page" href="#dashboard"><svg class="ayy-icon" data-ayy-icon="layout-dashboard" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13.6903 19.4567C13.5 18.9973 13.5 18.4149 13.5 17.25C13.5 16.0851 13.5 15.5027 13.6903 15.0433C13.944 14.4307 14.4307 13.944 15.0433 13.6903C15.5027 13.5 16.0851 13.5 17.25 13.5C18.4149 13.5 18.9973 13.5 19.4567 13.6903C20.0693 13.944 20.556 14.4307 20.8097 15.0433C21 15.5027 21 16.0851 21 17.25C21 18.4149 21 18.9973 20.8097 19.4567C20.556 20.0693 20.0693 20.556 19.4567 20.8097C18.9973 21 18.4149 21 17.25 21C16.0851 21 15.5027 21 15.0433 20.8097C14.4307 20.556 13.944 20.0693 13.6903 19.4567Z" stroke="currentColor" stroke-linecap="square" stroke-linejoin="round" stroke-width="1.5"></path><path d="M13.6903 8.95671C13.5 8.49728 13.5 7.91485 13.5 6.75C13.5 5.58515 13.5 5.00272 13.6903 4.54329C13.944 3.93072 14.4307 3.44404 15.0433 3.1903C15.5027 3 16.0851 3 17.25 3C18.4149 3 18.9973 3 19.4567 3.1903C20.0693 3.44404 20.556 3.93072 20.8097 4.54329C21 5.00272 21 5.58515 21 6.75C21 7.91485 21 8.49728 20.8097 8.95671C20.556 9.56928 20.0693 10.056 19.4567 10.3097C18.9973 10.5 18.4149 10.5 17.25 10.5C16.0851 10.5 15.5027 10.5 15.0433 10.3097C14.4307 10.056 13.944 9.56928 13.6903 8.95671Z" stroke="currentColor" stroke-linecap="square" stroke-linejoin="round" stroke-width="1.5"></path><path d="M3.1903 19.4567C3 18.9973 3 18.4149 3 17.25C3 16.0851 3 15.5027 3.1903 15.0433C3.44404 14.4307 3.93072 13.944 4.54329 13.6903C5.00272 13.5 5.58515 13.5 6.75 13.5C7.91485 13.5 8.49728 13.5 8.95671 13.6903C9.56928 13.944 10.056 14.4307 10.3097 15.0433C10.5 15.5027 10.5 16.0851 10.5 17.25C10.5 18.4149 10.5 18.9973 10.3097 19.4567C10.056 20.0693 9.56928 20.556 8.95671 20.8097C8.49728 21 7.91485 21 6.75 21C5.58515 21 5.00272 21 4.54329 20.8097C3.93072 20.556 3.44404 20.0693 3.1903 19.4567Z" stroke="currentColor" stroke-linecap="square" stroke-linejoin="round" stroke-width="1.5"></path><path d="M3.1903 8.95671C3 8.49728 3 7.91485 3 6.75C3 5.58515 3 5.00272 3.1903 4.54329C3.44404 3.93072 3.93072 3.44404 4.54329 3.1903C5.00272 3 5.58515 3 6.75 3C7.91485 3 8.49728 3 8.95671 3.1903C9.56928 3.44404 10.056 3.93072 10.3097 4.54329C10.5 5.00272 10.5 5.58515 10.5 6.75C10.5 7.91485 10.5 8.49728 10.3097 8.95671C10.056 9.56928 9.56928 10.056 8.95671 10.3097C8.49728 10.5 7.91485 10.5 6.75 10.5C5.58515 10.5 5.00272 10.5 4.54329 10.3097C3.93072 10.056 3.44404 9.56928 3.1903 8.95671Z" stroke="currentColor" stroke-linecap="square" stroke-linejoin="round" stroke-width="1.5"></path></svg><span class="ayy-bottom-nav__label">Dashboard</span></a><a class="ayy-bottom-nav__link" href="#projects"><svg class="ayy-icon" data-ayy-icon="folder" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 7H16.75C18.8567 7 19.91 7 20.6667 7.50559C20.9943 7.72447 21.2755 8.00572 21.4944 8.33329C22 9.08996 22 10.1433 22 12.25C22 15.7612 22 17.5167 21.1573 18.7779C20.7926 19.3238 20.3238 19.7926 19.7779 20.1573C18.5167 21 16.7612 21 13.25 21H12C7.28595 21 4.92893 21 3.46447 19.5355C2 18.0711 2 15.714 2 11V7.94427C2 6.1278 2 5.21956 2.38032 4.53806C2.65142 4.05227 3.05227 3.65142 3.53806 3.38032C4.21956 3 5.1278 3 6.94427 3C8.10802 3 8.6899 3 9.19926 3.19101C10.3622 3.62712 10.8418 4.68358 11.3666 5.73313L12 7" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"></path></svg><span class="ayy-bottom-nav__label">Projects</span></a><a class="ayy-bottom-nav__link" href="#team"><svg class="ayy-icon" data-ayy-icon="users-group" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18.4995 20.5C18.2663 17.5685 15.8417 15.2477 12.808 15.0521L11.9995 15C11.7107 15.0076 11.4416 15.0178 11.1877 15.0298C8.18075 15.1723 5.7304 17.5974 5.49951 20.5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M15.2495 9.25C15.2495 11.0449 13.7944 12.5 11.9995 12.5C10.2046 12.5 8.74952 11.0449 8.74952 9.25C8.74952 7.45507 10.2046 6 11.9995 6C13.7944 6 15.2495 7.45507 15.2495 9.25Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M5.50249 8.5C5.17908 7.99485 4.99158 7.39432 4.99158 6.75C4.99158 4.95507 6.44665 3.5 8.24157 3.5C8.68752 3.5 9.1125 3.58982 9.49939 3.75235" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M18.4963 8.5C18.8197 7.99485 19.0072 7.39432 19.0072 6.75C19.0072 4.95507 17.5521 3.5 15.7572 3.5C15.3113 3.5 14.8863 3.58982 14.4994 3.75235" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M22.0007 17.9996C21.8208 15.7374 19.9995 13.5 17.9995 13" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M1.99927 17.9996C2.17923 15.7374 4.00049 13.5 6.00049 13" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path></svg><span class="ayy-bottom-nav__label">Team</span></a><button type="button" class="ayy-bottom-nav__link ayy-app-shell__toggle"><svg class="ayy-icon" data-ayy-icon="ellipsis" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6.00449 12.5V12M18.0045 12.5V12M12.0045 12.5V12M7.00449 12.5C7.00449 11.9477 6.55677 11.5 6.00449 11.5C5.4522 11.5 5.00449 11.9477 5.00449 12.5C5.00449 13.0523 5.4522 13.5 6.00449 13.5C6.55677 13.5 7.00449 13.0523 7.00449 12.5ZM19.0045 12.5C19.0045 11.9477 18.5568 11.5 18.0045 11.5C17.4522 11.5 17.0045 11.9477 17.0045 12.5C17.0045 13.0523 17.4522 13.5 18.0045 13.5C18.5568 13.5 19.0045 13.0523 19.0045 12.5ZM13.0045 12.5C13.0045 11.9477 12.5568 11.5 12.0045 11.5C11.4522 11.5 11.0045 11.9477 11.0045 12.5C11.0045 13.0523 11.4522 13.5 12.0045 13.5C12.5568 13.5 13.0045 13.0523 13.0045 12.5Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path></svg><span class="ayy-bottom-nav__label">More</span></button></nav></div></ayy-app-shell></div><p class="ayy-muted">Narrow the window below 48rem for phones: the bar and the bottom nav appear, and the sidebar becomes a drawer. Without a bar or a bottom nav the sidebar is one sideways row, unless Drawer on phones makes it a drawer instead. Layout types change wide screens only.</p><ayy-dialog>
  <button type="button" class="ayy-button ayy-button--outline" data-ayy-open aria-haspopup="dialog">
    <svg class="ayy-icon" data-ayy-icon="settings" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21.3175 7.14139L20.8239 6.28479C20.4506 5.63696 20.264 5.31305 19.9464 5.18388C19.6288 5.05472 19.2696 5.15664 18.5513 5.36048L17.3311 5.70418C16.8725 5.80994 16.3913 5.74994 15.9726 5.53479L15.6357 5.34042C15.2766 5.11043 15.0004 4.77133 14.8475 4.37274L14.5136 3.37536C14.294 2.71534 14.1842 2.38533 13.9228 2.19657C13.6615 2.00781 13.3143 2.00781 12.6199 2.00781H11.5051C10.8108 2.00781 10.4636 2.00781 10.2022 2.19657C9.94085 2.38533 9.83106 2.71534 9.61149 3.37536L9.27753 4.37274C9.12465 4.77133 8.84845 5.11043 8.48937 5.34042L8.15249 5.53479C7.73374 5.74994 7.25259 5.80994 6.79398 5.70418L5.57375 5.36048C4.85541 5.15664 4.49625 5.05472 4.17867 5.18388C3.86109 5.31305 3.67445 5.63696 3.30115 6.28479L2.80757 7.14139C2.45766 7.74864 2.2827 8.05227 2.31666 8.37549C2.35061 8.69871 2.58483 8.95918 3.05326 9.48012L4.0843 10.6328C4.3363 10.9518 4.51521 11.5078 4.51521 12.0077C4.51521 12.5078 4.33636 13.0636 4.08433 13.3827L3.05326 14.5354C2.58483 15.0564 2.35062 15.3168 2.31666 15.6401C2.2827 15.9633 2.45766 16.2669 2.80757 16.8741L3.30114 17.7307C3.67443 18.3785 3.86109 18.7025 4.17867 18.8316C4.49625 18.9608 4.85542 18.8589 5.57377 18.655L6.79394 18.3113C7.25263 18.2055 7.73387 18.2656 8.15267 18.4808L8.4895 18.6752C8.84851 18.9052 9.12464 19.2442 9.2775 19.6428L9.61149 20.6403C9.83106 21.3003 9.94085 21.6303 10.2022 21.8191C10.4636 22.0078 10.8108 22.0078 11.5051 22.0078H12.6199C13.3143 22.0078 13.6615 22.0078 13.9228 21.8191C14.1842 21.6303 14.294 21.3003 14.5136 20.6403L14.8476 19.6428C15.0004 19.2442 15.2765 18.9052 15.6356 18.6752L15.9724 18.4808C16.3912 18.2656 16.8724 18.2055 17.3311 18.3113L18.5513 18.655C19.2696 18.8589 19.6288 18.9608 19.9464 18.8316C20.264 18.7025 20.4506 18.3785 20.8239 17.7307L21.3175 16.8741C21.6674 16.2669 21.8423 15.9633 21.8084 15.6401C21.7744 15.3168 21.5402 15.0564 21.0718 14.5354L20.0407 13.3827C19.7887 13.0636 19.6098 12.5078 19.6098 12.0077C19.6098 11.5078 19.7888 10.9518 20.0407 10.6328L21.0718 9.48012C21.5402 8.95918 21.7744 8.69871 21.8084 8.37549C21.8423 8.05227 21.6674 7.74864 21.3175 7.14139Z" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"></path><path d="M15.5195 12C15.5195 13.933 13.9525 15.5 12.0195 15.5C10.0865 15.5 8.51953 13.933 8.51953 12C8.51953 10.067 10.0865 8.5 12.0195 8.5C13.9525 8.5 15.5195 10.067 15.5195 12Z" stroke="currentColor" stroke-width="1.5"></path></svg>
    Settings
  </button>
  <dialog class="ayy-dialog ayy-dialog--full" aria-labelledby="settings-title-html">
    <ayy-app-shell>
      <div class="ayy-app-shell ayy-app-shell--md ayy-app-shell--settings">
        <aside class="ayy-app-shell__sidebar">
          <h2 class="ayy-app-shell__title" id="settings-title-html">Settings</h2>
          <nav class="ayy-app-shell__nav" aria-label="Settings">
            <div class="ayy-app-shell__group">
              <p class="ayy-app-shell__group-label" id="settings-account-html">Account</p>
              <ul class="ayy-app-shell__list" aria-labelledby="settings-account-html">
                <li>
                  <a class="ayy-app-shell__link" href="#profile">
                    <svg class="ayy-icon" data-ayy-icon="circle-user" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18.4984 19.1511C17.3377 17.4018 15.2947 16.2009 12.9313 16.0569L11.9984 16C11.6652 16.0083 11.3547 16.0194 11.0617 16.0325C8.71722 16.1376 6.66598 17.3796 5.5 19.1511" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M14.9961 10C14.9961 11.6569 13.6529 13 11.9961 13C10.3392 13 8.99609 11.6569 8.99609 10C8.99609 8.34315 10.3392 7 11.9961 7C13.6529 7 14.9961 8.34315 14.9961 10Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>
                    Profile
                  </a>
                </li>
                <li>
                  <a class="ayy-app-shell__link" aria-current="page" href="#preferences">
                    <svg class="ayy-icon" data-ayy-icon="palette" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C12.8417 22 14 22.1163 14 21C14 20.391 13.6832 19.9212 13.3686 19.4544C12.9082 18.7715 12.4523 18.0953 13 17C13.6667 15.6667 14.7778 15.6667 16.4815 15.6667C17.3334 15.6667 18.3334 15.6667 19.5 15.5C21.601 15.1999 22 13.9084 22 12Z" stroke="currentColor" stroke-width="1.5"/><circle cx="9.5" cy="8.5" r="1.5" stroke="currentColor" stroke-width="1.5"></circle><circle cx="16.5" cy="9.5" r="1.5" stroke="currentColor" stroke-width="1.5"></circle><path d="M7.125 15H7M7.25 15C7.25 15.1381 7.13807 15.25 7 15.25C6.86193 15.25 6.75 15.1381 6.75 15C6.75 14.8619 6.86193 14.75 7 14.75C7.13807 14.75 7.25 14.8619 7.25 15Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>
                    Preferences
                  </a>
                </li>
                <li>
                  <a class="ayy-app-shell__link" href="#notifications">
                    <svg class="ayy-icon" data-ayy-icon="bell-2" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 18.5011L18.349 7.93407C17.8603 4.80601 15.166 2.5 12 2.5C8.83398 2.5 6.13971 4.80601 5.65098 7.93407L4 18.5011" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M20 18.5C20 16.8431 16.4183 15.5 12 15.5C7.58172 15.5 4 16.8431 4 18.5C4 20.1569 7.58172 21.5 12 21.5C16.4183 21.5 20 20.1569 20 18.5Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M13 18.5H11" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>
                    Notifications
                  </a>
                </li>
              </ul>
            </div>
            <div class="ayy-app-shell__group">
              <p class="ayy-app-shell__group-label" id="settings-workspace-html">Workspace</p>
              <ul class="ayy-app-shell__list" aria-labelledby="settings-workspace-html">
                <li>
                  <a class="ayy-app-shell__link" href="#members">
                    <svg class="ayy-icon" data-ayy-icon="users-group" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18.4995 20.5C18.2663 17.5685 15.8417 15.2477 12.808 15.0521L11.9995 15C11.7107 15.0076 11.4416 15.0178 11.1877 15.0298C8.18075 15.1723 5.7304 17.5974 5.49951 20.5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M15.2495 9.25C15.2495 11.0449 13.7944 12.5 11.9995 12.5C10.2046 12.5 8.74952 11.0449 8.74952 9.25C8.74952 7.45507 10.2046 6 11.9995 6C13.7944 6 15.2495 7.45507 15.2495 9.25Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M5.50249 8.5C5.17908 7.99485 4.99158 7.39432 4.99158 6.75C4.99158 4.95507 6.44665 3.5 8.24157 3.5C8.68752 3.5 9.1125 3.58982 9.49939 3.75235" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M18.4963 8.5C18.8197 7.99485 19.0072 7.39432 19.0072 6.75C19.0072 4.95507 17.5521 3.5 15.7572 3.5C15.3113 3.5 14.8863 3.58982 14.4994 3.75235" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M22.0007 17.9996C21.8208 15.7374 19.9995 13.5 17.9995 13" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M1.99927 17.9996C2.17923 15.7374 4.00049 13.5 6.00049 13" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>
                    Members
                  </a>
                </li>
                <li>
                  <a class="ayy-app-shell__link" href="#shortcuts">
                    <svg class="ayy-icon" data-ayy-icon="keyboard" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14.5 7H9.5C6.21252 7 4.56878 7 3.46243 7.90796C3.25989 8.07418 3.07418 8.25989 2.90796 8.46243C2 9.56878 2 11.2125 2 14.5C2 17.7875 2 19.4312 2.90796 20.5376C3.07418 20.7401 3.25989 20.9258 3.46243 21.092C4.56878 22 6.21252 22 9.5 22H14.5C17.7875 22 19.4312 22 20.5376 21.092C20.7401 20.9258 20.9258 20.7401 21.092 20.5376C22 19.4312 22 17.7875 22 14.5C22 11.2125 22 9.56878 21.092 8.46243C20.9258 8.25989 20.7401 8.07418 20.5376 7.90796C19.4312 7 17.7875 7 14.5 7Z" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"/><path d="M12 7V5C12 4.44772 12.4477 4 13 4C13.5523 4 14 3.55228 14 3V2" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M7 12L8 12" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M11.5 12L12.5 12" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M16 12L17 12" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M7 17L17 17" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>
                    Shortcuts
                  </a>
                </li>
                <li>
                  <a class="ayy-app-shell__link" href="#data">
                    <svg class="ayy-icon" data-ayy-icon="database" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 12C3 7.75736 3 5.63604 4.31802 4.31802C5.63604 3 7.75736 3 12 3C16.2426 3 18.364 3 19.682 4.31802C21 5.63604 21 7.75736 21 12C21 16.2426 21 18.364 19.682 19.682C18.364 21 16.2426 21 12 21C7.75736 21 5.63604 21 4.31802 19.682C3 18.364 3 16.2426 3 12Z" stroke="currentColor" stroke-width="1.5"/><path d="M3 12H21" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M11 7.5L17 7.5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M7.125 7.5H7M7.25 7.5C7.25 7.63807 7.13807 7.75 7 7.75C6.86193 7.75 6.75 7.63807 6.75 7.5C6.75 7.36193 6.86193 7.25 7 7.25C7.13807 7.25 7.25 7.36193 7.25 7.5Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M11 16.5L17 16.5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M7.125 16.5H7M7.25 16.5C7.25 16.6381 7.13807 16.75 7 16.75C6.86193 16.75 6.75 16.6381 6.75 16.5C6.75 16.3619 6.86193 16.25 7 16.25C7.13807 16.25 7.25 16.3619 7.25 16.5Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>
                    Data and sync
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </aside>
        <div class="ayy-app-shell__main">
          <header class="ayy-top-bar">
            <a class="ayy-top-bar__back" href="#settings">
              <svg class="ayy-icon ayy-icon--directional" data-ayy-icon="chevron-left" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 6C15 6 9.00001 10.4189 9 12C8.99999 13.5812 15 18 15 18" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>
              <span>Settings</span>
            </a>
            <h1 class="ayy-top-bar__title">Preferences</h1>
          </header>
          <section class="ayy-settings" aria-labelledby="pref-appearance-html">
            <h2 id="pref-appearance-html" class="ayy-settings__title">Appearance</h2>
            <div class="ayy-settings__list">
              <div class="ayy-settings__row">
                <div class="ayy-settings__text">
                  <label class="ayy-settings__label" for="pref-theme-html">Theme</label>
                </div>
                <div class="ayy-settings__control">
                  <div class="ayy-select">
                    <select class="ayy-select__control" id="pref-theme-html">
                      <option value="system" selected="">Match the system</option>
                      <option value="light">Light</option>
                      <option value="dark">Dark</option>
                    </select>
                  </div>
                </div>
              </div>
              <div class="ayy-settings__row">
                <div class="ayy-settings__text">
                  <label class="ayy-settings__label" for="pref-touch-html">Larger controls</label>
                  <p class="ayy-settings__hint" id="pref-touch-hint-html">Taller rows and buttons, easier to tap.</p>
                </div>
                <div class="ayy-settings__control">
                  <input type="checkbox" role="switch" class="ayy-switch" id="pref-touch-html" aria-describedby="pref-touch-hint-html"/>
                </div>
              </div>
            </div>
          </section>
          <section class="ayy-settings" aria-labelledby="pref-general-html">
            <h2 id="pref-general-html" class="ayy-settings__title">General</h2>
            <div class="ayy-settings__list">
              <div class="ayy-settings__row">
                <div class="ayy-settings__text">
                  <label class="ayy-settings__label" for="pref-login-html">Open at login</label>
                  <p class="ayy-settings__hint" id="pref-login-hint-html">Start in the menu bar when you sign in.</p>
                </div>
                <div class="ayy-settings__control">
                  <input type="checkbox" role="switch" class="ayy-switch" id="pref-login-html" aria-describedby="pref-login-hint-html" checked=""/>
                </div>
              </div>
              <div class="ayy-settings__row">
                <div class="ayy-settings__text">
                  <label class="ayy-settings__label" for="pref-week-html">Week starts on</label>
                </div>
                <div class="ayy-settings__control">
                  <div class="ayy-select">
                    <select class="ayy-select__control" id="pref-week-html">
                      <option value="0">Sunday</option>
                      <option value="1" selected="">Monday</option>
                      <option value="6">Saturday</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </ayy-app-shell>
    <button type="button" class="ayy-dialog__close" aria-label="Close" data-ayy-close>
      <svg class="ayy-icon" data-ayy-icon="x" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18 6L6.00081 17.9992M17.9992 18L6 6.00085" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>
    </button>
  </dialog>
</ayy-dialog>
</div>
```

React:

```tsx
import { useState, useEffect, type CSSProperties, type ReactNode } from "react";
import {
  Calendar03Icon,
  DashboardSquare01Icon,
  Database01Icon,
  Folder01Icon,
  InboxIcon,
  Layers01Icon,
  Invoice01Icon,
  KeyboardIcon,
  MoreHorizontalIcon,
  Notification03Icon,
  PaintBoardIcon,
  Search01Icon,
  Settings01Icon,
  Settings02Icon,
  SidebarLeftIcon,
  SlidersHorizontalIcon,
  UserCircleIcon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";
import {
  AppShell,
  AppShellBar,
  AppShellBrand,
  AppShellCollapse,
  AppShellFooter,
  AppShellGroup,
  AppShellHead,
  AppShellItem,
  AppShellLink,
  AppShellMain,
  AppShellNav,
  AppShellRail,
  AppShellResize,
  AppShellSidebar,
  AppShellSublist,
  AppShellTitle,
  AppShellToggle,
  BottomNav,
  BottomNavButton,
  BottomNavLink,
  Button,
  Dialog,
  DialogContent,
  DialogTrigger,
  Field,
  Icon,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
  SearchBar,
  Select,
  Settings,
  SettingsRow,
  Stat,
  Switch,
  Tooltip,
  TopBar,
  type AppShellLayout,
  type AppShellSize,
  type BottomNavSize,
} from "@danitesler/ayywi/react";

const SETTINGS_GROUPS = [
  {
    label: "Account",
    links: [
      { href: "#profile", icon: UserCircleIcon, iconName: "circle-user" as const, name: "Profile" },
      { href: "#preferences", icon: PaintBoardIcon, iconName: "palette" as const, name: "Preferences" },
      { href: "#notifications", icon: Notification03Icon, iconName: "bell-2" as const, name: "Notifications" },
    ],
  },
  {
    label: "Workspace",
    links: [
      { href: "#members", icon: UserGroupIcon, iconName: "users-group" as const, name: "Members" },
      { href: "#shortcuts", icon: KeyboardIcon, iconName: "keyboard" as const, name: "Shortcuts" },
      { href: "#data", icon: Database01Icon, iconName: "database" as const, name: "Data and sync" },
    ],
  },
];

const layoutOptions = (
  <>
    <option value="docked">Docked</option>
    <option value="contained">Contained</option>
    <option value="floating">Floating</option>
    <option value="header">Header</option>
  </>
);

export default function Example({
  device = "desktop",
  setControls,
}: {
  device?: "desktop" | "tablet" | "mobile" | string;
  setControls?: (node: ReactNode) => void;
} = {}) {
  const [standaloneDevice, setStandaloneDevice] = useState<"desktop" | "tablet" | "mobile">((device as any) || "desktop");
  const [size, setSize] = useState<AppShellSize>("md");
  const [layout, setLayout] = useState<AppShellLayout>("docked");
  const [collapsed, setCollapsed] = useState(false);
  const [hover, setHover] = useState(true);
  const [showBar, setShowBar] = useState(true);
  const [showTabs, setShowTabs] = useState(true);
  const [drawer, setDrawer] = useState(false);
  const [grouped, setGrouped] = useState(true);
  const [logotype, setLogotype] = useState(false);
  const [resizable, setResizable] = useState(true);
  const [navSize, setNavSize] = useState<BottomNavSize>("lg");
  const [navCompact, setNavCompact] = useState(false);
  const [navIconOnly, setNavIconOnly] = useState(false);
  // The settings dialog's own options, set from its Props button next to the close button.
  const [settingsSize, setSettingsSize] = useState<AppShellSize>("md");
  const [settingsGrouped, setSettingsGrouped] = useState(true);
  const [settingsFold, setSettingsFold] = useState(false);
  const [settingsSearch, setSettingsSearch] = useState(false);
  const [settingsQuery, setSettingsQuery] = useState("");

  const activeDevice = setControls ? device : standaloneDevice;

  useEffect(() => {
    return () => setControls?.(null);
  }, [setControls]);

  useEffect(() => {
    if (!setControls) return;

    if (activeDevice === "mobile") {
      setControls(
        <div className="ayy-stack">
          <div className="ayy-stack">
            <span className="ayy-muted ayy-mono ayy-small">Layout</span>
            <div className="ayy-spread">
              <Label htmlFor="pg-bar">Top bar</Label>
              <Switch id="pg-bar" checked={showBar} onCheckedChange={setShowBar} />
            </div>
            <div className="ayy-spread">
              <Label htmlFor="pg-tabs">Bottom nav</Label>
              <Switch id="pg-tabs" checked={showTabs} onCheckedChange={setShowTabs} />
            </div>
            <div className="ayy-spread">
              <Label htmlFor="pg-drawer">Drawer on phones</Label>
              <Switch id="pg-drawer" checked={drawer} onCheckedChange={setDrawer} />
            </div>
            <div className="ayy-spread">
              <Label htmlFor="pg-grouped">Grouped nav</Label>
              <Switch id="pg-grouped" checked={grouped} onCheckedChange={setGrouped} />
            </div>
          </div>
          {showTabs ? (
            <div className="ayy-stack">
              <span className="ayy-muted ayy-mono ayy-small">Bottom nav</span>
              <div className="ayy-spread">
                <Label htmlFor="pg-nav-size">Nav size</Label>
                <div style={{ inlineSize: "7.5rem" }}>
                  <Select
                    id="pg-nav-size"
                    size="sm"
                    aria-label="Bottom nav size"
                    value={navSize}
                    onChange={(e) => setNavSize(e.target.value as BottomNavSize)}
                  >
                    <option value="lg">Big (lg)</option>
                    <option value="md">Medium (md)</option>
                    <option value="sm">Small (sm)</option>
                  </Select>
                </div>
              </div>
              <div className="ayy-spread">
                <Label htmlFor="pg-nav-compact">Compact</Label>
                <Switch id="pg-nav-compact" checked={navCompact} onCheckedChange={setNavCompact} />
              </div>
              <div className="ayy-spread">
                <Label htmlFor="pg-nav-icon-only">Icon only</Label>
                <Switch id="pg-nav-icon-only" checked={navIconOnly} onCheckedChange={setNavIconOnly} />
              </div>
            </div>
          ) : null}
        </div>
      );
    } else {
      setControls(
        <div className="ayy-stack">
          <div className="ayy-stack">
            <div className="ayy-spread">
              <Label htmlFor="pg-layout">Layout types</Label>
              <div style={{ inlineSize: "7.5rem" }}>
                <Select
                  id="pg-layout"
                  size="sm"
                  aria-label="Layout types"
                  value={layout}
                  onChange={(e) => setLayout(e.target.value as AppShellLayout)}
                >
                  {layoutOptions}
                </Select>
              </div>
            </div>
            <div className="ayy-spread">
              <Label htmlFor="pg-size">Sidebar size</Label>
              <div style={{ inlineSize: "7.5rem" }}>
                <Select
                  id="pg-size"
                  size="sm"
                  aria-label="Sidebar size"
                  value={size}
                  onChange={(e) => setSize(e.target.value as AppShellSize)}
                >
                  <option value="lg">Big</option>
                  <option value="md">Medium</option>
                  <option value="sm">Small</option>
                </Select>
              </div>
            </div>
            <div className="ayy-spread">
              <Label htmlFor="pg-collapsed">Collapsed sidebar</Label>
              <Switch id="pg-collapsed" checked={collapsed} onCheckedChange={setCollapsed} />
            </div>
            <div className="ayy-spread">
              <Label htmlFor="pg-hover">Hover preview</Label>
              <Switch id="pg-hover" checked={hover} onCheckedChange={setHover} disabled={!collapsed} />
            </div>
            <div className="ayy-spread">
              <Label htmlFor="pg-grouped">Grouped nav</Label>
              <Switch id="pg-grouped" checked={grouped} onCheckedChange={setGrouped} />
            </div>
            <div className="ayy-spread">
              <Label htmlFor="pg-logotype">Logotype</Label>
              <Switch id="pg-logotype" checked={logotype} onCheckedChange={setLogotype} />
            </div>
            <div className="ayy-spread">
              <Label htmlFor="pg-resize">Resize handles</Label>
              <Switch id="pg-resize" checked={resizable} onCheckedChange={setResizable} />
            </div>
          </div>
        </div>
      );
    }
  }, [
    setControls,
    activeDevice,
    size,
    layout,
    collapsed,
    hover,
    showBar,
    showTabs,
    drawer,
    grouped,
    logotype,
    resizable,
    navSize,
    navCompact,
    navIconOnly,
  ]);

  return (
    <div className="ayy-stack" style={{ inlineSize: "100%", blockSize: "100%", "--ayy-gap": "var(--ayy-space-4)" } as CSSProperties}>
      {!setControls ? (
        <div className="ayy-grid" style={{ "--ayy-min": "12rem" } as CSSProperties}>
          <Field inline>
            <Label htmlFor="pg-device">Device</Label>
            <div style={{ inlineSize: "7.5rem" }}>
              <Select
                id="pg-device"
                size="sm"
                value={standaloneDevice}
                onChange={(e) => setStandaloneDevice(e.target.value as "desktop" | "tablet" | "mobile")}
              >
                <option value="desktop">Desktop</option>
                <option value="tablet">Tablet</option>
                <option value="mobile">Mobile</option>
              </Select>
            </div>
          </Field>
          {activeDevice === "mobile" ? (
            <>
              <Field inline>
                <Switch id="pg-bar" checked={showBar} onCheckedChange={setShowBar} />
                <Label htmlFor="pg-bar">Top bar</Label>
              </Field>
              <Field inline>
                <Switch id="pg-tabs" checked={showTabs} onCheckedChange={setShowTabs} />
                <Label htmlFor="pg-tabs">Bottom nav</Label>
              </Field>
              {showTabs ? (
                <>
                  <Field inline>
                    <Label htmlFor="pg-nav-size-inline">Nav size</Label>
                    <div style={{ inlineSize: "7.5rem" }}>
                      <Select
                        id="pg-nav-size-inline"
                        size="sm"
                        value={navSize}
                        onChange={(e) => setNavSize(e.target.value as BottomNavSize)}
                      >
                        <option value="lg">Big</option>
                        <option value="md">Medium</option>
                        <option value="sm">Small</option>
                      </Select>
                    </div>
                  </Field>
                  <Field inline>
                    <Switch id="pg-nav-compact-inline" checked={navCompact} onCheckedChange={setNavCompact} />
                    <Label htmlFor="pg-nav-compact-inline">Compact</Label>
                  </Field>
                  <Field inline>
                    <Switch id="pg-nav-icon-inline" checked={navIconOnly} onCheckedChange={setNavIconOnly} />
                    <Label htmlFor="pg-nav-icon-inline">Icon only</Label>
                  </Field>
                </>
              ) : null}
              <Field inline>
                <Switch id="pg-drawer" checked={drawer} onCheckedChange={setDrawer} />
                <Label htmlFor="pg-drawer">Drawer on phones</Label>
              </Field>
              <Field inline>
                <Switch id="pg-grouped" checked={grouped} onCheckedChange={setGrouped} />
                <Label htmlFor="pg-grouped">Grouped nav</Label>
              </Field>
            </>
          ) : (
            <>
              <Field inline>
                <Label htmlFor="pg-layout">Layout types</Label>
                <div style={{ inlineSize: "7.5rem" }}>
                  <Select id="pg-layout" size="sm" value={layout} onChange={(e) => setLayout(e.target.value as AppShellLayout)}>
                    {layoutOptions}
                  </Select>
                </div>
              </Field>
              <Field inline>
                <Label htmlFor="pg-size">Sidebar size</Label>
                <div style={{ inlineSize: "7.5rem" }}>
                  <Select
                    id="pg-size"
                    size="sm"
                    value={size}
                    onChange={(e) => setSize(e.target.value as AppShellSize)}
                  >
                    <option value="lg">Big</option>
                    <option value="md">Medium</option>
                    <option value="sm">Small</option>
                  </Select>
                </div>
              </Field>
              <Field inline>
                <Switch id="pg-collapsed" checked={collapsed} onCheckedChange={setCollapsed} />
                <Label htmlFor="pg-collapsed">Collapsed sidebar</Label>
              </Field>
              <Field inline>
                <Switch id="pg-hover" checked={hover} onCheckedChange={setHover} disabled={!collapsed} />
                <Label htmlFor="pg-hover">Hover preview</Label>
              </Field>
              <Field inline>
                <Switch id="pg-grouped" checked={grouped} onCheckedChange={setGrouped} />
                <Label htmlFor="pg-grouped">Grouped nav</Label>
              </Field>
              <Field inline>
                <Switch id="pg-logotype" checked={logotype} onCheckedChange={setLogotype} />
                <Label htmlFor="pg-logotype">Logotype</Label>
              </Field>
              <Field inline>
                <Switch id="pg-resize" checked={resizable} onCheckedChange={setResizable} />
                <Label htmlFor="pg-resize">Resize handles</Label>
              </Field>
            </>
          )}
        </div>
      ) : null}
      {/* The shell is 100dvh high. This box only stands in for the browser window; in your app, drop the wrapper and the blockSize on the shell. */}
      <div style={{ inlineSize: "100%", blockSize: "32rem", overflow: "hidden", border: "1px solid var(--ayy-color-line)", borderRadius: "var(--ayy-radius-xl)" }}>
        {/* Remount when the handles come and go: connectAppShell wires them once, so new ones need a fresh shell. */}
        <AppShell
          key={String(resizable)}
          size={size === "lg" ? undefined : size}
          layout={layout}
          collapsed={collapsed}
          onCollapseChange={setCollapsed}
          hoverPreview={hover}
          drawer={drawer}
          style={{ blockSize: "100%" }}
        >
          {showBar ? (
            <AppShellBar>
              <AppShellToggle />
              <AppShellBrand href="#dashboard">Northwind</AppShellBrand>
              <Button variant="ghost" size="icon" aria-label="Search">
                <Icon icon={Search01Icon} name="search" />
              </Button>
            </AppShellBar>
          ) : null}
          {/* Only the contained layout shows the rail. */}
          <AppShellRail>
            <AppShellBrand href="#home" aria-label="Northwind">
              <Icon icon={Layers01Icon} name="layers" />
            </AppShellBrand>
            <Tooltip side="end" content="Dashboard">
              <AppShellLink href="#dashboard" aria-current="true" aria-label="Dashboard">
                <Icon icon={DashboardSquare01Icon} name="layout-dashboard" />
              </AppShellLink>
            </Tooltip>
            <Tooltip side="end" content="Projects">
              <AppShellLink href="#projects" aria-label="Projects">
                <Icon icon={Folder01Icon} name="folder" />
              </AppShellLink>
            </Tooltip>
            <Tooltip side="end" content="Team">
              <AppShellLink href="#team" aria-label="Team">
                <Icon icon={UserGroupIcon} name="users-group" />
              </AppShellLink>
            </Tooltip>
            <AppShellFooter>
              <Tooltip side="end" content="Settings">
                <AppShellLink href="#settings" aria-label="Settings">
                  <Icon icon={Settings02Icon} name="cog" />
                </AppShellLink>
              </Tooltip>
            </AppShellFooter>
          </AppShellRail>
          <AppShellSidebar>
            <AppShellHead>
              {/* The logo: a mark, then a name (or a logotype that only shows while the sidebar is open). In the rail the mark stays and the pointer swaps it for the toggle. */}
              <AppShellBrand href="#home">
                <Icon icon={Layers01Icon} name="layers" />
                {logotype ? (
                  <span className="ayy-app-shell__logotype">northwind</span>
                ) : (
                  <span>{grouped ? "Northwind Docs" : "Northwind"}</span>
                )}
              </AppShellBrand>
              <AppShellToggle>
                <Icon icon={SidebarLeftIcon} name="panel-left" directional />
              </AppShellToggle>
            </AppShellHead>
            {grouped ? (
              <>
                <AppShellNav aria-label="Docs">
                  <AppShellLink href="#inbox" title="Inbox">
                    <Icon icon={InboxIcon} name="inbox" />
                    <span>Inbox</span>
                  </AppShellLink>
                  <AppShellLink href="#updates" title="Updates">
                    <Icon icon={Notification03Icon} name="bell-2" />
                    <span>Updates</span>
                  </AppShellLink>
                  <AppShellLink href="#calendar" title="Calendar">
                    <Icon icon={Calendar03Icon} name="calendar" />
                    <span>Calendar</span>
                  </AppShellLink>
                  <AppShellGroup label="Start">
                    <AppShellItem>
                      <AppShellLink href="#overview">Overview</AppShellLink>
                    </AppShellItem>
                    <AppShellItem>
                      <AppShellLink href="#get-started">Get started</AppShellLink>
                      <AppShellSublist aria-label="Get started sections">
                        <AppShellItem>
                          <AppShellLink sub href="#install">Install</AppShellLink>
                        </AppShellItem>
                        <AppShellItem>
                          <AppShellLink sub href="#first-screen">Build your first screen</AppShellLink>
                        </AppShellItem>
                      </AppShellSublist>
                    </AppShellItem>
                  </AppShellGroup>
                  <AppShellGroup label="Foundations">
                    <AppShellItem>
                      <AppShellCollapse label="Colors" open>
                        <AppShellItem>
                          <AppShellLink sub current href="#themes">Themes</AppShellLink>
                        </AppShellItem>
                        <AppShellItem>
                          <AppShellLink sub href="#surfaces">Surfaces</AppShellLink>
                        </AppShellItem>
                        <AppShellItem>
                          <AppShellLink sub href="#status">Status</AppShellLink>
                        </AppShellItem>
                      </AppShellCollapse>
                    </AppShellItem>
                    <AppShellItem>
                      <AppShellCollapse label="Typography">
                        <AppShellItem>
                          <AppShellLink sub href="#scale">Scale</AppShellLink>
                        </AppShellItem>
                        <AppShellItem>
                          <AppShellLink sub href="#fonts">Fonts</AppShellLink>
                        </AppShellItem>
                      </AppShellCollapse>
                    </AppShellItem>
                    <AppShellItem>
                      <AppShellLink href="#spacing">Spacing</AppShellLink>
                    </AppShellItem>
                  </AppShellGroup>
                </AppShellNav>
                <AppShellFooter>
                  <AppShellLink href="#settings" title="Settings">
                    <Icon icon={Settings02Icon} name="cog" />
                    <span>Settings</span>
                  </AppShellLink>
                </AppShellFooter>
              </>
            ) : (
              <>
                <AppShellNav aria-label="Pages">
                  <AppShellLink href="#dashboard" current title="Dashboard">
                    <Icon icon={DashboardSquare01Icon} name="layout-dashboard" />
                    <span>Dashboard</span>
                  </AppShellLink>
                  <AppShellLink href="#projects" title="Projects">
                    <Icon icon={Folder01Icon} name="folder" />
                    <span>Projects</span>
                  </AppShellLink>
                  <AppShellLink href="#team" title="Team">
                    <Icon icon={UserGroupIcon} name="users-group" />
                    <span>Team</span>
                  </AppShellLink>
                  <AppShellLink href="#invoices" title="Invoices">
                    <Icon icon={Invoice01Icon} name="receipt" />
                    <span>Invoices</span>
                  </AppShellLink>
                </AppShellNav>
                <AppShellFooter>
                  <AppShellLink href="#settings" title="Settings">
                    <Icon icon={Settings02Icon} name="cog" />
                    <span>Settings</span>
                  </AppShellLink>
                </AppShellFooter>
              </>
            )}
          </AppShellSidebar>
          {resizable ? <AppShellResize aria-label="Resize sidebar" /> : null}
          <AppShellMain>
            {drawer && !showBar && !showTabs ? (
              <div className="ayy-cluster">
                <AppShellToggle />
                <h2 className="ayy-h5">Today</h2>
              </div>
            ) : (
              <div className="ayy-stack" style={{ "--ayy-gap": "var(--ayy-space-4)" } as CSSProperties}>
                <h2 className="ayy-h3">Dashboard</h2>
                <p className="ayy-muted">What&apos;s moving across your projects this week.</p>
                <div className="ayy-grid" style={{ "--ayy-min": "9rem" } as CSSProperties}>
                  <Stat labelFirst label="Open projects" value="12" />
                  <Stat labelFirst label="Shipped this week" value="38" />
                  <Stat labelFirst label="Team members" value="9" />
                </div>
              </div>
            )}
          </AppShellMain>
          {showTabs ? (
            <BottomNav size={navSize} compact={navCompact} iconOnly={navIconOnly}>
              <BottomNavLink href="#dashboard" icon={<Icon icon={DashboardSquare01Icon} name="layout-dashboard" />} current>
                Dashboard
              </BottomNavLink>
              <BottomNavLink href="#projects" icon={<Icon icon={Folder01Icon} name="folder" />}>
                Projects
              </BottomNavLink>
              <BottomNavLink href="#team" icon={<Icon icon={UserGroupIcon} name="users-group" />}>
                Team
              </BottomNavLink>
              <BottomNavButton className="ayy-app-shell__toggle" icon={<Icon icon={MoreHorizontalIcon} name="ellipsis" />}>
                More
              </BottomNavButton>
            </BottomNav>
          ) : null}
        </AppShell>
      </div>
      <p className="ayy-muted">
        Narrow the window below 48rem for phones: the bar and the bottom nav appear, and the sidebar becomes a drawer.
        Without a bar or a bottom nav the sidebar is one sideways row, unless Drawer on phones makes it a drawer instead.
        Layout types change wide screens only.
      </p>
      <Dialog>
        <DialogTrigger variant="outline">
          <Icon icon={Settings01Icon} name="settings" />
          Settings
        </DialogTrigger>
        <DialogContent size="full" aria-labelledby="settings-title">
          {/* Props for the settings shell, beside the dialog's close button. */}
          <div
            style={{
              position: "absolute",
              zIndex: "calc(var(--ayy-z-sticky) + 1)",
              insetBlockStart: "var(--ayy-space-4)",
              insetInlineEnd: "calc(var(--ayy-space-4) + var(--ayy-size-control-sm) + var(--ayy-space-1))",
            }}
          >
            <Popover>
              <PopoverTrigger variant="ghost" size="icon-sm" aria-label="Props">
                <Icon icon={SlidersHorizontalIcon} name="sliders-horizontal" />
              </PopoverTrigger>
              <PopoverContent side="bottom" align="end" aria-label="Settings shell props">
                <div className="ayy-stack" style={{ inlineSize: "15rem" }}>
                  <div className="ayy-spread">
                    <Label htmlFor="st-size">Sidebar size</Label>
                    <div style={{ inlineSize: "7.5rem" }}>
                      <Select id="st-size" size="sm" value={settingsSize} onChange={(e) => setSettingsSize(e.target.value as AppShellSize)}>
                        <option value="lg">Big</option>
                        <option value="md">Medium</option>
                        <option value="sm">Small</option>
                      </Select>
                    </div>
                  </div>
                  <div className="ayy-spread">
                    <Label htmlFor="st-grouped">Grouped sections</Label>
                    <Switch id="st-grouped" checked={settingsGrouped} onCheckedChange={setSettingsGrouped} />
                  </div>
                  <div className="ayy-spread">
                    <Label htmlFor="st-fold">Collapsible sections</Label>
                    <Switch id="st-fold" checked={settingsFold} onCheckedChange={setSettingsFold} disabled={!settingsGrouped} />
                  </div>
                  <div className="ayy-spread">
                    <Label htmlFor="st-search">Search</Label>
                    <Switch id="st-search" checked={settingsSearch} onCheckedChange={setSettingsSearch} />
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
          <AppShell settings size={settingsSize}>
            <AppShellSidebar>
              <AppShellTitle id="settings-title">Settings</AppShellTitle>
              {settingsSearch ? (
                <SearchBar label="Search settings" placeholder="Search settings" value={settingsQuery} onValueChange={setSettingsQuery} />
              ) : null}
              {(() => {
                const query = settingsSearch ? settingsQuery.trim().toLowerCase() : "";
                const groups = SETTINGS_GROUPS.map((g) => ({ ...g, links: g.links.filter((l) => l.name.toLowerCase().includes(query)) })).filter((g) => g.links.length);
                const link = (l: (typeof SETTINGS_GROUPS)[number]["links"][number]) => (
                  <AppShellLink key={l.href} href={l.href} current={l.href === "#preferences"}>
                    <Icon icon={l.icon} name={l.iconName} />
                    {l.name}
                  </AppShellLink>
                );
                if (!groups.length) return <p className="ayy-muted ayy-small" style={{ paddingInline: "var(--ayy-space-3)" }}>No settings match “{settingsQuery}”.</p>;
                return (
                  <AppShellNav aria-label="Settings">
                    {settingsGrouped
                      ? groups.map((g) => (
                          <AppShellGroup key={g.label} label={g.label} collapsible={settingsFold}>
                            {g.links.map((l) => (
                              <AppShellItem key={l.href}>{link(l)}</AppShellItem>
                            ))}
                          </AppShellGroup>
                        ))
                      : groups.flatMap((g) => g.links).map(link)}
                  </AppShellNav>
                );
              })()}
            </AppShellSidebar>
            <AppShellMain as="div">
              <TopBar backHref="#settings" backLabel="Settings" title="Preferences" />
              <Settings title="Appearance">
                <SettingsRow label="Theme" htmlFor="pref-theme">
                  <Select id="pref-theme" defaultValue="system">
                    <option value="system">Match the system</option>
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                  </Select>
                </SettingsRow>
                <SettingsRow label="Larger controls" htmlFor="pref-touch" hint="Taller rows and buttons, easier to tap.">
                  <Switch id="pref-touch" aria-describedby="pref-touch-hint" />
                </SettingsRow>
              </Settings>
              <Settings title="General">
                <SettingsRow label="Open at login" htmlFor="pref-login" hint="Start in the menu bar when you sign in.">
                  <Switch id="pref-login" aria-describedby="pref-login-hint" defaultChecked />
                </SettingsRow>
                <SettingsRow label="Week starts on" htmlFor="pref-week">
                  <Select id="pref-week" defaultValue="1">
                    <option value="0">Sunday</option>
                    <option value="1">Monday</option>
                    <option value="6">Saturday</option>
                  </Select>
                </SettingsRow>
              </Settings>
            </AppShellMain>
          </AppShell>
        </DialogContent>
      </Dialog>
    </div>
  );
}
```

## App shell — Parts — every piece of the shell in one frame

HTML (also Vue/Svelte/Angular templates, server templates):

```html
<div style="inline-size:100%;block-size:38rem;overflow:hidden;border:1px solid var(--ayy-color-line);border-radius:var(--ayy-radius-xl)"><ayy-app-shell><div class="ayy-app-shell ayy-app-shell--md ayy-app-shell--hover-preview" style="block-size:100%;--ayy-detail-w:13rem"><header class="ayy-app-shell__bar"><button type="button" class="ayy-button ayy-button--ghost ayy-button--icon ayy-app-shell__toggle" aria-label="Menu" aria-expanded="false"><svg class="ayy-icon" data-ayy-icon="menu" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 5L20 5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M4 12L20 12" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M4 19L20 19" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path></svg></button><a class="ayy-app-shell__brand" href="#home">Northwind</a><span class="ayy-tooltip"><button type="button" class="ayy-button ayy-button--ghost ayy-button--icon" aria-label="Search" aria-describedby="_R_p_"><svg class="ayy-icon" data-ayy-icon="search" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M17 17L21 21" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19C15.4183 19 19 15.4183 19 11Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path></svg></button><span role="tooltip" id="_R_p_" class="ayy-tooltip__content" data-side="top">Search</span></span></header><aside class="ayy-app-shell__sidebar"><div class="ayy-app-shell__head"><a class="ayy-app-shell__brand" href="#home"><svg class="ayy-icon" data-ayy-icon="layers" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8.64298 3.14559L6.93816 3.93362C4.31272 5.14719 3 5.75397 3 6.75C3 7.74603 4.31272 8.35281 6.93817 9.56638L8.64298 10.3544C10.2952 11.1181 11.1214 11.5 12 11.5C12.8786 11.5 13.7048 11.1181 15.357 10.3544L17.0618 9.56638C19.6873 8.35281 21 7.74603 21 6.75C21 5.75397 19.6873 5.14719 17.0618 3.93362L15.357 3.14559C13.7048 2.38186 12.8786 2 12 2C11.1214 2 10.2952 2.38186 8.64298 3.14559Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M20.788 11.0972C20.9293 11.2959 21 11.5031 21 11.7309C21 12.7127 19.6873 13.3109 17.0618 14.5072L15.357 15.284C13.7048 16.0368 12.8786 16.4133 12 16.4133C11.1214 16.4133 10.2952 16.0368 8.64298 15.284L6.93817 14.5072C4.31272 13.3109 3 12.7127 3 11.7309C3 11.5031 3.07067 11.2959 3.212 11.0972" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M20.3767 16.2661C20.7922 16.5971 21 16.927 21 17.3176C21 18.2995 19.6873 18.8976 17.0618 20.0939L15.357 20.8707C13.7048 21.6236 12.8786 22 12 22C11.1214 22 10.2952 21.6236 8.64298 20.8707L6.93817 20.0939C4.31272 18.8976 3 18.2995 3 17.3176C3 16.927 3.20778 16.5971 3.62334 16.2661" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path></svg><span class="ayy-app-shell__logotype">northwind</span></a><span class="ayy-tooltip"><button type="button" class="ayy-button ayy-button--ghost ayy-button--icon ayy-app-shell__toggle" aria-label="Collapse sidebar" aria-expanded="true" aria-describedby="_R_2a_" data-ayy-label-expanded="Collapse sidebar" data-ayy-label-collapsed="Expand sidebar"><svg class="ayy-icon ayy-icon--directional" data-ayy-icon="panel-left" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 12C2 8.31087 2 6.4663 2.81382 5.15877C3.1149 4.67502 3.48891 4.25427 3.91891 3.91554C5.08116 3 6.72077 3 10 3H14C17.2792 3 18.9188 3 20.0811 3.91554C20.5111 4.25427 20.8851 4.67502 21.1862 5.15877C22 6.4663 22 8.31087 22 12C22 15.6891 22 17.5337 21.1862 18.8412C20.8851 19.325 20.5111 19.7457 20.0811 20.0845C18.9188 21 17.2792 21 14 21H10C6.72077 21 5.08116 21 3.91891 20.0845C3.48891 19.7457 3.1149 19.325 2.81382 18.8412C2 17.5337 2 15.6891 2 12Z" stroke="currentColor" stroke-width="1.5"></path><path d="M9.5 3L9.5 21" stroke="currentColor" stroke-linejoin="round" stroke-width="1.5"></path><path d="M5 7H6M5 10H6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path></svg></button><span role="tooltip" id="_R_2a_" class="ayy-tooltip__content" data-side="bottom" data-ayy-label-expanded="Collapse" data-ayy-label-collapsed="Expand">Collapse</span></span></div><nav class="ayy-app-shell__nav" aria-label="Workspace"><div class="ayy-app-shell__group"><p class="ayy-app-shell__group-label" id="_R_1i_">Workspace</p><ul class="ayy-app-shell__list" aria-labelledby="_R_1i_"><li><a class="ayy-app-shell__link ayy-app-shell__link--action" href="#new"><svg class="ayy-icon" data-ayy-icon="add" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12.001 5.00003V19.002" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path><path d="M19.002 12.002L4.99998 12.002" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path></svg><span>New</span></a></li><li class="ayy-app-shell__row"><a class="ayy-app-shell__link" href="#projects"><svg class="ayy-icon" data-ayy-icon="folder" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 7H16.75C18.8567 7 19.91 7 20.6667 7.50559C20.9943 7.72447 21.2755 8.00572 21.4944 8.33329C22 9.08996 22 10.1433 22 12.25C22 15.7612 22 17.5167 21.1573 18.7779C20.7926 19.3238 20.3238 19.7926 19.7779 20.1573C18.5167 21 16.7612 21 13.25 21H12C7.28595 21 4.92893 21 3.46447 19.5355C2 18.0711 2 15.714 2 11V7.94427C2 6.1278 2 5.21956 2.38032 4.53806C2.65142 4.05227 3.05227 3.65142 3.53806 3.38032C4.21956 3 5.1278 3 6.94427 3C8.10802 3 8.6899 3 9.19926 3.19101C10.3622 3.62712 10.8418 4.68358 11.3666 5.73313L12 7" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"></path></svg><span>Projects</span><span class="ayy-badge ayy-badge--muted">Beta</span></a><ayy-menu><button type="button" class="ayy-app-shell__more" aria-label="Project options" popovertarget="parts-project-menu" aria-haspopup="menu"><svg class="ayy-icon" data-ayy-icon="ellipsis" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6.00449 12.5V12M18.0045 12.5V12M12.0045 12.5V12M7.00449 12.5C7.00449 11.9477 6.55677 11.5 6.00449 11.5C5.4522 11.5 5.00449 11.9477 5.00449 12.5C5.00449 13.0523 5.4522 13.5 6.00449 13.5C6.55677 13.5 7.00449 13.0523 7.00449 12.5ZM19.0045 12.5C19.0045 11.9477 18.5568 11.5 18.0045 11.5C17.4522 11.5 17.0045 11.9477 17.0045 12.5C17.0045 13.0523 17.4522 13.5 18.0045 13.5C18.5568 13.5 19.0045 13.0523 19.0045 12.5ZM13.0045 12.5C13.0045 11.9477 12.5568 11.5 12.0045 11.5C11.4522 11.5 11.0045 11.9477 11.0045 12.5C11.0045 13.0523 11.4522 13.5 12.0045 13.5C12.5568 13.5 13.0045 13.0523 13.0045 12.5Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path></svg></button><div class="ayy-menu" id="parts-project-menu" popover role="menu"><button type="button" role="menuitem" tabindex="-1" class="ayy-menu__item">New project</button><button type="button" role="menuitem" tabindex="-1" class="ayy-menu__item">Project settings</button><div role="separator" class="ayy-menu__separator"></div><button type="button" role="menuitem" tabindex="-1" class="ayy-menu__item ayy-menu__item--destructive">Archive project</button></div></ayy-menu></li><li><a class="ayy-app-shell__link" aria-current="page" href="#artifacts"><svg class="ayy-icon" data-ayy-icon="chart-scatter" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 21H10C6.70017 21 5.05025 21 4.02513 19.9749C3 18.9497 3 17.2998 3 14V3" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"></path><circle cx="8" cy="8" r="2" stroke="currentColor" stroke-width="1.5"></circle><circle cx="11.5" cy="15.5" r="2.5" stroke="currentColor" stroke-width="1.5"></circle><circle cx="17.5" cy="7.5" r="3.5" stroke="currentColor" stroke-width="1.5"></circle></svg><span>Artifacts</span></a><ul class="ayy-app-shell__sublist" aria-label="Artifact views"><li><a class="ayy-app-shell__link ayy-app-shell__link--sub" href="#recent">Recent</a></li><li><a class="ayy-app-shell__link ayy-app-shell__link--sub" href="#shared">Shared</a></li></ul></li></ul></div><details class="ayy-app-shell__group ayy-app-shell__group--collapsible" open=""><summary class="ayy-app-shell__group-label" id="_R_2i_">Foundations</summary><ul class="ayy-app-shell__list" aria-labelledby="_R_2i_"><li><details class="ayy-app-shell__collapse"><summary class="ayy-app-shell__link">Colors</summary><ul class="ayy-app-shell__sublist"><li><a class="ayy-app-shell__link ayy-app-shell__link--sub" href="#themes">Themes</a></li><li><a class="ayy-app-shell__link ayy-app-shell__link--sub" href="#surfaces">Surfaces</a></li></ul></details></li><li><a class="ayy-app-shell__link" href="#spacing">Spacing</a></li></ul></details></nav><div class="ayy-app-shell__footer"><a class="ayy-app-shell__link" href="#settings" title="Settings"><svg class="ayy-icon" data-ayy-icon="cog" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15.5 12C15.5 13.933 13.933 15.5 12 15.5C10.067 15.5 8.5 13.933 8.5 12C8.5 10.067 10.067 8.5 12 8.5C13.933 8.5 15.5 10.067 15.5 12Z" stroke="currentColor" stroke-width="1.5"></path><path d="M21.011 14.0965C21.5329 13.9558 21.7939 13.8854 21.8969 13.7508C22 13.6163 22 13.3998 22 12.9669V11.0332C22 10.6003 22 10.3838 21.8969 10.2493C21.7938 10.1147 21.5329 10.0443 21.011 9.90358C19.0606 9.37759 17.8399 7.33851 18.3433 5.40087C18.4817 4.86799 18.5509 4.60156 18.4848 4.44529C18.4187 4.28902 18.2291 4.18134 17.8497 3.96596L16.125 2.98673C15.7528 2.77539 15.5667 2.66972 15.3997 2.69222C15.2326 2.71472 15.0442 2.90273 14.6672 3.27873C13.208 4.73448 10.7936 4.73442 9.33434 3.27864C8.95743 2.90263 8.76898 2.71463 8.60193 2.69212C8.43489 2.66962 8.24877 2.77529 7.87653 2.98663L6.15184 3.96587C5.77253 4.18123 5.58287 4.28891 5.51678 4.44515C5.45068 4.6014 5.51987 4.86787 5.65825 5.4008C6.16137 7.3385 4.93972 9.37763 2.98902 9.9036C2.46712 10.0443 2.20617 10.1147 2.10308 10.2492C2 10.3838 2 10.6003 2 11.0332V12.9669C2 13.3998 2 13.6163 2.10308 13.7508C2.20615 13.8854 2.46711 13.9558 2.98902 14.0965C4.9394 14.6225 6.16008 16.6616 5.65672 18.5992C5.51829 19.1321 5.44907 19.3985 5.51516 19.5548C5.58126 19.7111 5.77092 19.8188 6.15025 20.0341L7.87495 21.0134C8.24721 21.2247 8.43334 21.3304 8.6004 21.3079C8.76746 21.2854 8.95588 21.0973 9.33271 20.7213C10.7927 19.2644 13.2088 19.2643 14.6689 20.7212C15.0457 21.0973 15.2341 21.2853 15.4012 21.3078C15.5682 21.3303 15.7544 21.2246 16.1266 21.0133L17.8513 20.034C18.2307 19.8187 18.4204 19.711 18.4864 19.5547C18.5525 19.3984 18.4833 19.132 18.3448 18.5991C17.8412 16.6616 19.0609 14.6226 21.011 14.0965Z" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"></path></svg><span>Settings</span></a></div></aside><div role="separator" aria-orientation="vertical" tabindex="0" aria-label="Resize sidebar" class="ayy-app-shell__resize"></div><main class="ayy-app-shell__main"><h2 class="ayy-h5">Artifacts</h2></main><aside class="ayy-app-shell__detail"><h2 class="ayy-h5">Q3 report</h2><p class="ayy-muted">Picked in main.</p></aside></div></ayy-app-shell></div>
```

React:

```tsx
import type { CSSProperties } from "react";
import {
  Add01Icon,
  ChartBubble01Icon,
  Folder01Icon,
  Layers01Icon,
  MoreHorizontalIcon,
  Search01Icon,
  Settings02Icon,
  SidebarLeftIcon,
} from "@hugeicons/core-free-icons";
import {
  AppShell,
  AppShellBar,
  AppShellBrand,
  AppShellCollapse,
  AppShellDetail,
  AppShellFooter,
  AppShellGroup,
  AppShellHead,
  AppShellItem,
  AppShellLink,
  AppShellMain,
  AppShellMore,
  AppShellNav,
  AppShellResize,
  AppShellSidebar,
  AppShellSublist,
  AppShellToggle,
  Badge,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Icon,
} from "@danitesler/ayywi/react";

/**
 * Every piece of the shell in one frame. Sidebar: Head (Brand with a Logotype, and the Toggle), Nav, two Groups with a Section title,
 * Items, Links (one an Action, one current, one with a Badge and a trailing More menu), a Sublist of Sub items, a Collapse, and the
 * Footer. Beside it: Resize, Main and Detail. The phone-only Bar shows below 48rem (switch the preview to Mobile). Title and Back
 * belong to settings mode.
 */
export default function Example() {
  return (
    <div style={{ inlineSize: "100%", blockSize: "38rem", overflow: "hidden", border: "1px solid var(--ayy-color-line)", borderRadius: "var(--ayy-radius-xl)" }}>
      <AppShell size="md" style={{ blockSize: "100%", "--ayy-detail-w": "13rem" } as CSSProperties}>
        <AppShellBar>
          <AppShellToggle />
          <AppShellBrand href="#home">Northwind</AppShellBrand>
          <Button variant="ghost" size="icon" aria-label="Search">
            <Icon icon={Search01Icon} name="search" />
          </Button>
        </AppShellBar>
        <AppShellSidebar>
          <AppShellHead>
            <AppShellBrand href="#home">
              <Icon icon={Layers01Icon} name="layers" />
              <span className="ayy-app-shell__logotype">northwind</span>
            </AppShellBrand>
            <AppShellToggle>
              <Icon icon={SidebarLeftIcon} name="panel-left" className="ayy-icon--directional" />
            </AppShellToggle>
          </AppShellHead>
          <AppShellNav aria-label="Workspace">
            <AppShellGroup label="Workspace">
              <AppShellItem>
                <AppShellLink className="ayy-app-shell__link--action" href="#new">
                  <Icon icon={Add01Icon} name="add" />
                  <span>New</span>
                </AppShellLink>
              </AppShellItem>
              <AppShellItem className="ayy-app-shell__row">
                <AppShellLink href="#projects">
                  <Icon icon={Folder01Icon} name="folder" />
                  <span>Projects</span>
                  <Badge variant="muted">Beta</Badge>
                </AppShellLink>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <AppShellMore aria-label="Project options">
                      <Icon icon={MoreHorizontalIcon} name="ellipsis" />
                    </AppShellMore>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem>New project</DropdownMenuItem>
                    <DropdownMenuItem>Project settings</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem destructive>Archive project</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </AppShellItem>
              <AppShellItem>
                <AppShellLink current href="#artifacts">
                  <Icon icon={ChartBubble01Icon} name="chart-scatter" />
                  <span>Artifacts</span>
                </AppShellLink>
                <AppShellSublist aria-label="Artifact views">
                  <AppShellItem>
                    <AppShellLink sub href="#recent">Recent</AppShellLink>
                  </AppShellItem>
                  <AppShellItem>
                    <AppShellLink sub href="#shared">Shared</AppShellLink>
                  </AppShellItem>
                </AppShellSublist>
              </AppShellItem>
            </AppShellGroup>
            <AppShellGroup label="Foundations" collapsible>
              <AppShellItem>
                <AppShellCollapse label="Colors">
                  <AppShellItem>
                    <AppShellLink sub href="#themes">Themes</AppShellLink>
                  </AppShellItem>
                  <AppShellItem>
                    <AppShellLink sub href="#surfaces">Surfaces</AppShellLink>
                  </AppShellItem>
                </AppShellCollapse>
              </AppShellItem>
              <AppShellItem>
                <AppShellLink href="#spacing">Spacing</AppShellLink>
              </AppShellItem>
            </AppShellGroup>
          </AppShellNav>
          <AppShellFooter>
            <AppShellLink href="#settings" title="Settings">
              <Icon icon={Settings02Icon} name="cog" />
              <span>Settings</span>
            </AppShellLink>
          </AppShellFooter>
        </AppShellSidebar>
        <AppShellResize aria-label="Resize sidebar" />
        <AppShellMain>
          <h2 className="ayy-h5">Artifacts</h2>
        </AppShellMain>
        <AppShellDetail>
          <h2 className="ayy-h5">Q3 report</h2>
          <p className="ayy-muted">Picked in main.</p>
        </AppShellDetail>
      </AppShell>
    </div>
  );
}
```

---
Part of @danitesler/ayywi 0.2.1: load `dist/ayywi.min.css` (and `dist/elements.global.js` for the <ayy-*> elements). The rules every screen follows: [llms-full.txt#rules](../llms-full.txt#rules). Every component: [llms.txt](../llms.txt).
