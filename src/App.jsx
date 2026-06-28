import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const baseTheme = {
  bg: "#ffffff",
  text: "#171714",
};

const albums = [
  {
    title: "「無題」",
    artist: "nakanoise",
    year: "2017",
    cover: "/covers/「無題」.jpg",
    color: "#a1a1a2",
    description: "Filed under Shoegaze, Noise Pop.",
  },
  {
    title: "American Football",
    artist: "American Football",
    year: "1999",
    cover: "/covers/American Football.jpg",
    color: "#4d582f",
    description: "Filed under Midwest Emo, Post-Rock, Math Rock.",
  },
  {
    title: "Ants From Up There",
    artist: "Black Country, New Road",
    year: "2022",
    cover: "/covers/Ants From Up There.jpg",
    color: "#996735",
    description: "Filed under Art Rock, Post-Rock, Indie Rock.",
  },
  {
    title: "Cartooom!",
    artist: "Plus-Tech Squeeze Box",
    year: "2004",
    cover: "/covers/Cartooom!.jpg",
    color: "#dfe756",
    description: "Filed under Shibuya-kei, Picopop, Plunderphonics, J-Pop.",
  },
  {
    title: "Deemo Official Soundtrack Vol.1",
    artist: "Various Artists / Rayark Games",
    year: "2014",
    cover: "/covers/Deemo Official Soundtrack Vol.1.jpg",
    color: "#cc9a28",
    description: "Filed under Piano, Contemporary Classical.",
  },
  {
    title: "Fantasma",
    artist: "Cornelius",
    year: "1997",
    cover: "/covers/Fantasma.jpg",
    color: "#f48320",
    description: "Filed under Shibuya-kei, Art Pop, Neo-Psychedelia.",
  },
  {
    title: "FLCL Original Sound Track NO.1 Addict",
    artist: "The Pillows & 光宗信吉",
    year: "2000",
    cover: "/covers/FLCL Original Sound Track NO.1 Addict.jpg",
    color: "#989897",
    description: "Filed under Alternative Rock, Power Pop, J-Rock, Soundtrack, Anison.",
  },
  {
    title: "For Long Tomorrow",
    artist: "toe",
    year: "2009",
    cover: "/covers/For Long Tomorrow.jpg",
    color: "#282518",
    description: "Filed under Math Rock, Post-Rock, Alternative Rock.",
  },
  {
    title: "Freak Smile",
    artist: "SPANK HAPPY",
    year: "1995",
    cover: "/covers/Freak Smile.jpg",
    color: "#caa99d",
    description: "Filed under Shibuya-kei, Jazz Pop, Art Pop, Synth-pop.",
  },
  {
    title: "Golden Picnics",
    artist: "Yoninbayashi / 四人囃子",
    year: "1976",
    cover: "/covers/Golden Picnics.jpg",
    color: "#629ca7",
    description: "Filed under Progressive Rock, Art Rock, Psychedelic Rock.",
  },
  {
    title: "Graduation",
    artist: "Kanye West",
    year: "2007",
    cover: "/covers/Graduation.jpg",
    color: "#a55492",
    description: "Filed under Hip Hop, Electropop, Conscious Hip Hop.",
  },
  {
    title: "Hounds of Love",
    artist: "Kate Bush",
    year: "1985",
    cover: "/covers/Hounds of Love.jpg",
    color: "#976da6",
    description: "Filed under Art Pop, Progressive Pop, Art Rock, New Wave.",
  },
  {
    title: "Just Got Back From the Discomfort—We're Alright",
    artist: "The Brave Little Abacus",
    year: "2010",
    cover: "/covers/Just Got Back From the Discomfort—We're Alright.jpg",
    color: "#232521",
    description: "Filed under Midwest Emo, Math Rock, Indie Rock, Emo.",
  },
  {
    title: "loveless",
    artist: "My Bloody Valentine",
    year: "1991",
    cover: "/covers/loveless.jpg",
    color: "#c5388f",
    description: "Filed under Shoegaze, Noise Pop, Dream Pop.",
  },
  {
    title: "Mikgazer Vol. 1",
    artist: "Various Artists",
    year: "2012",
    cover: "/covers/Mikgazer Vol. 1.jpg",
    color: "#a7d4e9",
    description: "Filed under Shoegaze, Vocaloid, Noise Pop, Dream Pop.",
  },
  {
    title: "NEXT EPISODE: Lord Smart Vs. Dr Jin",
    artist: "Lava|Ox|Sea",
    year: "2009",
    cover: "/covers/NEXT EPISODE LORD. SMART VS DR. JIN.jpg",
    color: "#e6011b",
    description: "Filed under Post-Rock, Shoegaze, Experimental Rock, Indie Rock.",
  },
  {
    title: "School Girl Distortional Addict",
    artist: "Number Girl",
    year: "1999",
    cover: "/covers/School Girl Distortional Addict.jpg",
    color: "#ecd4b0",
    description: "Filed under Post-Hardcore, Noise Rock, Indie Rock, J-Rock.",
  },
  {
    title: "Solid State Survivor",
    artist: "Yellow Magic Orchestra",
    year: "1979",
    cover: "/covers/Solid State Survivor.jpg",
    color: "#a49f28",
    description: "Filed under Synthpop, Electropop, Technopop, New Wave.",
  },
  {
    title: "The College Dropout",
    artist: "Kanye West",
    year: "2004",
    cover: "/covers/The College Dropout.jpg",
    color: "#a3571d",
    description: "Filed under Chipmunk Soul, Pop Rap, Conscious Hip Hop, Hip Hop.",
  },
  {
    title: "The Glow, Pt. II",
    artist: "The Microphones",
    year: "2001",
    cover: "/covers/The Glow, Pt. II.jpg",
    color: "#99a089",
    description: "Filed under Indie Folk, Lo-Fi, Psychedelic Folk, Experimental.",
  },
  {
    title: "To See the Next Part of the Dream",
    artist: "Parannoul",
    year: "2021",
    cover: "/covers/To See the Next Part of the Dream.jpg",
    color: "#237bdc",
    description: "Filed under Shoegaze, Emo, Noise Pop, Indie Rock.",
  },
  {
    title: "Vivadixiesubmarinetransmissionplot",
    artist: "Sparklehorse",
    year: "1995",
    cover: "/covers/Vivadixiesubmarinetransmissionplot.jpg",
    color: "#5694a8",
    description: "Filed under Lo-Fi Indie Rock, Folk Rock, Slowcore, Neo-Psychedelia.",
  },
  {
    title: "You Will Never Know Why",
    artist: "Sweet Trip",
    year: "2009",
    cover: "/covers/You Will Never Know Why.jpg",
    color: "#dcdbd8",
    description: "Filed under Indie Pop, Dream Pop, Twee Pop, Shoegaze.",
  },
  {
    title: "かがやき",
    artist: "高木正勝",
    year: "2014",
    cover: "/covers/かがやき.jpg",
    color: "#a89c97",
    description: "Filed under Modern Classical, Ambient, New Age.",
  },
  {
    title: "スリーアウトチェンジ",
    artist: "SUPERCAR",
    year: "1998",
    cover: "/covers/スリーアウトチェンジ.jpg",
    color: "#0075d1",
    description: "Filed under Shoegaze, J-Rock, Alternative Rock, Power Pop.",
  },
  {
    title: "ファンファーレ",
    artist: "advantage Lucy",
    year: "1999",
    cover: "/covers/ファンファーレ.jpg",
    color: "#06b25b",
    description: "Filed under Neo-Acoustic, Indie Pop, J-Pop, Jangle Pop.",
  },
  {
    title: "鬼火",
    artist: "yumbo",
    year: "2016",
    cover: "/covers/鬼火.jpg",
    color: "#322a28",
    description: "Filed under Chamber Pop, Indie Pop, Art Pop.",
  },
  {
    title: "君のように生きれたら",
    artist: "宇宙ネコ子",
    year: "2019",
    cover: "/covers/君のように生きれたら.jpg",
    color: "#e3e7e7",
    description: "Filed under Dream Pop, Shoegaze, Twee Pop, Indie Pop.",
  },
  {
    title: "宇宙 日本 世田谷",
    artist: "Fishmans",
    year: "1997",
    cover: "/covers/宇宙 日本 世田谷.jpg",
    color: "#0a6a9a",
    description: "Filed under Dream Pop, Downtempo, Neo-Psychedelia.",
  },
  {
    title: "月の兎はヴァーチュアルの夢をみる",
    artist: "月ノ美兎",
    year: "2021",
    cover: "/covers/月の兎はヴァーチュアルの夢をみる.jpg",
    color: "#e5a8ce",
    description: "Filed under J-Pop, Glitch Pop, Art Pop, Electronic.",
  },
];

const works = [
  {
    title: "Album Archive / 专辑推荐#1",
    meta: "Personal Music Notes, Album Sharing",
    href: "/works/album-archive",
  },
];

function getHoverTextColor(hex) {
  const value = hex.replace("#", "");
  const r = parseInt(value.slice(0, 2), 16) / 255;
  const g = parseInt(value.slice(2, 4), 16) / 255;
  const b = parseInt(value.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const lightness = (max + min) / 2;
  const delta = max - min;
  let hue = 0;
  let saturation = 0;

  if (delta !== 0) {
    saturation = delta / (1 - Math.abs(2 * lightness - 1));
    if (max === r) hue = ((g - b) / delta) % 6;
    if (max === g) hue = (b - r) / delta + 2;
    if (max === b) hue = (r - g) / delta + 4;
    hue *= 60;
    if (hue < 0) hue += 360;
  }

  const useComplement = lightness > 0.38 && lightness < 0.66 && saturation > 0.28;
  const inkHue = useComplement ? (hue + 180) % 360 : hue;
  const inkLightness = lightness > 0.6 ? 18 : 86;
  const inkSaturation = Math.min(78, Math.max(34, Math.round(saturation * 100) + 16));
  return `hsl(${Math.round(inkHue)} ${inkSaturation}% ${inkLightness}%)`;
}

function getGenres(album) {
  if (!album) return [];
  return album.description
    .replace(/^Filed under\s+/i, "")
    .replace(/\.$/, "")
    .split(/[,\uFF0C\u3001，]/)
    .map((genre) => genre.trim())
    .filter(Boolean);
}

function getAudioSource(album) {
  if (!album) return "";
  const basePath = album.cover.replace(/^\/covers\//, "/audio/").replace(/\.jpg$/, "");
  const extension = album.title === "Deemo Official Soundtrack Vol.1" ? ".flac" : ".mp3";
  return getPublicAssetPath(`${basePath}${extension}`);
}

function getPublicAssetPath(path) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}${path}`;
}

function App() {
  const [activeAlbum, setActiveAlbum] = useState(null);
  const [currentAlbum, setCurrentAlbum] = useState(null);
  const [worksOpen, setWorksOpen] = useState(false);
  const audioRef = useRef(null);
  const theme = useMemo(() => {
    if (!activeAlbum) return baseTheme;
    return {
      bg: activeAlbum.color,
      text: getHoverTextColor(activeAlbum.color),
    };
  }, [activeAlbum]);
  const activeGenres = useMemo(() => getGenres(activeAlbum), [activeAlbum]);
  const currentAudioSource = useMemo(() => getAudioSource(currentAlbum), [currentAlbum]);

  useEffect(() => {
    if (!currentAlbum || !audioRef.current) return;
    audioRef.current.load();
    const playRequest = audioRef.current.play();
    if (playRequest) playRequest.catch(() => {});
  }, [currentAlbum, currentAudioSource]);

  return (
    <main
      className="site-shell"
      style={{
        "--bg-color": theme.bg,
        "--text-color": theme.text,
      }}
      onMouseLeave={() => setActiveAlbum(null)}
    >
      <header className="site-header" id="works">
        <a className="brand" href="#works" aria-label="Album Archive home">
          <span>Album Archive / 专辑推荐#1</span>
          <small>Personal Music Notes, Album Sharing</small>
        </a>
        <nav aria-label="Primary navigation">
          <div
            className="nav-item"
            onMouseEnter={() => setWorksOpen(true)}
            onMouseLeave={() => setWorksOpen(false)}
            onFocus={() => setWorksOpen(true)}
          >
            <button
              className="nav-trigger"
              type="button"
              aria-expanded={worksOpen}
              aria-controls="works-menu"
              onClick={() => setWorksOpen((open) => !open)}
            >
              Works
            </button>
            <div className={`works-menu ${worksOpen ? "is-open" : ""}`} id="works-menu">
              {works.map((work) => (
                <a href={work.href} key={work.title} onClick={() => setWorksOpen(false)}>
                  <span>{work.title}</span>
                  <small>{work.meta}</small>
                </a>
              ))}
            </div>
          </div>
          <a href="#albums">Albums</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <aside className={`genre-panel ${activeAlbum ? "is-visible" : ""}`} aria-live="polite">
        {activeAlbum ? (
          <>
            <h2>《{activeAlbum.title}》</h2>
            <p>Genres:</p>
            <ul>
              {activeGenres.map((genre) => (
                <li key={genre}>{genre}</li>
              ))}
            </ul>
          </>
        ) : null}
      </aside>

      <section className="intro" aria-label="Archive note">
        <p>Album Sharing / Personal Music Archive</p>
        <span>
          {albums.length} selected records.
          <small>Click a cover to listen.</small>
        </span>
      </section>

      <section className="album-field" id="albums" aria-label="Album collection">
        {albums.map((album, index) => (
          <article
            className="album-piece"
            key={album.title}
            onMouseEnter={() => setActiveAlbum(album)}
            onMouseOver={() => setActiveAlbum(album)}
            onMouseLeave={() => setActiveAlbum(null)}
            onPointerEnter={() => setActiveAlbum(album)}
            onPointerLeave={() => setActiveAlbum(null)}
            onFocus={() => setActiveAlbum(album)}
            onFocusCapture={() => setActiveAlbum(album)}
            onBlur={() => setActiveAlbum(null)}
            onClick={() => {
              setActiveAlbum(album);
              setCurrentAlbum(album);
            }}
            tabIndex={0}
            style={{ "--i": index }}
          >
            <img
              src={getPublicAssetPath(album.cover)}
              alt={`${album.title} album cover`}
              loading="lazy"
            />
            <div className="album-meta">
              <h2>{album.title}</h2>
              <p>
                {album.artist} <span>{album.year}</span>
              </p>
            </div>
          </article>
        ))}
      </section>

      {currentAlbum && (
        <section className="player-bar" aria-label="Album audio player">
          <div className="player-now">
            <p>Now Playing</p>
            <h2>《{currentAlbum.title}》</h2>
            <span>
              {currentAlbum.artist} / {currentAlbum.year}
            </span>
          </div>
          <audio ref={audioRef} controls preload="metadata" src={currentAudioSource}>
            Your browser does not support the audio element.
          </audio>
        </section>
      )}

      <footer className="footer-grid">
        <section id="about">
          <p className="section-kicker">About</p>
          <p>
            Out of the 1000 albums I have listened to, I have selected 30 that have had the
            greatest impact on my aesthetic sense
          </p>
        </section>
        <section id="contact">
          <p className="section-kicker">Contact</p>
          <a href="https://twitter.com/zheqianqaq" target="_blank" rel="noreferrer">
            @zheqianqaq
            <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.4} />
          </a>
        </section>
      </footer>
    </main>
  );
}

export default App;
export { albums };
