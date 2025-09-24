import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Upload, Users, Bell, FileText, Video, Target } from 'lucide-react';
import { BottomNavigation } from '@/components/bottom-navigation';

export default function TeacherDashboard() {
  return (
    <div className="min-h-screen pb-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="px-6 py-6">
        <h1 className="text-2xl font-bold mb-4">Teacher Dashboard</h1>

        <Tabs defaultValue="content">
          <TabsList>
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
            <TabsTrigger value="messages">Messages</TabsTrigger>
          </TabsList>

          <TabsContent value="content" className="space-y-4 mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Upload Content</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <Button variant="outline"><Video className="w-4 h-4 mr-2"/>Upload Video</Button>
                  <Button variant="outline"><FileText className="w-4 h-4 mr-2"/>Upload Notes</Button>
                  <Button variant="outline"><Target className="w-4 h-4 mr-2"/>Create Quiz</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="progress" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Classroom Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <p>View student scores and completion stats (stub).</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="messages" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Send Announcement</CardTitle>
              </CardHeader>
              <CardContent>
                <Button><Bell className="w-4 h-4 mr-2"/>Notify Students</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <BottomNavigation currentPage="profile" />
    </div>
  );
}


