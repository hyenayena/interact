---
name: interact
description: Show the user a graph (nodes and edges) as a page in their browser, and let them edit it and send back the changes, with the interact console command. Use for dependencies, architecture, flows or relations that are hard to read as text, or when the user should rearrange connections themselves.
commands: interact
---

# Graph pages

`interact graph new` (console tool `mcp__yena__run_command`) makes a page and prints its address. Give the user the
address as printed: it signs the browser in, and works once and for a few minutes.

```
interact graph new '{"title": "Modules", "nodes": [{"id": "chat", "label": "Chat", "color": "green"}, {"id": "core"}], "edges": [{"from": "chat", "to": "core", "kind": "directed"}]}'
```

- The JSON is one word in single quotes. A bigger graph goes into a file in the temp dir or an isolated project:
  `interact graph new --file <absolute path>` (one of the two, not both).
- `nodes`: `id` (1 to 64 letters, digits, `_ . : -`), `label`, `color`. The colour names are in `help interact graph new`;
  `#rrggbb` works too. A node grows with its number of edges; there is no size.
- `edges`: `from`, `to`, `kind`: `plain` (default), `directed` or `bidirectional`. One edge per pair of nodes.
- At most 500 nodes, 2000 edges and 256 KiB; past about 50 nodes, group them instead.

## Letting the user edit
`--interactive` lets them add, remove and change edges, recolour nodes and press Done. They cannot add or rename nodes.
- In a chat on an API key the result comes to the chat as a message. Otherwise ask the user to say when they are done, then
  run `interact graph get <id>`: it lists what was added, removed, changed and restyled (`--json` for all of it).
- What the user changed is their answer; repeat it back before you act on something big.

`interact graph list` shows the earlier graphs; the newest 100 are kept. If the address has expired, `web link
/interact/graph/<id>` makes a fresh one. For a chart, a table or a picture this is not the tool.
