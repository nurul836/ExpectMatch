"use client";
import { useState, useEffect, useRef } from "react";
import {
  ShieldCheck,
  ScanLine,
  Search,
  Scale,
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
  Menu,
  X,
  ImagePlus,
  Link2,
  Sparkles,
  LayoutGrid,
  Heart,
  History,
  FileCheck2,
  TrendingDown,
  Check,
  Lightbulb,
  ArrowLeft,
  Trash2,
  Printer,
  Camera,
  Plus,
  ChevronRight,
} from "lucide-react";
import { products as items, examples, matches } from "./catalog";

const tools = [
  {
    key: "ad",
    icon: ScanLine,
    title: "Ad Analyzer",
    desc: "Spot misleading claims and red flags in any ad.",
    hint: "Paste an ad, product URL or upload a screenshot",
    samples: [
      "AirPods Max 90% off, today only!",
      "Nike Pegasus 41 for $109",
      "Apple Watch guaranteed 7 days battery",
    ],
  },
  {
    key: "finder",
    icon: Search,
    title: "Product Finder",
    desc: "Find the right product and compare prices across stores.",
    hint: "Describe a product, upload an image or paste a link",
    samples: examples,
  },
  {
    key: "buy",
    icon: Lightbulb,
    title: "Should I Buy?",
    desc: "Describe your problem and get personalized recommendations.",
    hint: "What problem are you trying to solve?",
    samples: [
      "My office is too noisy",
      "I spend all day on my feet",
      "I want to track my steps",
    ],
  },
  {
    key: "reality",
    icon: Scale,
    title: "Expectation vs Reality",
    desc: "See how product promises compare with real experiences.",
    hint: "Enter a product name or paste a link",
    samples: ["Sony WH-1000XM5", "Nike Pegasus 41", "Apple Watch SE"],
  },
];
const links = ["dashboard", "saved", "history", "reports"];
const names = [
  "Dashboard",
  "Saved products",
  "Search history",
  "Verification reports",
];
const icons = [LayoutGrid, Heart, History, FileCheck2];
type Entry = { query: string; tool: string; id?: number };
function Photo({ id }: { id: number }) {
  return <img src={"./" + id + ".webp"} alt={items[id].name} />;
}
function Brand() {
  return (
    <a className="brand flex items-center" href="#home">
      <svg viewBox="0 0 40 44" width="35" fill="none">
        <path d="M20 1 38 8V20Q37 35 20 43Q3 35 2 20V8Z" fill="#03b49c" />
        <path d="M20 1V43Q3 35 2 20V8Z" fill="#008b80" />
        <path
          d="m11 21 6 6L30 14"
          stroke="white"
          strokeWidth="4.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      Expect<span>Match</span>
    </a>
  );
}
function HeroArt() {
  return (
    <>
      {[0, 1].map((id) => (
        <div aria-hidden key={id} className={"art a" + id}>
          <svg viewBox="0 0 340 300">
            <path
              d="M-60 62C135 0 370 344 211 257S291 154 366 220"
              stroke="#82cfc2"
              strokeWidth="1.5"
              strokeDasharray="5 6"
              fill="none"
            />
          </svg>
          <Photo id={id} />
          <b>
            {id ? (
              <>
                <TrendingDown />
                Best price
              </>
            ) : (
              <>
                <ShieldCheck />
                Verified
              </>
            )}
          </b>
          <i>✦</i>
          <Plus />
        </div>
      ))}
    </>
  );
}
function Composer({
  index,
  submit,
}: {
  index: number;
  submit: (e: Entry) => void;
}) {
  const [preview, setPreview] = useState("");
  const t = tools[index];
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 1170px)");
    const sync = () => setCompact(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  useEffect(
    () => () => {
      if (preview.includes("|blob:"))
        URL.revokeObjectURL(preview.split("|")[1]);
    },
    [preview],
  );
  const [q, setQ] = useState(""),
    [mode, setMode] = useState("text"),
    [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null),
    file = useRef<HTMLInputElement>(null);
  function toggle(next: string) {
    setMode(next === mode ? "text" : next);
    setQ("");
    setPreview("");
    setError("");
    input.current?.focus();
  }
  function run(value: string) {
    if (mode === "image" && !preview)
      return setError("Choose an image or a sample product.");
    if (
      mode === "link" &&
      !/^(https?:\/\/)?[\w.-]+\.[a-z]{2,}([/?#].*)?$/i.test(value)
    )
      return setError("Enter a valid product link.");
    if (!value.trim())
      return setError("Enter a search or try an example below.");
    submit({
      query: value.trim(),
      tool: t.key,
      id: mode === "image" ? Number(preview.split("|")[0]) : undefined,
    });
  }
  return (
    <div className="composer mx-auto">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(q);
        }}
        className="searchbox flex items-center"
      >
        <Search className="glass" />
        <input
          ref={input}
          aria-label="Your search"
          maxLength={400}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setError("");
          }}
          readOnly={mode === "image"}
          placeholder={
            mode === "link"
              ? "Paste a product URL"
              : mode === "image"
                ? "Choose an image below"
                : compact
                  ? [
                      "Paste ad text or link",
                      "Search for a product",
                      "Describe your problem",
                      "Enter a product",
                    ][index]
                  : index === 1
                    ? "Search for a product, paste a link, or upload an image"
                    : t.hint
          }
        />
        {index !== 2 && (
          <div className="flex actions">
            <button
              type="button"
              aria-label="Image search"
              title="Image search"
              className={mode === "image" ? "selected" : ""}
              onClick={() => toggle("image")}
            >
              <ImagePlus />
            </button>
            <button
              type="button"
              aria-label="Paste link"
              title="Paste link"
              className={mode === "link" ? "selected" : ""}
              onClick={() => toggle("link")}
            >
              <Link2 />
            </button>
          </div>
        )}
        <button className="primary">
          {["Analyze", "Search", "Recommend", "Check"][index]} <ArrowRight />
        </button>
      </form>
      {mode === "image" ? (
        <div className="panel upload flex items-center flex-wrap justify-center gap-3">
          <input
            hidden
            type="file"
            accept="image/*"
            ref={file}
            onChange={(e) => {
              let f = e.target.files?.[0];
              if (!f) return;
              if (!f.type.startsWith("image/") || f.size > 10000000)
                return setError("Choose an image under 10 MB.");
              e.target.value = "";
              setPreview(
                (matches(f.name).ids[0] ?? 0) + "|" + URL.createObjectURL(f),
              );
              setQ(f.name);
              setError("");
            }}
          />
          {preview && <img alt="Selected" src={preview.split("|")[1]} />}
          <button className="outlineBtn" onClick={() => file.current?.click()}>
            <Camera />
            Choose file
          </button>{" "}
          or try{" "}
          {[0, 1, 2].map((i) => (
            <button
              key={i}
              onClick={() => {
                setPreview(i + "|./" + i + ".webp");
                setQ(items[i].name);
                setError("");
              }}
            >
              <Photo id={i} />
            </button>
          ))}
          <small className="w-full">
            Local preview only. Demo matches use filenames or a sample fallback.
          </small>
        </div>
      ) : (
        <div className="examples flex items-center justify-center flex-wrap">
          <span>Try</span>
          {(mode === "link"
            ? [
                "https://shop.example/airpods-max",
                "https://shop.example/pegasus",
              ]
            : t.samples
          ).map((x) => (
            <button key={x} onClick={() => run(x)}>
              {x}
            </button>
          ))}
        </div>
      )}
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
export default function App() {
  const [route, setRoute] = useState("home"),
    [menu, setMenu] = useState(""),
    [saved, setSaved] = useState([3, 1]),
    [history, setHistory] = useState<Entry[]>([
      { query: examples[0], tool: "finder" },
      { query: examples[1], tool: "finder" },
    ]),
    [entry, setEntry] = useState<Entry>(),
    [sort, setSort] = useState("Recommended"),
    [compare, setCompare] = useState<number[]>([]),
    [ready, setReady] = useState(false);
  useEffect(() => {
    function navigate() {
      let hash = location.hash.slice(1) || "home";
      setRoute(hash);
      setMenu("");
      setSort("Recommended");
      setCompare([]);
      window.scrollTo(0, 0);
      if (hash.startsWith("results/")) {
        try {
          const data = JSON.parse(sessionStorage.getItem(hash) || "null");
          setEntry(data);
        } catch {
          setEntry(undefined);
        }
      }
    }
    try {
      let d = JSON.parse(localStorage.getItem("expect-v1") || "null");
      if (d) {
        setSaved(d.saved);
        setHistory(d.history);
      }
    } catch {}
    setReady(true);
    navigate();
    window.addEventListener("hashchange", navigate);
    function close(e: KeyboardEvent) {
      if (e.key === "Escape") setMenu("");
    }
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("hashchange", navigate);
      window.removeEventListener("keydown", close);
    };
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem("expect-v1", JSON.stringify({ saved, history }));
      } catch {}
  }, [ready, saved, history]);
  function submit(e: Entry) {
    let dest = "results/" + Date.now();
    setEntry(e);
    try {
      sessionStorage.setItem(dest, JSON.stringify(e));
    } catch {}
    setHistory(
      [
        e,
        ...history.filter((h) => h.query !== e.query || h.tool !== e.tool),
      ].slice(0, 30),
    );
    location.hash = dest;
  }
  const [page, param] = route.split("/"),
    home = page === "home",
    toolIndex = tools.findIndex((t) => t.key === page),
    tab = links.indexOf(page),
    product = items[Number(param)];
  function save(i: number) {
    let active = saved.includes(i);
    return (
      <button
        aria-label={(active ? "Unsave " : "Save ") + items[i].name}
        className={"heart " + (active ? "active" : "")}
        onClick={() =>
          setSaved(active ? saved.filter((v) => v !== i) : [i, ...saved])
        }
      >
        <Heart fill={active ? "currentColor" : "none"} />
      </button>
    );
  }
  function cards(ids: number[], select = false) {
    return (
      <>
        <div className="cards grid gap-5">
          {ids.map((i) => {
            let p = items[i];
            return (
              <article key={i} className="panel relative">
                {save(i)}
                <a href={"#report/" + i}>
                  <Photo id={i} />
                  <small>
                    <ShieldCheck />
                    {p.score}% match
                  </small>
                  <h3>{p.name}</h3>
                  <p>{p.verdict}</p>
                </a>
                <div className="row">
                  <strong>${p.price}</strong>
                  <a className="accent" href={"#report/" + i}>
                    View report <ArrowRight />
                  </a>
                </div>
                {select && (
                  <button
                    className="outlineBtn w-full mt-4"
                    disabled={compare.length >= 3 && !compare.includes(i)}
                    onClick={() =>
                      setCompare(
                        compare.includes(i)
                          ? compare.filter((x) => x !== i)
                          : [...compare, i],
                      )
                    }
                  >
                    {compare.includes(i) ? <Check /> : <Plus />}Compare
                  </button>
                )}
              </article>
            );
          })}
        </div>
        {select && compare.length > 0 && (
          <div className="compare row">
            {compare.length} of 3 selected
            <button
              disabled={compare.length < 2}
              className="primary"
              onClick={() =>
                (location.hash = "comparison/" + compare.join("-"))
              }
            >
              Compare now
            </button>
          </div>
        )}
      </>
    );
  }
  const toolGrid = (
    <div className="toolGrid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
      {tools.map(({ key, title, desc, icon: Icon }, i) => (
        <a key={key} href={"#" + key} className={"panel tool t" + i}>
          <div className="row">
            <span>
              <Icon />
            </span>
            <ArrowUpRight />
          </div>
          <h3>{title}</h3>
          <p>{desc}</p>
        </a>
      ))}
    </div>
  );
  const recent = (
    <div className="panel list">
      {history.length ? (
        history.map((h, i) => (
          <div className="row" key={i}>
            <button className="flex-1 text-left" onClick={() => submit(h)}>
              <History />
              <div className="flex-1">
                {h.query}
                <small>{tools.find((t) => t.key === h.tool)?.title}</small>
              </div>
              <ChevronRight />
            </button>
            <button
              aria-label="Delete search"
              onClick={() => setHistory(history.filter((_, j) => j !== i))}
            >
              <Trash2 />
            </button>
          </div>
        ))
      ) : (
        <a href="#finder">
          Start a new search <ArrowRight />
        </a>
      )}
    </div>
  );
  function report(id: number, ad?: string, reality = false) {
    const p = items[id],
      risky =
        ad &&
        /guarantee|today only|free|[5-9]\d%|miracle|limited|urgent/i.test(ad);
    return (
      <>
        <div className="panel detail">
          <Photo id={id} />
          <div>
            <small>
              <ShieldCheck />
              Demo verification · EM-00{id + 1}
            </small>
            <h2>{p.name}</h2>
            <p>{p.verdict}</p>
            <div className="flex items-center gap-4 mt-5">
              <strong>${p.price}</strong>
              <b className="accent">{p.score}% match</b>
              {save(id)}
            </div>
          </div>
        </div>
        {ad && (
          <section className={"notice panel " + (risky ? "warn" : "")}>
            <h3>
              {risky
                ? "High risk · Check the offer"
                : "Review advised · Seller unverified"}
            </h3>
            <p>
              {risky
                ? "The ad uses an aggressive promotion or an absolute promise. Check the fine print before trusting this claim."
                : "No urgent sales language detected in the sample text. Confirm the seller and return policy independently."}{" "}
              Compare the advertised price with the sample low of ${p.price}.
            </p>
          </section>
        )}
        <h2>{reality ? "Promise check" : "Expectation vs Reality"}</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="panel">
            <small>Advertised claim</small>
            <h3>{p.claim}</h3>
          </div>
          <div className="panel">
            <small>Simulated buyer experience</small>
            <h3>{p.reality}</h3>
          </div>
        </div>
        <h2>Price comparison</h2>
        <div className="panel list">
          {["Amazon", "Best Buy", "Walmart"].map((store, i) => (
            <div key={store} className="row">
              <div>
                {p.category === "Running"
                  ? ["Nike & ASICS Store", "Foot Locker", "Road Runner Sports"][
                      i
                    ]
                  : store}
                <small>{[30, 15, 30][i]}-day returns · Free shipping</small>
              </div>
              <strong>
                {!i && <small>Best price</small>} ${p.price + [0, 12, 25][i]}
              </strong>
            </div>
          ))}
        </div>
        <p className="my-5">
          Demo match scores summarize sample performance, value and buyer
          feedback. All claims, prices and findings are illustrative.
        </p>
        <button className="outlineBtn" onClick={() => window.print()}>
          <Printer />
          Print report / PDF
        </button>
      </>
    );
  }
  function results(e: Entry) {
    const t = tools.find((x) => x.key === e.tool)!,
      m = matches(e.query),
      fallback =
        e.id === undefined &&
        !m.known &&
        (e.tool === "ad" || /https?:|www\./.test(e.query)),
      ids = e.id !== undefined ? [e.id] : fallback ? [0] : m.ids;
    const best = ids[0];
    if (sort === "Lowest price")
      ids.sort((a, b) => items[a].price - items[b].price);
    if (sort === "Highest match")
      ids.sort((a, b) => items[b].score - items[a].score);
    return (
      <>
        <a href={"#" + e.tool}>
          <ArrowLeft /> {t.title}
        </a>
        <h1>
          {e.tool === "finder"
            ? "Product matches"
            : e.tool === "buy"
              ? "Your recommendations"
              : t.title}
        </h1>
        <p className="mb-6">
          “{e.query}”{" "}
          {fallback && " · Unrecognized input, showing the AirPods Max sample."}
        </p>
        {!ids.length ? (
          <div className="panel center">
            <h3>
              {m.known
                ? "No matches within this budget"
                : "Outside the demo catalog"}
            </h3>
            <p>Try headphones, shoes, watches or cameras.</p>
            <Composer index={tools.indexOf(t)} submit={submit} />
          </div>
        ) : e.tool === "ad" || e.tool === "reality" ? (
          report(ids[0], e.tool === "ad" ? e.query : undefined, true)
        ) : (
          <>
            {e.tool === "buy" && (
              <div className="panel notice">
                <h3>Best fit · {items[best].name}</h3>
                <p>{items[best].verdict}</p>
              </div>
            )}
            <div className="row mb-5">
              {ids.length} demo {ids.length === 1 ? "match" : "matches"}
              <select
                aria-label="Sort products"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                {["Recommended", "Lowest price", "Highest match"].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </div>
            {cards(ids, true)}
          </>
        )}
      </>
    );
  }
  const comparison = (param || "")
    .split("-")
    .map(Number)
    .filter((i) => items[i])
    .slice(0, 3);
  return (
    <div onClick={() => setMenu("")}>
      <header>
        <div className="wrap row">
          <Brand />
          <nav className={menu === "mobile" ? "open" : ""}>
            <a className={home ? "accent" : ""} href="#home">
              Home
            </a>
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setMenu(menu === "tools" ? "" : "tools");
                }}
              >
                AI Tools <ChevronDown />
              </button>
              <div className={"dropdown " + (menu === "tools" ? "show" : "")}>
                {tools.map((t) => (
                  <a href={"#" + t.key} key={t.key}>
                    <t.icon />
                    {t.title}
                  </a>
                ))}
              </div>
            </div>
            <a href="#how">How it works</a>
            <a href="#reports">Sample reports</a>
          </nav>
          <div className="flex items-center gap-5">
            <small className="demo">Demo mode</small>
            <a href="#dashboard" className="dark">
              <LayoutGrid />
              Dashboard
            </a>
            <button
              aria-label="Menu"
              className="mobile"
              onClick={(e) => {
                e.stopPropagation();
                setMenu(menu ? "" : "mobile");
              }}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      {home ? (
        <main>
          <section className="hero center relative">
            <HeroArt />
            <div className="relative">
              <span className="badge">
                <Sparkles /> AI-powered shopping assistant
              </span>
              <h1>
                Shop smarter. <span>Buy safer.</span>
              </h1>
              <p>
                Find the right products, verify claims, and compare prices with
                AI.
              </p>
              <Composer index={1} submit={submit} />
            </div>
          </section>
          <div className="wrap">
            <h2>Explore AI tools</h2>
            {toolGrid}
            <div className="row heading">
              <h2>Sample verification reports</h2>
              <a href="#reports" className="accent">
                View all <ArrowRight />
              </a>
            </div>
            {cards([3, 1, 2])}
          </div>
        </main>
      ) : (
        <main className="wrap inner">
          <small className="label">
            <Sparkles />
            Interactive demo · Simulated results
          </small>
          {toolIndex >= 0 ? (
            <>
              <div className={"center intro t" + toolIndex}>
                <span>
                  {(() => {
                    const Icon = tools[toolIndex].icon;
                    return <Icon />;
                  })()}
                </span>
                <h1>{tools[toolIndex].title}</h1>
                <p>{tools[toolIndex].desc}</p>
                <Composer key={page} index={toolIndex} submit={submit} />
              </div>
              <h2>
                {page === "finder"
                  ? "Compare products"
                  : "Try a sample product"}
              </h2>
              {page === "finder" ? (
                cards([0, 3, 4, 1, 6, 2, 7, 5, 8], true)
              ) : (
                <div className="grid sm:grid-cols-3 gap-4">
                  {[0, 1, 2].map((i) => (
                    <button
                      className="panel sample"
                      key={i}
                      onClick={() =>
                        submit({ query: items[i].name, tool: page, id: i })
                      }
                    >
                      <Photo id={i} />
                      {items[i].name}
                      <ArrowRight />
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : tab >= 0 ? (
            <>
              <div className="tabs flex flex-wrap">
                {links.map((k, i) => {
                  const Icon = icons[i];
                  return (
                    <a
                      key={k}
                      href={"#" + k}
                      className={k === page ? "selected" : ""}
                    >
                      <Icon />
                      {names[i]}
                    </a>
                  );
                })}
              </div>
              <h1>{names[tab]}</h1>
              {tab === 0 && (
                <>
                  <div className="stats grid grid-cols-3 gap-3">
                    {[saved.length, history.length, items.length].map(
                      (n, i) => (
                        <a className="panel" key={i} href={"#" + links[i + 1]}>
                          <strong>{n}</strong>
                          {names[i + 1]}
                        </a>
                      ),
                    )}
                  </div>
                  <h2>Explore AI tools</h2>
                  {toolGrid}
                  <h2>Recent searches</h2>
                  {recent}
                </>
              )}
              {tab === 1 &&
                (saved.length ? (
                  cards(saved, true)
                ) : (
                  <a href="#finder" className="panel">
                    Find products to save <ArrowRight />
                  </a>
                ))}
              {tab === 2 && recent}
              {tab === 3 &&
                cards(
                  items.map((p) => p.id),
                  true,
                )}
            </>
          ) : page === "results" && entry ? (
            results(entry)
          ) : page === "report" && product ? (
            <>
              <a href="#reports">
                <ArrowLeft />
                All reports
              </a>
              <h1>Verification report</h1>
              {report(product.id)}
            </>
          ) : page === "comparison" && comparison.length >= 2 ? (
            <>
              <h1>Product comparison</h1>
              <div
                className="compareGrid grid gap-3"
                style={{
                  gridTemplateColumns:
                    "repeat(" + comparison.length + ",minmax(0,1fr))",
                }}
              >
                {comparison.map((i) => {
                  let p = items[i];
                  return (
                    <div className="panel" key={i}>
                      <Photo id={i} />
                      <h3>{p.name}</h3>
                      <small>Best price</small>
                      <strong>${p.price}</strong>
                      <small>Match score</small>
                      {p.score}%<small>Reality check</small>
                      <p>{p.reality}</p>
                      <a href={"#report/" + i} className="accent">
                        Report <ArrowRight />
                      </a>
                    </div>
                  );
                })}
              </div>
            </>
          ) : page === "how" ? (
            <>
              <h1>How it works</h1>
              {[
                "Tell us what you need",
                "Check the evidence",
                "Compare and save",
              ].map((x, i) => (
                <div className="panel mb-4" key={x}>
                  <small>Step {i + 1}</small>
                  <h3>{x}</h3>
                  <p>
                    {
                      [
                        "Describe a problem, type a product name, paste a link or choose a photo.",
                        "Open a verification report to compare advertised promises with sample buyer experiences.",
                        "Select two or three products to compare, or tap a heart to save one to your dashboard.",
                      ][i]
                    }
                  </p>
                </div>
              ))}
              <a className="primary" href="#finder">
                Try Product Finder <ArrowRight />
              </a>
            </>
          ) : (
            <a href="#home">
              Return home <ArrowRight />
            </a>
          )}
        </main>
      )}
      <footer className="wrap row">
        <Brand />
        <p>Interactive demo · Simulated AI results, prices and reports</p>
      </footer>
    </div>
  );
}
