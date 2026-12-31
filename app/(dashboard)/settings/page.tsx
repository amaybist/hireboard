import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" description="Manage your profile and preferences." />
      <Card>
        <CardContent className="py-10 text-center text-sm text-muted-foreground">
          Settings arrive in step 9D.
        </CardContent>
      </Card>
    </>
  );
}