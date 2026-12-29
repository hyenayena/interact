# interact

Web pages the assistant makes for you. The first kind is a graph: nodes and edges drawn in your browser, optionally editable, with a Done button that tells the open chat what you changed.

| | |
|---|---|
| Category | `io` |
| Commands | `interact` |
| Skill | [skills/interact/SKILL.md](skills/interact/SKILL.md), how an assistant uses it |
| Depends on | `web` (the pages), `chat` (`postToChat`, the result message), `core` (the text kit for command output) |
| Data | `<YENA_DATA>/interact/graphs/` |
| Environment | none; the web address and port come from `web` |

## Commands

All of them are `safe` for the assistant. `help interact` shows the usage, the JSON schema, the colours and the limits.

| Command | What it does |
|---|---|
| `interact graph new` | Makes a graph page from JSON (inline or `--file`) and prints its address; `--interactive` lets you edit the edges and node colors |
| `interact graph get` | Shows a graph, the edges and node colors you changed and, with `--json`, the stored record |
| `interact graph list` | Lists the latest graphs |

### Graph JSON

```
{"title"?, "nodes": [{"id", "label"?, "color"?}], "edges"?: [{"from", "to", "kind"?}]}
```

- **Limits:** 500 nodes, 2000 edges, 256 KiB of input, one edge per pair of nodes.
- **`id`:** 1 to 64 characters of letters, digits and `_ . : -`.
- **`kind`:** `plain`, `directed` or `bidirectional`.
- **Size:** there is no size key; a node is drawn larger the more edges it has.
- **Input:** pass the JSON as one quoted word, or write a file under `/tmp` or `/workplace` and use `--file`. Give one of them, not both.

## The page

`graph new` prints the address, `<web address>/interact/graph/<id>`. The web server runs while the yena app is open.

| To do this | Do that |
|---|---|
| Move a node | Drag it |
| Pan, zoom | Drag empty space, scroll |
| Join two nodes | Connect, or Shift+drag |
| Remove an edge | Click it and press Delete |
| Pick the edge kind | Keys 1, 2, 3 |
| Change a node's color | Click the node (a palette; a custom color is shown as its hex) |
| Finish | Done |

Everything from "Join two nodes" down works only in an interactive graph. Changes are saved half a second after you make them.

**Done** sends a summary to the open chat as a message from this module: the added, removed and changed edges and the recolored nodes (labels and sizes cannot be changed). The chat accepts it only when it runs on an API key. Otherwise, or when no chat is open, the page says so and `interact graph get <id>` shows the result.

## Data

`<YENA_DATA>/interact/graphs/<id>.json` (folder 0700, files 0600) holds the nodes with their current color, the first colors, the first edges, the current edges and the state.

- The record is version 2. Version 1 files are still read; sizes stored by older versions are dropped.
- The newest 100 graphs are kept; older ones are removed when a new one is made.

## Limits and known risks

- The graph id (96 random bits) is the only protection of a page until access protection exists (SEC-15): anyone who reaches the web port and knows the id can open or edit that graph.
- Page requests that change data must be `application/json`, which a browser sends cross-origin only after a preflight that web refuses.
- Text from the graph (labels, titles) is drawn on a canvas and never inserted as HTML; control and bidirectional characters are refused.
- The page uses only same-origin scripts and styles (web's Content-Security-Policy forbids inline scripts).

## Development

`dev check interact`, run inside the yena tree (`tsc` and `tsx` come from `/app/node_modules`).
