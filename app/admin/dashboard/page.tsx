"use client";

import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FolderOpen, Calendar, Newspaper, Mail, FileText, UserCheck } from "lucide-react";
import AdminLayout from "@/components/management/AdminLayout";
import ProjectManager from "@/components/management/ProjectManager";
import EventManager from "@/components/management/EventManager";
import NewsManager from "@/components/management/NewsManager";
import GalleryManager from "@/components/management/GalleryManager";
import ResourceManager from "@/components/management/ResourceManager";
import ContactManager from "@/components/management/ContactManager";
import VolunteerManager from "@/components/management/VolunteerManager";
import { useRouter } from "next/navigation";

interface DashboardStats {
  projects: { total: number; active: number; completed: number };
  events: { total: number; upcoming: number }; // Corrected line
  news: { total: number; published: number };
  gallery: { total: number };
  resources: { total: number };
  contacts: { total: number; unread: number };
  volunteers: { total: number; pending: number; approved: number };
}

interface Activity {
  type: string;
  name: string;
  created_at: string;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem("admin_user");
    if (!user) {
      router.push("/admin");
    } else {
      fetchDashboardData();
    }
  }, [router]);

  const fetchDashboardData = async () => {
    try {
      // Simple API fetch without tokens
      const statsResponse = await fetch("/api/dashboard/stats");
      const activityResponse = await fetch("/api/dashboard/activity");

      if (!statsResponse.ok || !activityResponse.ok) {
        console.error("Failed to fetch dashboard data. Redirecting to login.");
        localStorage.removeItem("admin_user");
        router.push("/admin");
        return;
      }

      const statsData = await statsResponse.json();
      const activityData = await activityResponse.json();

      setStats(statsData);
      setActivities(activityData.activities || []);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "project":
        return <FolderOpen className="h-4 w-4" />;
      case "event":
        return <Calendar className="h-4 w-4" />;
      case "news":
        return <Newspaper className="h-4 w-4" />;
      case "contact":
        return <Mail className="h-4 w-4" />;
      case "user":
        return <UserCheck className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex justify-center items-center h-64">
          <div className="text-lg">Loading dashboard...</div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-600">Manage your NGO content and monitor activities</p>
        </div>

        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList className="grid w-full grid-cols-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="news">News</TabsTrigger>
            <TabsTrigger value="gallery">Gallery</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
            <TabsTrigger value="contacts">Contacts</TabsTrigger>
            <TabsTrigger value="volunteers">Volunteers</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
                  <FolderOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats?.projects?.total || 0}</div>
                  <p className="text-xs text-muted-foreground">
                    {stats?.projects?.active || 0} active, {stats?.projects?.completed || 0} completed
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Upcoming Events</CardTitle>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats?.events?.upcoming || 0}</div>
                  <p className="text-xs text-muted-foreground">out of {stats?.events?.total || 0} total events</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">New Messages</CardTitle>
                  <Mail className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats?.contacts?.unread || 0}</div>
                  <p className="text-xs text-muted-foreground">out of {stats?.contacts?.total || 0} total messages</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pending Volunteers</CardTitle>
                  <UserCheck className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats?.volunteers?.pending || 0}</div>
                  <p className="text-xs text-muted-foreground">out of {stats?.volunteers?.total || 0} total volunteers</p>
                </CardContent>
              </Card>
            </div>

            <div className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>A list of the most recent activities on your site.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {activities.length > 0 ? (
                      activities.map((activity, index) => (
                        <div key={index} className="flex items-center space-x-4">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
                            {getActivityIcon(activity.type)}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium">{activity.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(activity.created_at).toLocaleString()}
                            </p>
                          </div>
                          <div className="text-sm text-muted-foreground">{activity.type}</div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center text-muted-foreground">No recent activity.</div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="projects">
            <ProjectManager />
          </TabsContent>
          <TabsContent value="events">
            <EventManager />
          </TabsContent>
          <TabsContent value="news">
            <NewsManager />
          </TabsContent>
          <TabsContent value="gallery">
            <GalleryManager />
          </TabsContent>
          <TabsContent value="resources">
            <ResourceManager />
          </TabsContent>
          <TabsContent value="contacts">
            <ContactManager />
          </TabsContent>
          <TabsContent value="volunteers">
            <VolunteerManager />
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
}
