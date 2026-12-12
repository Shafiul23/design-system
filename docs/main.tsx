import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Badge,
  Button,
  Card,
  Checkbox,
  DataTable,
  DepthBar,
  Dialog,
  Disclosure,
  IconButton,
  Metric,
  Notice,
  SegmentedControl,
  Select,
  Switch,
  TextField,
} from "../src";
import "../src/styles.css";
import "./site.css";
const quotes = [
  ["BTC", "68,514.22", 1.84, 82],
  ["ETH", "3,452.59", -0.71, 54],
  ["SOL", "147.80", 3.16, 32],
] as const;
function App() {
  const [theme, setTheme] = useState("dark"),
    [range, setRange] = useState("1D"),
    [asset, setAsset] = useState("BTC"),
    [name, setName] = useState("Momentum"),
    [saved, setSaved] = useState(""),
    [show, setShow] = useState(true),
    [star, setStar] = useState(false);
  const quote = quotes.find((q) => q[0] === asset)!;
  return (
    <div className="site" data-theme={theme}>
      <header>
        <b>
          <i aria-hidden />
          shafiul.dev
        </b>
        <SegmentedControl
          label="Theme"
          options={["Dark", "Light"]}
          value={theme === "dark" ? "Dark" : "Light"}
          onChange={(v) => setTheme(v.toLowerCase())}
        />
      </header>
      <main>
        <div className="eyebrow">@SHAFIUL/UI　 /　 V0.1.0</div>
        <h1>
          Design system<span>.</span>
        </h1>
        <p>
          15 React components for data-rich interfaces. Try the controls with
          sample market data.
        </p>
        <div className="grid">
          <Card>
            <div className="row">
              <h2>Market overview</h2>
              <Badge tone="positive">Sample feed</Badge>
            </div>
            <div className="row">
              <Metric
                label={asset + " / USD"}
                value={"$" + quote[1]}
                change={Number(
                  (
                    quote[2] * (range === "1D" ? 1 : range === "1W" ? 2 : 5)
                  ).toFixed(2),
                )}
              />
              <IconButton
                label="Pin to sidebar"
                aria-pressed={star}
                onClick={() => setStar(!star)}
              >
                {star ? "★" : "☆"}
              </IconButton>
            </div>
            <SegmentedControl
              label="Change period"
              options={["1D", "1W", "1M"]}
              value={range}
              onChange={setRange}
            />
            <DataTable caption="Watchlist · 24 hours">
              <thead>
                <tr>
                  <th scope="col">Asset</th>
                  <th scope="col">USD</th>
                  <th scope="col">Change</th>
                  {show && <th scope="col">Depth</th>}
                </tr>
              </thead>
              <tbody>
                {quotes.map(([symbol, price, delta, depth]) => (
                  <tr key={symbol}>
                    <th scope="row">{symbol}</th>
                    <td>{price}</td>
                    <td>
                      <Badge tone={delta > 0 ? "positive" : "negative"}>
                        {delta > 0 ? "+" : ""}
                        {delta}%
                      </Badge>
                    </td>
                    {show && (
                      <td>
                        {depth}%
                        <DepthBar
                          fraction={depth / 100}
                          side={delta > 0 ? "bid" : "ask"}
                        />
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </DataTable>
            <Switch
              checked={show}
              onChange={(e) => setShow(e.target.checked)}
              label="Show depth"
            />
          </Card>
          <Card>
            <h2>View settings</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSaved(name);
              }}
              onChange={() => setSaved("")}
            >
              <TextField
                label="View name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                hint="Use a short, recognisable name."
                error={!name.trim() ? "Enter a view name." : undefined}
              />
              <Select
                label="Featured asset"
                value={asset}
                onChange={(e) => setAsset(e.target.value)}
              >
                {quotes.map(([symbol]) => (
                  <option key={symbol}>{symbol}</option>
                ))}
              </Select>
              <Checkbox
                label="Pin this view"
                checked={star}
                onChange={(e) => setStar(e.target.checked)}
              />
              <div className="row">
                <Button type="submit" disabled={!name.trim()}>
                  Save view
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setAsset("BTC");
                    setName("Momentum");
                    setStar(false);
                    setSaved("");
                  }}
                >
                  Reset
                </Button>
              </div>
              {saved ? (
                <Notice tone="positive">Saved “{saved}” for this demo.</Notice>
              ) : (
                <Notice tone="warning">Demo changes reset on reload.</Notice>
              )}
            </form>
          </Card>
          <Card>
            <h2>Feedback</h2>
            <div className="row">
              <Badge>Idle</Badge>
              <Badge tone="positive">Connected</Badge>
              <Badge tone="warning">Delayed</Badge>
              <Badge tone="negative">Offline</Badge>
            </div>
            <Notice tone="negative">Example error · Feed disconnected.</Notice>
            <Disclosure title="When should I use a notice?">
              Use a notice when the user needs context or a recovery action. Use
              a badge for a short state.
            </Disclosure>
            <Dialog trigger="Open dialog" title="Feed details">
              <p>
                This catalogue uses static fixtures. No connection is required.
              </p>
            </Dialog>
          </Card>
          <Card>
            <h2>Colour tokens</h2>
            {[
              "accent",
              "accent-text",
              "positive",
              "negative",
              "background",
              "surface",
              "primary",
              "muted",
            ].map((t) => (
              <div className="token" key={t}>
                <i style={{ background: "var(--sm-" + t + ")" }} />
                <code>--sm-{t}</code>
              </div>
            ))}
          </Card>
        </div>
      </main>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
