import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText } from "lucide-react";

const AdminAnnouncements = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Announcements</h2>
        <p className="text-muted-foreground">Manage school announcements</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Announcement Management
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Announcement management functionality will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminAnnouncements;