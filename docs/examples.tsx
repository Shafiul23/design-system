import React, { useState } from "react";
import {
  Button,
  IconButton,
  TextField,
  Select,
  Checkbox,
  Switch,
  SegmentedControl,
  Card,
  Badge,
  Notice,
  Metric,
  DepthBar,
  DataTable,
  Disclosure,
  Dialog,
  Modal,
} from "../src";

export function ButtonDemo() {
  const [pressed, setPressed] = useState("");
  return (
    <>
      <Button onClick={() => setPressed("Primary")}>Primary</Button>
      <Button variant="secondary" onClick={() => setPressed("Secondary")}>
        Secondary
      </Button>
      <Button variant="quiet" onClick={() => setPressed("Quiet")}>
        Quiet
      </Button>
      <Button disabled>Disabled</Button>
      <output aria-live="polite">{pressed && pressed + " clicked"}</output>
    </>
  );
}

export function IconButtonDemo() {
  const [saved, setSaved] = useState(false);
  return (
    <IconButton
      label="Favourite"
      variant="secondary"
      aria-pressed={saved}
      onClick={() => setSaved(!saved)}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        stroke="currentColor"
        fill={saved ? "currentColor" : "none"}
        strokeWidth="1.7"
        strokeLinejoin="round"
      >
        <path d="m12 2 3 6.5 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1Z" />
      </svg>
    </IconButton>
  );
}

export function TextFieldDemo() {
  const [name, setName] = useState("");
  return (
    <TextField
      label="Display name"
      placeholder="Enter your name"
      value={name}
      onChange={(e) => setName(e.target.value)}
      hint="Up to 24 characters."
      error={
        name.length > 24 ? "Shorten your name to 24 characters." : undefined
      }
    />
  );
}

export function SelectDemo() {
  const [value, setValue] = useState("weekly");
  return (
    <Select
      label="Email frequency"
      value={value}
      onValueChange={setValue}
      options={[
        { label: "Daily", value: "daily" },
        { label: "Weekly", value: "weekly" },
        { label: "Monthly", value: "monthly" },
      ]}
    />
  );
}

export function CheckboxDemo() {
  return (
    <div>
      <Checkbox label="Product updates" defaultChecked />
      <Checkbox label="Weekly summary" />
      <Checkbox label="Security alerts" defaultChecked disabled />
    </div>
  );
}

export function SwitchDemo() {
  return (
    <div>
      <Switch label="Push notifications" defaultChecked />
      <Switch label="Sound effects" />
    </div>
  );
}

export function SegmentedControlDemo() {
  const [period, setPeriod] = useState("Week");
  return (
    <SegmentedControl
      label="Time period"
      options={["Day", "Week", "Month"]}
      value={period}
      onChange={setPeriod}
    />
  );
}

export function CardDemo() {
  const [joined, setJoined] = useState(false);
  return (
    <Card>
      <strong>Weekly digest</strong>
      <p>Get a summary of your activity every Monday.</p>
      <Button
        onClick={() => setJoined(!joined)}
        variant={joined ? "secondary" : "primary"}
      >
        {joined ? "Unsubscribe" : "Subscribe"}
      </Button>
    </Card>
  );
}

export function BadgeDemo() {
  const [live, setLive] = useState(false);
  return (
    <>
      <Badge>Draft</Badge>
      <Badge tone="warning">Pending</Badge>
      <Badge tone={live ? "positive" : "negative"}>
        {live ? "Online" : "Offline"}
      </Badge>
      <Button variant="secondary" onClick={() => setLive(!live)}>
        {live ? "Disconnect" : "Connect"}
      </Button>
    </>
  );
}

export function NoticeDemo() {
  const [saved, setSaved] = useState(false);
  return (
    <>
      <Notice tone={saved ? "positive" : "warning"}>
        {saved ? "Changes saved." : "You have unsaved changes."}
      </Notice>
      <Button variant="secondary" onClick={() => setSaved(!saved)}>
        {saved ? "Undo" : "Save"}
      </Button>
    </>
  );
}

export function MetricDemo() {
  const [period, setPeriod] = useState("Week");
  return (
    <>
      <Metric
        label="Page views"
        value={period === "Week" ? "2,451" : "9,208"}
        change={period === "Week" ? 8.4 : -2.1}
      />
      <SegmentedControl
        label="Reporting period"
        options={["Week", "Month"]}
        value={period}
        onChange={setPeriod}
      />
    </>
  );
}

export function DepthBarDemo() {
  const [percent, setPercent] = useState(65);
  return (
    <div>
      <label>
        Bid volume · {percent}%
        <input
          type="range"
          value={percent}
          onChange={(e) => setPercent(e.target.valueAsNumber)}
        />
      </label>
      <DepthBar fraction={percent / 100} side="bid" />
    </div>
  );
}

export function DataTableDemo() {
  const [reverse, setReverse] = useState(false);
  const rows = [
    ["Design", 12],
    ["Engineering", 24],
    ["Support", 8],
  ];
  return (
    <DataTable caption="Team directory">
      <thead>
        <tr>
          <th scope="col" aria-sort={reverse ? "descending" : "ascending"}>
            <Button variant="quiet" onClick={() => setReverse(!reverse)}>
              Team {reverse ? "↓" : "↑"}
            </Button>
          </th>
          <th scope="col">Members</th>
        </tr>
      </thead>
      <tbody>
        {(reverse ? rows.reverse() : rows).map(([team, count]) => (
          <tr key={team}>
            <th scope="row">{team}</th>
            <td>{count}</td>
          </tr>
        ))}
      </tbody>
    </DataTable>
  );
}

export function DisclosureDemo() {
  return (
    <Disclosure title="When will I receive my report?">
      <p>Reports arrive on the first Monday of each month.</p>
    </Disclosure>
  );
}

export function DialogDemo() {
  return (
    <Dialog trigger="Open dialog" title="Export ready">
      <p>Your report is available in Downloads for 24 hours.</p>
    </Dialog>
  );
}

export function ModalDemo() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("My workspace");
  const [draft, setDraft] = useState(name);
  const close = () => setOpen(false);
  return (
    <>
      <strong>{name}</strong>
      <Button
        onClick={() => {
          setDraft(name);
          setOpen(true);
        }}
      >
        Open modal
      </Button>
      <Modal open={open} onClose={close} title="Rename workspace">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (draft.trim()) {
              setName(draft.trim());
              close();
            }
          }}
        >
          <TextField
            label="Workspace name"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            maxLength={40}
            required
          />
          <div
            style={{
              display: "flex",
              gap: 8,
              justifyContent: "flex-end",
              flexWrap: "wrap",
              marginTop: 24,
            }}
          >
            <Button variant="secondary" onClick={close}>
              Cancel
            </Button>
            <Button type="submit" disabled={!draft.trim()}>
              Save changes
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
