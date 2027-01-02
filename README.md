# Stream Badges

An add-on for Realfin, the Jellyfin client for Android TV. It gives a skin picture badges for each version of a film or episode: 4K, HDR, Atmos, 5.1, languages and more.

By DanaramaPyjama.

The add-on only supplies the pictures, so it needs a skin that shows them. [Skimpy Pyjamas](https://github.com/DanaramaPyjama/skimpy-pyjamas) does, on Choose a Version and in the player's versions list.

## Setting it up

1. **Add it.** Settings > Add-ons > Get More Add-ons > Add from a Link, and type `DanaramaPyjama/stream-badges`. Then turn it on in Settings > Add-ons.
2. **Use an AIOStreams formatter with markers.** Skimpy Pyjamas works out which badges to show from hidden markers in each stream's text. kingsizew has [ready-made formatters](https://github.com/kingsizew/badges#formatters) with them in, and a template for adding them to your own.

Without the markers, you'll see few badges or none.

## Choosing a badge pack

Open the add-on's page to see the badges it loaded. To change them, put another address in **Badge pack address**, in the add-on's settings.

It starts with kingsizew's white pack, which suits Skimpy Pyjamas best, as the skin draws its own white outline round each badge. These work too:

| Style | Address |
| --- | --- |
| White | `https://raw.githubusercontent.com/kingsizew/badges/main/white_badges_v2.json` |
| Mono white | `https://raw.githubusercontent.com/kingsizew/badges/main/mono_white_badges_v2.json` |
| Default coloured | `https://raw.githubusercontent.com/kingsizew/badges/main/badge_v2.json` |
| Tinted | `https://raw.githubusercontent.com/kingsizew/badges/main/tinted_badges_v2.json` |
| Coloured outline | `https://raw.githubusercontent.com/kingsizew/badges/main/colored_outline_badges_v2.json` |
| Solid | `https://raw.githubusercontent.com/kingsizew/badges/main/solid_badges_v2.json` |
| Black | `https://raw.githubusercontent.com/kingsizew/badges/main/black_badges_v2.json` |

Use the ones ending in `_v2`. The others have no language or subtitle badges.

---

# For skin makers

The add-on's ID is `badges`. Each badge is a picture's address, or empty if the pack doesn't have it:

```xml
<texture>$INFO[Addon.Info(badges.r2160)]</texture>
```

Your skin decides when to show each one. `streams.includes.xml` in Skimpy Pyjamas has all of them, with the marker each one looks for. If the address is empty, it draws a plain text badge instead, so the skin still works without the add-on.

| Kind | Names |
| --- | --- |
| Resolution | `r2160`, `r1440`, `r1080`, `r720`, `r576`, `r480`, `r360`, `r240`, `r144` |
| Quality | `qremux`, `qbluray`, `qwebdl`, `qwebrip`, `qhdrip`, `qhchdrip`, `qdvdrip`, `qhdtv`, `qscr`, `qcam`, `qtc`, `qts` |
| Picture | `vhdr`, `vhlg`, `v10bit`, `vsdr`, `vai` |
| Audio | `aatmos`, `atruehd`, `addp`, `add`, `aflac`, `aopus`, `aaac` |
| Channels | `c71`, `c61`, `c51`, `c20` |
| Language | `l` and its code, such as `len` or `lja`. Latino is `lesmx`, and Brazilian Portuguese is `lptbr` |
| Subtitles | `s` and its code, such as `sen` or `sja` |
| Other | `seadex` |

`Addon.Info(badges.status)` says how many were loaded, or what went wrong. The full list is at the top of `main.js`.

---

## Credits

Thanks to Doc, who makes Realfin, Viren, who makes [AIOStreams](https://github.com/Viren070/AIOStreams), and Din (Cedya), who makes [AIOMetadata](https://github.com/cedya77/aiometadata).

The badges are [kingsizew's](https://github.com/kingsizew/badges). None are copied here: the add-on loads them from that repo.
