import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StarRating } from "@/components/ui/star-rating";
import { StatsCard } from "@/components/ui/stats-card";
import { 
  MessageSquare, 
  Users, 
  TrendingUp, 
  CheckCircle,
  Search,
  Filter,
  Calendar,
  Star
} from "lucide-react";
import { FeedbackChart } from "@/components/feedback-chart";

// Mock data
const mockFeedback = [
  {
    id: 1,
    rating: 5,
    comment: "Excellent service! The team was very helpful and responsive.",
    anonymous: false,
    resolved: true,
    createdAt: new Date("2024-01-15T10:30:00"),
    user: "John Doe"
  },
  {
    id: 2,
    rating: 4,
    comment: "Good experience overall, but could improve the response time.",
    anonymous: false,
    resolved: false,
    createdAt: new Date("2024-01-14T15:45:00"),
    user: "Jane Smith"
  },
  {
    id: 3,
    rating: 2,
    comment: "Had some issues with the product quality. Needs improvement.",
    anonymous: true,
    resolved: false,
    createdAt: new Date("2024-01-13T09:20:00"),
    user: "Anonymous"
  },
  {
    id: 4,
    rating: 5,
    comment: "Amazing! Everything exceeded my expectations.",
    anonymous: false,
    resolved: true,
    createdAt: new Date("2024-01-12T14:10:00"),
    user: "Mike Johnson"
  },
  {
    id: 5,
    rating: 3,
    comment: "Average experience. Not bad but not great either.",
    anonymous: false,
    resolved: false,
    createdAt: new Date("2024-01-11T11:30:00"),
    user: "Sarah Wilson"
  }
];

export function AdminDashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  const [ratingFilter, setRatingFilter] = useState<string>("all");
  const [resolvedFilter, setResolvedFilter] = useState<string>("all");

  // Calculate stats
  const stats = useMemo(() => {
    const totalFeedback = mockFeedback.length;
    const averageRating = mockFeedback.reduce((acc, item) => acc + item.rating, 0) / totalFeedback;
    const resolvedCount = mockFeedback.filter(item => item.resolved).length;
    const pendingCount = totalFeedback - resolvedCount;

    return {
      totalFeedback,
      averageRating: Math.round(averageRating * 10) / 10,
      resolvedCount,
      pendingCount
    };
  }, []);

  // Filter feedback
  const filteredFeedback = useMemo(() => {
    return mockFeedback.filter(item => {
      const matchesSearch = searchTerm === "" || 
        item.comment.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.user.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesRating = ratingFilter === "all" || 
        item.rating.toString() === ratingFilter;
      
      const matchesResolved = resolvedFilter === "all" ||
        (resolvedFilter === "resolved" && item.resolved) ||
        (resolvedFilter === "pending" && !item.resolved);

      return matchesSearch && matchesRating && matchesResolved;
    });
  }, [searchTerm, ratingFilter, resolvedFilter]);

  const handleResolveToggle = (id: number) => {
    // In a real app, this would make an API call
    console.log(`Toggle resolve status for feedback ${id}`);
  };

  return (
    <div className="min-h-screen bg-muted/30 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Admin Dashboard
          </h1>
          <p className="text-muted-foreground">
            Manage and analyze customer feedback
          </p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="feedback">Feedback</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard
                title="Total Feedback"
                value={stats.totalFeedback}
                icon={MessageSquare}
                trend={{ value: 12, label: "this week" }}
                variant="default"
              />
              <StatsCard
                title="Average Rating"
                value={`${stats.averageRating}/5`}
                icon={Star}
                trend={{ value: 8, label: "this week" }}
                variant="success"
              />
              <StatsCard
                title="Resolved"
                value={stats.resolvedCount}
                icon={CheckCircle}
                trend={{ value: 5, label: "this week" }}
                variant="success"
              />
              <StatsCard
                title="Pending"
                value={stats.pendingCount}
                icon={TrendingUp}
                trend={{ value: -3, label: "this week" }}
                variant="warning"
              />
            </div>

            {/* Recent Feedback */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Feedback</CardTitle>
                <CardDescription>
                  Latest customer feedback submissions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockFeedback.slice(0, 3).map((item) => (
                    <div key={item.id} className="flex items-start gap-4 p-4 border rounded-lg">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2">
                          <StarRating rating={item.rating} readonly size="sm" />
                          <span className="text-sm text-muted-foreground">
                            by {item.user}
                          </span>
                          <Badge variant={item.resolved ? "default" : "secondary"}>
                            {item.resolved ? "Resolved" : "Pending"}
                          </Badge>
                        </div>
                        <p className="text-sm">{item.comment}</p>
                        <p className="text-xs text-muted-foreground">
                          {item.createdAt.toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="feedback" className="space-y-6">
            {/* Filters */}
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Search feedback..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={ratingFilter} onValueChange={setRatingFilter}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Filter by rating" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Ratings</SelectItem>
                      <SelectItem value="5">5 Stars</SelectItem>
                      <SelectItem value="4">4 Stars</SelectItem>
                      <SelectItem value="3">3 Stars</SelectItem>
                      <SelectItem value="2">2 Stars</SelectItem>
                      <SelectItem value="1">1 Star</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={resolvedFilter} onValueChange={setResolvedFilter}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Feedback Table */}
            <Card>
              <CardHeader>
                <CardTitle>Feedback Management</CardTitle>
                <CardDescription>
                  View and manage all customer feedback
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Rating</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>Comment</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredFeedback.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>
                          <StarRating rating={item.rating} readonly size="sm" />
                        </TableCell>
                        <TableCell className="font-medium">
                          {item.user}
                        </TableCell>
                        <TableCell className="max-w-xs truncate">
                          {item.comment}
                        </TableCell>
                        <TableCell>
                          {item.createdAt.toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <Badge variant={item.resolved ? "default" : "secondary"}>
                            {item.resolved ? "Resolved" : "Pending"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button
                            size="sm"
                            variant={item.resolved ? "outline" : "default"}
                            onClick={() => handleResolveToggle(item.id)}
                          >
                            {item.resolved ? "Unresolve" : "Resolve"}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <FeedbackChart data={mockFeedback} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}