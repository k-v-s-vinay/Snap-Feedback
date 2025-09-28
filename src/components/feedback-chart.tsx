import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";

interface FeedbackItem {
  id: number;
  rating: number;
  comment: string;
  anonymous: boolean;
  resolved: boolean;
  createdAt: Date;
  user: string;
}

interface FeedbackChartProps {
  data: FeedbackItem[];
}

export function FeedbackChart({ data }: FeedbackChartProps) {
  // Rating distribution data
  const ratingDistribution = [1, 2, 3, 4, 5].map(rating => ({
    rating: `${rating} Star${rating !== 1 ? 's' : ''}`,
    count: data.filter(item => item.rating === rating).length
  }));

  // Weekly trend data (mock data for demo)
  const weeklyTrend = [
    { week: "Week 1", feedback: 12, resolved: 8 },
    { week: "Week 2", feedback: 18, resolved: 15 },
    { week: "Week 3", feedback: 8, resolved: 6 },
    { week: "Week 4", feedback: 22, resolved: 20 },
    { week: "Week 5", feedback: 15, resolved: 12 },
  ];

  // Status distribution
  const statusData = [
    { name: "Resolved", value: data.filter(item => item.resolved).length, color: "hsl(142 71% 45%)" },
    { name: "Pending", value: data.filter(item => !item.resolved).length, color: "hsl(38 92% 50%)" }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Rating Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Rating Distribution</CardTitle>
          <CardDescription>
            Breakdown of feedback ratings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={ratingDistribution}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="rating" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="hsl(262 83% 58%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Weekly Trend */}
      <Card>
        <CardHeader>
          <CardTitle>Weekly Trends</CardTitle>
          <CardDescription>
            Feedback submission and resolution trends
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="feedback" 
                stroke="hsl(262 83% 58%)" 
                strokeWidth={2}
                name="Feedback Received"
              />
              <Line 
                type="monotone" 
                dataKey="resolved" 
                stroke="hsl(142 71% 45%)" 
                strokeWidth={2}
                name="Feedback Resolved"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Resolution Status */}
      <Card>
        <CardHeader>
          <CardTitle>Resolution Status</CardTitle>
          <CardDescription>
            Current status of all feedback
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Average Rating Over Time */}
      <Card>
        <CardHeader>
          <CardTitle>Average Rating Trend</CardTitle>
          <CardDescription>
            Average rating performance over time
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={[
              { month: "Jan", rating: 3.8 },
              { month: "Feb", rating: 4.1 },
              { month: "Mar", rating: 3.9 },
              { month: "Apr", rating: 4.3 },
              { month: "May", rating: 4.0 },
              { month: "Jun", rating: 4.5 }
            ]}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[0, 5]} />
              <Tooltip formatter={(value) => [`${value}/5`, "Average Rating"]} />
              <Line 
                type="monotone" 
                dataKey="rating" 
                stroke="hsl(38 92% 50%)" 
                strokeWidth={3}
                dot={{ fill: "hsl(38 92% 50%)", strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}