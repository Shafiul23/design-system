import React, { useState } from "react";
import {
  CardHeader,
  CardBody,
  CardFooter,
  ButtonLink,
  Link,
  ThemeSwitch,
  Tooltip,
  Popover,
  Spinner,
  Toast,
  EmptyState,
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
  Avatar,
  Breadcrumbs,
  Divider,
  Pagination,
  Progress,
  RadioGroup,
  Skeleton,
  Slider,
  Tabs,
  TextArea,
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
      labelPlacement="inline"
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
      <CardHeader>
        <strong>Weekly digest</strong>
      </CardHeader>
      <CardBody>Get a summary of your activity every Monday.</CardBody>
      <CardFooter>
        <Button
          onClick={() => setJoined(!joined)}
          variant={joined ? "secondary" : "primary"}
        >
          {joined ? "Unsubscribe" : "Subscribe"}
        </Button>
      </CardFooter>
    </Card>
  );
}

export function BadgeDemo() {
  const [live, setLive] = useState(false);
  return (
    <>
      <Badge variant="outlined" size="small">
        Draft
      </Badge>
      <Badge variant="solid" tone="warning">
        Pending
      </Badge>
      <Badge indicator tone={live ? "positive" : "negative"}>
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

export function TextAreaDemo() {
  const [text, set] = useState("");
  return (
    <TextArea
      label="Feedback"
      placeholder="What would you improve?"
      value={text}
      onChange={(e) => set(e.target.value)}
      hint={text.length + " / 120 characters"}
      error={
        text.length > 120
          ? "Remove " + (text.length - 120) + " characters"
          : undefined
      }
    />
  );
}
export function RadioGroupDemo() {
  const [value, set] = useState("weekly");
  return (
    <RadioGroup
      label="Email digest"
      value={value}
      onChange={set}
      options={[
        { label: "Every morning", value: "daily" },
        { label: "Once a week", value: "weekly" },
        { label: "Never", value: "off" },
      ]}
    />
  );
}
export function SliderDemo() {
  const [volume, set] = useState(65);
  return (
    <Slider
      label="Volume"
      step={5}
      value={volume}
      onChange={set}
      format={(n) => n + "%"}
    />
  );
}
export function ProgressDemo() {
  const [done, set] = useState(2);
  return (
    <div style={{ width: "min(100%, 320px)", display: "grid", gap: 20 }}>
      <Progress
        label={"Uploading files · " + done + " of 5"}
        value={done}
        max={5}
      />
      <Button
        variant="secondary"
        onClick={() => set(done === 5 ? 0 : done + 1)}
      >
        {done === 5 ? "Restart" : "Upload next"}
      </Button>
    </div>
  );
}
export function TabsDemo() {
  const [value, set] = useState("profile");
  return (
    <Tabs
      label="Account settings"
      value={value}
      onChange={set}
      items={[
        {
          id: "profile",
          label: "Profile",
          content: <TextField label="Public name" defaultValue="Alex" />,
        },
        {
          id: "privacy",
          label: "Privacy",
          content: <Switch label="Show profile" defaultChecked />,
        },
        {
          id: "alerts",
          label: "Alerts",
          content: <Checkbox label="Email updates" />,
        },
      ]}
    />
  );
}
export function PaginationDemo() {
  const [page, set] = useState(1);
  const entries = ["Draft", "In review", "Published"];
  return (
    <div style={{ display: "grid", justifyItems: "center", gap: 16 }}>
      <strong>{entries[page - 1]}</strong>
      <Pagination
        label="Article status"
        page={page}
        pages={entries.length}
        onChange={set}
      />
    </div>
  );
}
export function BreadcrumbsDemo() {
  return (
    <Breadcrumbs
      items={[
        { label: "Introduction", href: "#introduction" },
        { label: "Tokens", href: "#tokens" },
      ]}
      current="Breadcrumbs"
    />
  );
}
export function AvatarDemo() {
  return (
    <>
      <Avatar name="Sam Lee" size={32} />
      <Avatar name="Jules" size={48} />
      <Avatar name="Alex Morgan" size={64} />
    </>
  );
}
export function DividerDemo() {
  return (
    <div style={{ display: "grid", gap: 16, width: "min(100%,320px)" }}>
      <Button>Continue with email</Button>
      <Divider label="or" />
      <Button variant="secondary">Use a passkey</Button>
    </div>
  );
}
export function SkeletonDemo() {
  const [loading, set] = useState(true);
  return (
    <div style={{ display: "grid", width: "min(100%,320px)", gap: 20 }}>
      <div
        aria-busy={loading}
        style={{ display: "flex", alignItems: "center", gap: 12 }}
      >
        {loading ? (
          <>
            <Skeleton shape="circle" height={48} />
            <div style={{ display: "grid", flex: 1, gap: 8 }}>
              <Skeleton width="55%" />
              <Skeleton lines={2} animation="pulse" />
            </div>
          </>
        ) : (
          <>
            <Avatar name="Alex Morgan" size={48} />
            <div>
              Alex Morgan
              <br />
              Product designer
            </div>
          </>
        )}
      </div>
      <Button variant="secondary" onClick={() => set(!loading)}>
        {loading ? "Show content" : "Show placeholder"}
      </Button>
    </div>
  );
}

export function ButtonLinkDemo() {
  return (
    <ButtonLink href="#card" shape="pill" trailingIcon="→">
      Explore cards
    </ButtonLink>
  );
}

export function LinkDemo() {
  return <Link href="#button">Browse button variants</Link>;
}

export function ThemeSwitchDemo() {
  const [theme, set] = useState<"dark" | "light">("light");
  const toggleTheme = () => set(theme === "light" ? "dark" : "light");
  return (
    <ThemeSwitch
      theme={theme}
      onToggle={toggleTheme}
      label="Preview dark mode"
    />
  );
}

export function TooltipDemo() {
  return (
    <Tooltip content="Keep a local copy" delay={250}>
      <Button variant="secondary">Download copy</Button>
    </Tooltip>
  );
}

export function PopoverDemo() {
  return (
    <Popover
      label="Sharing details"
      trigger={<Button variant="secondary">Who can view?</Button>}
    >
      <strong>Only invited members</strong>
      <p>People need an invitation to open this workspace.</p>
      <Link href="#link">View link options</Link>
    </Popover>
  );
}

export function SpinnerDemo() {
  return <Spinner label="Loading files" size="large" />;
}

export function ToastDemo() {
  const [visible, set] = useState(false);
  return visible ? (
    <Toast tone="positive" onDismiss={() => set(false)}>
      Preferences saved
    </Toast>
  ) : (
    <Button onClick={() => set(true)}>Save preferences</Button>
  );
}

export function EmptyStateDemo() {
  const [saved, set] = useState(false);
  return saved ? (
    <Button onClick={() => set(false)}>Clear saved items</Button>
  ) : (
    <EmptyState
      title="No saved items"
      action={<Button onClick={() => set(true)}>Save first item</Button>}
    >
      Save an item to find it here later.
    </EmptyState>
  );
}
