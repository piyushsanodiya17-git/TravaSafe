import { useState, useEffect } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Switch } from "../components/ui/switch";
import { Progress } from "../components/ui/progress";
import { Mic, AlertTriangle, CheckCircle, Activity, Shield, Volume2 } from "lucide-react";
import { toast } from "sonner";

export function AISafetyMonitor() {
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [micPermission, setMicPermission] = useState<"granted" | "denied" | "prompt">("prompt");
  const [audioLevel, setAudioLevel] = useState(0);
  const [detectedIncidents, setDetectedIncidents] = useState<
    Array<{ id: number; type: string; time: string; severity: string }>
  >([]);

  // Simulate audio monitoring
  useEffect(() => {
    if (!isMonitoring) return;

    const interval = setInterval(() => {
      const randomLevel = Math.random() * 100;
      setAudioLevel(randomLevel);

      // Simulate suspicious activity detection (10% chance)
      if (Math.random() > 0.97) {
        const incident = {
          id: Date.now(),
          type: "Unusual noise pattern detected",
          time: new Date().toLocaleTimeString(),
          severity: "medium",
        };
        setDetectedIncidents((prev) => [incident, ...prev.slice(0, 4)]);
        toast.warning("⚠️ AI Safety Alert", {
          description: "Unusual activity detected. Stay alert and stay safe.",
          duration: 5000,
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isMonitoring]);

  const requestMicPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setMicPermission("granted");
      setIsMonitoring(true);
      stream.getTracks().forEach((track) => track.stop()); // Stop the stream immediately
      toast.success("Microphone access granted. AI monitoring activated.");
    } catch (error) {
      setMicPermission("denied");
      toast.error("Microphone access denied. AI monitoring cannot function.");
    }
  };

  const toggleMonitoring = (checked: boolean) => {
    if (checked && micPermission !== "granted") {
      requestMicPermission();
    } else {
      setIsMonitoring(checked);
      if (checked) {
        toast.success("AI Safety Monitor activated");
      } else {
        toast.info("AI Safety Monitor deactivated");
      }
    }
  };

  return (
    <div className="min-h-screen p-4 space-y-6">
      <div className="pt-4">
        <h1 className="text-2xl font-bold text-gray-900">AI Safety Monitor</h1>
        <p className="text-gray-600 mt-1">Real-time audio monitoring for your safety</p>
      </div>

      {/* Monitoring Status */}
      <Card className="p-4 bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className={`p-3 rounded-full ${
                isMonitoring ? "bg-green-600 animate-pulse" : "bg-gray-400"
              }`}
            >
              <Mic className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold">AI Monitoring</h3>
              <p className="text-sm text-gray-600">
                {isMonitoring ? "Active & Listening" : "Inactive"}
              </p>
            </div>
          </div>
          <Switch checked={isMonitoring} onCheckedChange={toggleMonitoring} />
        </div>

        {isMonitoring && (
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Audio Level</span>
                <Activity className="w-4 h-4 text-purple-600" />
              </div>
              <Progress value={audioLevel} className="h-2" />
            </div>
            <Badge className="bg-green-600">
              <CheckCircle className="w-3 h-3 mr-1" />
              System Operational
            </Badge>
          </div>
        )}
      </Card>

      {/* Microphone Permission */}
      {micPermission === "prompt" && (
        <Card className="p-4 bg-yellow-50 border-yellow-200">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="font-semibold text-yellow-900 mb-1">
                Microphone Permission Required
              </h3>
              <p className="text-sm text-yellow-700 mb-3">
                The AI Safety Monitor needs microphone access to detect suspicious sounds and
                ensure your safety during travel.
              </p>
              <Button onClick={requestMicPermission} className="bg-yellow-600 hover:bg-yellow-700">
                <Mic className="w-4 h-4 mr-2" />
                Grant Microphone Access
              </Button>
            </div>
          </div>
        </Card>
      )}

      {micPermission === "denied" && (
        <Card className="p-4 bg-red-50 border-red-200">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="font-semibold text-red-900 mb-1">
                Microphone Access Denied
              </h3>
              <p className="text-sm text-red-700">
                Please enable microphone permissions in your browser settings to use AI Safety
                Monitor.
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* How It Works */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Shield className="w-5 h-5 text-indigo-600" />
          How AI Safety Works
        </h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-semibold text-indigo-600">1</span>
            </div>
            <div>
              <p className="font-medium text-sm">Continuous Monitoring</p>
              <p className="text-xs text-gray-600">
                AI analyzes ambient sounds in real-time while you travel
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-semibold text-indigo-600">2</span>
            </div>
            <div>
              <p className="font-medium text-sm">Threat Detection</p>
              <p className="text-xs text-gray-600">
                Identifies unusual patterns, distress signals, or suspicious activity
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-semibold text-indigo-600">3</span>
            </div>
            <div>
              <p className="font-medium text-sm">Instant Alerts</p>
              <p className="text-xs text-gray-600">
                Push notifications sent immediately when something fishy is detected
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-semibold text-indigo-600">4</span>
            </div>
            <div>
              <p className="font-medium text-sm">Privacy Protected</p>
              <p className="text-xs text-gray-600">
                Audio is analyzed locally on your device, not stored or transmitted
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Detected Incidents */}
      {detectedIncidents.length > 0 && (
        <Card className="p-4">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-600" />
            Recent Alerts
          </h3>
          <div className="space-y-2">
            {detectedIncidents.map((incident) => (
              <div
                key={incident.id}
                className="flex items-start gap-3 p-3 bg-orange-50 border border-orange-200 rounded-lg"
              >
                <Volume2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-medium text-sm">{incident.type}</p>
                  <p className="text-xs text-gray-600 mt-1">{incident.time}</p>
                </div>
                <Badge
                  className={
                    incident.severity === "high"
                      ? "bg-red-600"
                      : incident.severity === "medium"
                      ? "bg-orange-600"
                      : "bg-yellow-600"
                  }
                >
                  {incident.severity}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Detection Categories */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3">What We Detect</h3>
        <div className="grid grid-cols-2 gap-3">
          {[
            { name: "Distress Calls", icon: "🆘" },
            { name: "Aggressive Behavior", icon: "⚠️" },
            { name: "Unusual Patterns", icon: "🔍" },
            { name: "Emergency Signals", icon: "🚨" },
          ].map((category, idx) => (
            <div key={idx} className="p-3 bg-gray-50 rounded-lg text-center">
              <div className="text-2xl mb-1">{category.icon}</div>
              <p className="text-xs font-medium">{category.name}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Privacy Notice */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <h3 className="font-semibold mb-2 text-blue-900">Privacy & Security</h3>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• All audio processing happens on your device</li>
          <li>• No recordings are stored or transmitted</li>
          <li>• You can disable monitoring anytime</li>
          <li>• Only threat patterns are detected, not conversations</li>
        </ul>
      </Card>
    </div>
  );
}
