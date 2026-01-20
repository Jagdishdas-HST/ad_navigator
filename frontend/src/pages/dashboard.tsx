import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { StatCard } from "@/components/stat-card";
import { Target, TrendingUp, DollarSign, MousePointerClick } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Dashboard() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["api", "stats"],
    queryFn: async () => {
      console.log("[Dashboard] Fetching stats");
      const res = await apiRequest("/api/stats");
      return res.json();
    },
  });

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const ctr = stats?.performance?.clicks && stats?.performance?.impressions
    ? ((stats.performance.clicks / stats.performance.impressions) * 100).toFixed(2)
    : "0.00";

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Overview of your advertising performance
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Campaigns"
          value={stats?.campaigns?.total || 0}
          icon={Target}
        />
        <StatCard
          title="Active Ads"
          value={stats?.ads?.active || 0}
          icon={TrendingUp}
        />
        <StatCard
          title="Total Spend"
          value={`$${Number(stats?.performance?.spend || 0).toLocaleString()}`}
          icon={DollarSign}
        />
        <StatCard
          title="Click Rate"
          value={`${ctr}%`}
          icon={MousePointerClick}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Performance Metrics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Impressions</span>
              <span className="font-semibold">
                {Number(stats?.performance?.impressions || 0).toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Clicks</span>
              <span className="font-semibold">
                {Number(stats?.performance?.clicks || 0).toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Conversions</span>
              <span className="font-semibold">
                {Number(stats?.performance?.conversions || 0).toLocaleString()}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader>
            <CardTitle>Budget Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Total Budget</span>
              <span className="font-semibold">
                ${Number(stats?.budget?.total || 0).toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Spent</span>
              <span className="font-semibold">
                ${Number(stats?.budget?.spent || 0).toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Remaining</span>
              <span className="font-semibold text-green-500">
                ${(Number(stats?.budget?.total || 0) - Number(stats?.budget?.spent || 0)).toLocaleString()}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}