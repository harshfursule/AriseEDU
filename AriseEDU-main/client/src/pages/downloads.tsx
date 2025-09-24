import React, { useEffect, useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Download, Trash2, Play, Pause, FastForward } from 'lucide-react';
import { offlineManager } from '@/lib/offline-manager';
import { BottomNavigation } from '@/components/bottom-navigation';

export default function DownloadsPage() {
  const [videos, setVideos] = useState(offlineManager.getDownloadedVideos());
  const [progressById, setProgressById] = useState<Record<string, number>>({});
  const usage = useMemo(() => offlineManager.getVideoStorageUsage(), [videos]);

  const [currentSrc, setCurrentSrc] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const handleDownload = async () => {
    const id = `video-${Date.now()}`;
    const url = '/sample-video.mp4';
    const ok = await offlineManager.downloadVideo(id, url, (pct) => {
      setProgressById((p) => ({ ...p, [id]: pct }));
    });
    if (ok) {
      setVideos(offlineManager.getDownloadedVideos());
    } else {
      setProgressById((p) => ({ ...p, [id]: 0 }));
    }
  };

  const handlePlay = async (url: string) => {
    const src = await offlineManager.getCachedVideo(url);
    if (src) {
      setCurrentSrc(src);
      setPlaying(true);
    }
  };

  const handleRemove = async (id: string, url: string) => {
    await offlineManager.removeVideo(id, url);
    setVideos(offlineManager.getDownloadedVideos());
  };

  useEffect(() => {
    return () => {
      if (currentSrc) URL.revokeObjectURL(currentSrc);
    };
  }, [currentSrc]);

  const totalMB = (usage.totalBytes / (1024 * 1024)).toFixed(2);

  return (
    <div className="min-h-screen pb-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="px-6 py-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold">Downloads</h1>
            <p className="text-muted-foreground">Manage offline videos</p>
          </div>
          <Button onClick={handleDownload}>
            <Download className="w-4 h-4 mr-2" />
            Download demo video
          </Button>
        </div>

        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">Storage used</div>
              <div className="text-sm font-semibold">{usage.count} videos • {totalMB} MB</div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((v) => (
            <Card key={v.id}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{v.id}</span>
                  <Badge variant="secondary">{(v.size / (1024 * 1024)).toFixed(1)} MB</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {progressById[v.id] && progressById[v.id] < 100 ? (
                  <div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Downloading...</span>
                      <span>{progressById[v.id]}%</span>
                    </div>
                    <Progress value={progressById[v.id]} className="h-2" />
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <Button size="sm" onClick={() => handlePlay(v.url)}>
                      <Play className="w-4 h-4 mr-1" /> Play
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleRemove(v.id, v.url)}>
                      <Trash2 className="w-4 h-4 mr-1" /> Remove
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {currentSrc && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Player</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <video src={currentSrc} controls className="w-full rounded-lg" />
              <div className="flex items-center space-x-2">
                <Button size="sm" onClick={() => setPlaying(!playing)}>
                  {playing ? <Pause className="w-4 h-4 mr-1" /> : <Play className="w-4 h-4 mr-1" />} {playing ? 'Pause' : 'Play'}
                </Button>
                <Button size="sm" variant="outline" onClick={() => setSpeed((s) => (s >= 2 ? 1 : s + 0.25))}>
                  <FastForward className="w-4 h-4 mr-1" /> {speed}x
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <BottomNavigation currentPage="profile" />
    </div>
  );
}


