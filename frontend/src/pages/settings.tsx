import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings as SettingsIcon } from "lucide-react";

export default function Settings() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-2">
          Manage your account and platform integrations
        </p>
      </div>

      <Card className="border-border">
        <CardContent className="flex flex-col items-center justify-center py-16">
          <SettingsIcon className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">Settings Coming Soon</h3>
          <p className="text-muted-foreground text-center">
            Platform integrations and account settings will be available here
          </p>
        </CardContent>
      </Card>
    </div>
  );
}