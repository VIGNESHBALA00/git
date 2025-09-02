import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  AlertTriangle, 
  Shield, 
  MapPin,
  Clock,
  Users,
  FileText,
  Activity
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/components/AuthProvider';
import { Link } from 'react-router-dom';

const StatCard = ({ 
  title, 
  value, 
  change, 
  icon: Icon, 
  trend = 'neutral',
  className = ''
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ y: -2 }}
    transition={{ duration: 0.2 }}
  >
    <Card className={`stats-card ${className}`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {change && (
          <p className={`text-xs ${
            trend === 'up' ? 'text-alert-critical' : 
            trend === 'down' ? 'text-alert-low' : 'text-muted-foreground'
          }`}>
            {change} from last month
          </p>
        )}
      </CardContent>
    </Card>
  </motion.div>
);

const AlertCard = ({ type, location, time, severity }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    className="flex items-center justify-between p-4 bg-card border border-border/50 rounded-lg"
  >
    <div className="flex items-center gap-3">
      <AlertTriangle className={`h-4 w-4 ${
        severity === 'critical' ? 'text-alert-critical' :
        severity === 'high' ? 'text-alert-high' :
        severity === 'medium' ? 'text-alert-medium' : 'text-alert-low'
      }`} />
      <div>
        <p className="text-sm font-medium">{type}</p>
        <p className="text-xs text-muted-foreground">{location} • {time}</p>
      </div>
    </div>
    <Badge 
      variant="secondary" 
      className={
        severity === 'critical' ? 'alert-critical' :
        severity === 'high' ? 'alert-high' :
        severity === 'medium' ? 'alert-medium' : 'alert-low'
      }
    >
      {severity}
    </Badge>
  </motion.div>
);

export const Dashboard: React.FC = () => {
  const { user } = useAuth();

  const recentAlerts = [
    { type: 'High Crime Probability', location: 'Downtown District', time: '15 min ago', severity: 'critical' },
    { type: 'Patrol Route Alert', location: 'Industrial Zone', time: '32 min ago', severity: 'high' },
    { type: 'Traffic Incident', location: 'Highway 101', time: '1 hour ago', severity: 'medium' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-3xl font-bold">Welcome back, {user?.name?.split(' ')[0]}</h1>
          <p className="text-muted-foreground">
            {user?.role === 'admin' 
              ? 'Monitor system-wide crime predictions and manage operations'
              : 'Access your patrol assignments and area intelligence'
            }
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex gap-2"
        >
          <Button asChild className="btn-police">
            <Link to="/map">View Crime Map</Link>
          </Button>
          {user?.role === 'admin' && (
            <Button variant="outline" asChild>
              <Link to="/analytics">System Analytics</Link>
            </Button>
          )}
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Crime Risk Level"
          value="68%"
          change="+12%"
          icon={TrendingUp}
          trend="up"
        />
        <StatCard
          title="Active Alerts"
          value="23"
          change="+3"
          icon={AlertTriangle}
          trend="up"
        />
        <StatCard
          title="Officers On Duty"
          value="147"
          change="+5"
          icon={Shield}
          trend="neutral"
        />
        <StatCard
          title="Cases Today"
          value="12"
          change="-2"
          icon={FileText}
          trend="down"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="stats-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Recent Alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentAlerts.map((alert, index) => (
                <AlertCard key={index} {...alert} />
              ))}
              <Button variant="outline" className="w-full" asChild>
                <Link to="/alerts">View All Alerts</Link>
              </Button>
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
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/map">
                  <MapPin className="mr-2 h-4 w-4" />
                  View Crime Hotspots
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/cases">
                  <FileText className="mr-2 h-4 w-4" />
                  Manage Cases
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/analytics">
                  <TrendingUp className="mr-2 h-4 w-4" />
                  View Analytics
                </Link>
              </Button>
              {user?.role === 'admin' && (
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link to="/users">
                    <Users className="mr-2 h-4 w-4" />
                    Manage Users
                  </Link>
                </Button>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};