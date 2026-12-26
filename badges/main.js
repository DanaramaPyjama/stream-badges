// Stream Badges: reads a Fusion badge pack and gives each picture's address to the skin.
// name in the skin: [name in the pack, group in the pack]
const BADGES = {"seadex": ["SEADEX", "gst"],
  "r2160": ["4K", "gr"],
  "r1440": ["1440p", "gr"],
  "r1080": ["1080p", "gr"],
  "r720": ["720p", "gr"],
  "r576": ["576p", "gr"],
  "r480": ["480p", "gr"],
  "r360": ["360p", "gr"],
  "r240": ["240p", "gr"],
  "r144": ["144p", "gr"],
  "qremux": ["Remux", "gq"],
  "qbluray": ["BluRay", "gq"],
  "qwebdl": ["WEB-DL", "gq"],
  "qwebrip": ["WEBRip", "gq"],
  "qhdrip": ["HDRip", "gq"],
  "qhchdrip": ["HC HDRip", "gq"],
  "qdvdrip": ["DVDRip", "gq"],
  "qhdtv": ["HDTV", "gq"],
  "qscr": ["SCR", "gq"],
  "qcam": ["CAM", "gq"],
  "qtc": ["TC", "gq"],
  "qts": ["TS", "gq"],
  "vhdr": ["HDR", "gv"],
  "vhlg": ["HLG", "gv"],
  "v10bit": ["10bit", "gv"],
  "vsdr": ["SDR", "gv"],
  "vai": ["AI", "gv"],
  "aatmos": ["Atmos", "ga"],
  "atruehd": ["TrueHD", "ga"],
  "addp": ["DD+", "ga"],
  "add": ["DD", "ga"],
  "aflac": ["FLAC", "ga"],
  "aopus": ["OPUS", "ga"],
  "aaac": ["AAC", "ga"],
  "c71": ["7.1", "gc"],
  "c61": ["6.1", "gc"],
  "c51": ["5.1", "gc"],
  "c20": ["2.0", "gc"],
  "len": ["English", "glang"],
  "lja": ["Japanese", "glang"],
  "lko": ["Korean", "glang"],
  "lzh": ["Chinese", "glang"],
  "les": ["Spanish", "glang"],
  "lesmx": ["Latino", "glang"],
  "lfr": ["French", "glang"],
  "lde": ["German", "glang"],
  "lit": ["Italian", "glang"],
  "lpt": ["Portuguese", "glang"],
  "lptbr": ["Portuguese (Brazil)", "glang"],
  "lru": ["Russian", "glang"],
  "lhi": ["Hindi", "glang"],
  "lar": ["Arabic", "glang"],
  "lpl": ["Polish", "glang"],
  "lnl": ["Dutch", "glang"],
  "ltr": ["Turkish", "glang"],
  "lsv": ["Swedish", "glang"],
  "lda": ["Danish", "glang"],
  "lno": ["Norwegian", "glang"],
  "lfi": ["Finnish", "glang"],
  "sen": ["English Subtitles", "gsub"],
  "sja": ["Japanese Subtitles", "gsub"],
  "sko": ["Korean Subtitles", "gsub"],
  "szh": ["Chinese Subtitles", "gsub"],
  "ses": ["Spanish Subtitles", "gsub"],
  "sesmx": ["Latino Subtitles", "gsub"],
  "sfr": ["French Subtitles", "gsub"],
  "sde": ["German Subtitles", "gsub"],
  "sit": ["Italian Subtitles", "gsub"],
  "spt": ["Portuguese Subtitles", "gsub"],
  "sptbr": ["Portuguese (Brazil) Subtitles", "gsub"],
  "sru": ["Russian Subtitles", "gsub"],
  "shi": ["Hindi Subtitles", "gsub"],
  "sar": ["Arabic Subtitles", "gsub"],
  "spl": ["Polish Subtitles", "gsub"],
  "snl": ["Dutch Subtitles", "gsub"],
  "str": ["Turkish Subtitles", "gsub"],
  "ssv": ["Swedish Subtitles", "gsub"],
  "sda": ["Danish Subtitles", "gsub"],
  "sno": ["Norwegian Subtitles", "gsub"],
  "sfi": ["Finnish Subtitles", "gsub"]};
const DEFAULT = "https://raw.githubusercontent.com/kingsizew/badges/main/white_badges_v2.json";
let found = [];

async function load() {
  const address = String(app.settings.get("pack") || "").trim() || DEFAULT;
  try {
    const pack = await (await fetch(address)).json();
    const byName = {};
    for (const f of pack.filters || []) if (f.isEnabled !== false && f.imageURL) byName[f.groupId + "|" + f.name] = f.imageURL;
    found = [];
    for (const key of Object.keys(BADGES)) {
      const [name, group] = BADGES[key], url = byName[group + "|" + name] || "";
      app.set(key, url);
      if (url) found.push({ id: key, title: name, thumb: url });
    }
    app.set("status", found.length + " badges loaded");
    if (!found.length) app.toast("That badge pack has none of the badges this skin knows");
  } catch (x) {
    app.set("status", "Couldn't load the badge pack: " + ((x && x.message) || x));
    app.toast("Couldn't load the badge pack");
  }
  app.refresh("preview");
}
app.list("preview", () => found, { style: "landscape" });
app.on("setting", load);
load();
