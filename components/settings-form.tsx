"use client";

import { useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { FilterSelect } from "@/components/filter-select";
import { Toggle } from "@/components/toggle";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const themeOptions = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

export function SettingsForm() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const [name, setName] = useState("Amay");
  const [email, setEmail] = useState("amay@example.com");
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [reminders, setReminders] = useState(true);
  const [digest, setDigest] = useState(false);
  const [saved, setSaved] = useState(false);

  function save(e: React.FormEvent) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <form onSubmit={save} className="max-w-2xl space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>How you appear in the dashboard.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-1.5 text-sm font-medium">
            Name
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="space-y-1.5 text-sm font-medium">
            Email
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label className="space-y-1.5 text-sm font-medium sm:col-span-2">
            Role
            <Input value="Admin" disabled />
          </label>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Choose what you want to hear about.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Row title="New applications" text="Email me when someone applies.">
            <Toggle checked={emailAlerts} onChange={setEmailAlerts} label="New applications" />
          </Row>
          <Row title="Interview reminders" text="Remind me one hour before an interview.">
            <Toggle checked={reminders} onChange={setReminders} label="Interview reminders" />
          </Row>
          <Row title="Weekly digest" text="A summary of hiring activity every Monday.">
            <Toggle checked={digest} onChange={setDigest} label="Weekly digest" />
          </Row>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>Pick a colour theme for the dashboard.</CardDescription>
        </CardHeader>
        <CardContent>
          <FilterSelect
            label="Theme"
            value={mounted ? (theme ?? "system") : "system"}
            onChange={setTheme}
            options={themeOptions}
          />
        </CardContent>
      </Card>

      <div className="flex items-center gap-3">
        <Button type="submit">Save changes</Button>
        {saved && (
          <span className="animate-in fade-in text-sm text-emerald-600 dark:text-emerald-400">
            Saved (demo only, nothing is stored)
          </span>
        )}
      </div>
    </form>
  );
}

function Row({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-muted-foreground">{text}</p>
      </div>
      {children}
    </div>
  );
}