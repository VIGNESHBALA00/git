import React from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar,
  Download,
  Filter,
  AlertTriangle,
  Shield,
  MapPin,
  Clock
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

// Mock analytics data
const crimeData = [
  { month: 'Jan', theft: 45, assault: 12, vandalism: 23, burglary: 8 },
  { month: 'Feb', theft: 52, assault: 15, vandalism: 19, burglary: 11 },
  { month: 'Mar', theft: 38, assault: 8, vandalism: 25, burglary: 6 },
  { month: 'Apr', theft: 61, assault: 18, vandalism: 22, burglary: 13 },
  { month: 'May', theft: 44, assault: 11, vandalism: 28, burglary: 9 },
  { month: 'Jun', theft: 67, assault: 21, vandalism: 31, burglary: 15 },
];

const predictionData = [
  { time: '00:00', predicted: 15, actual: 12 },
  { time: '04:00', predicted: 8, actual: 9 },
  { time: '08:00', predicted: 25, actual: 23 },
  { time: '12:00', predicted: 35, actual: 31 },
  { time: '16:00', predicted: 42, actual: 38 },
  { time: '20:00', predicted: 38, actual: 41 },
];

const crimeTypeData = [
  { name: 'Theft', value: 40, color: '#ef4444' },
  { name: 'Vandalism', value: 25, color: '#f97316' },
  { name: 'Assault', value: 15, color: '#eab308' },
  { name: 'Burglary', value: 12, color: '#22c55e' },
  { name: 'Other', value: 8, color: '#6b7280' },
];

const StatCard = ({ title, value, change, icon: Icon, trend = 'neutral' }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ y: -2 }}
    transition={{ duration: 0.2 }}
  >
    <Card className="stats-card">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {change && (
          <div className="flex items-center gap-1 text-xs">
            {trend === 'up' ? (
              <TrendingUp className="h-3 w-3 text-alert-critical" />
            ) : trend === 'down' ? (
              <TrendingDown className="h-3 w-3 text-alert-low" />
            ) : null}
            <span className={
              trend === 'up' ? 'text-alert-critical' :
              trend === 'down' ? 'text-alert-low' : 'text-muted-foreground'
            }>
              {change} from last month
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  </motion.div>
);

export const Analytics: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-3xl font-bold">Crime Analytics</h1>
          <p className="text-muted-foreground">
            Predictive analysis and crime trends visualization
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex gap-2"
        >
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <Calendar className="mr-2 h-4 w-4" />
            Date Range
          </Button>
          <Button className="btn-police" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </motion.div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Prediction Accuracy"
          value="87.3%"
          change="+2.4%"
          icon={TrendingUp}
          trend="up"
        />
        <StatCard
          title="Risk Areas"
          value="23"
          change="+5"
          icon={AlertTriangle}
          trend="up"
        />
        <StatCard
          title="Prevention Rate"
          value="72%"
          change="+8%"
          icon={Shield}
          trend="up"
        />
        <StatCard
          title="Response Time"
          value="4.2 min"
          change="-0.8 min"
          icon={Clock}
          trend="down"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="stats-card">
            <CardHeader>
              <CardTitle>Monthly Crime Trends</CardTitle>
              <p className="text-sm text-muted-foreground">
                Crime incidents by category over the past 6 months
              </p>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={crimeData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  <Bar dataKey="theft" fill="hsl(var(--alert-critical))" name="Theft" />
                  <Bar dataKey="assault" fill="hsl(var(--alert-high))" name="Assault" />
                  <Bar dataKey="vandalism" fill="hsl(var(--alert-medium))" name="Vandalism" />
                  <Bar dataKey="burglary" fill="hsl(var(--alert-low))" name="Burglary" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="stats-card">
            <CardHeader>
              <CardTitle>Prediction vs Reality</CardTitle>
              <p className="text-sm text-muted-foreground">
                AI prediction accuracy throughout the day
              </p>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={predictionData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="predicted" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={3}
                    name="AI Prediction"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="actual" 
                    stroke="hsl(var(--accent))" 
                    strokeWidth={3}
                    name="Actual Incidents"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="stats-card">
            <CardHeader>
              <CardTitle>Crime Distribution</CardTitle>
              <p className="text-sm text-muted-foreground">
                Crime types by percentage
              </p>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={crimeTypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {crimeTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {crimeTypeData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: item.color }}
                      />
                      <span>{item.name}</span>
                    </div>
                    <span className="font-medium">{item.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2"
        >
          <Card className="stats-card h-full">
            <CardHeader>
              <CardTitle>Key Insights</CardTitle>
              <p className="text-sm text-muted-foreground">
                AI-generated analysis and recommendations
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-alert-critical/10 border border-alert-critical/20 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-alert-critical mt-0.5" />
                  <div>
                    <h4 className="font-medium text-alert-critical">Critical Alert</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      Downtown district shows 35% increase in theft incidents. Recommend increased patrols during 4-8 PM.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                <div className="flex items-start gap-3">
                  <TrendingUp className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <h4 className="font-medium text-primary">Positive Trend</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      Vandalism incidents decreased by 18% in residential areas following increased community engagement.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg">
                <div className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <h4 className="font-medium text-accent">Recommendation</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      Deploy additional resources to Industrial Zone between 10 PM - 2 AM based on predictive model.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};