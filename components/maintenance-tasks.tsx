"use client"

import { useState } from "react"
import { Plus, Edit2, Trash2, CheckCircle, Clock, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

interface MaintenanceTask {
  id: string
  title: string
  description: string
  zone: string
  priority: "Low" | "Medium" | "High"
  status: "Pending" | "In Progress" | "Completed"
  dueDate: string
  assignedTo?: string
  estimatedTime?: number
}

export default function MaintenanceTasks() {
  const [tasks, setTasks] = useState<MaintenanceTask[]>([
    {
      id: "1",
      title: "Inspect outfall pipes Zone A",
      description: "Visual inspection for blockages and debris",
      zone: "Zone A - Main Line",
      priority: "High",
      status: "In Progress",
      dueDate: "2024-11-08",
      assignedTo: "John Smith",
      estimatedTime: 2,
    },
    {
      id: "2",
      title: "Clear debris from main drain",
      description: "Remove accumulated silt and debris",
      zone: "Zone B - Secondary",
      priority: "Medium",
      status: "Pending",
      dueDate: "2024-11-10",
      estimatedTime: 3,
    },
    {
      id: "3",
      title: "Check pump station B",
      description: "Test pump operation and check for leaks",
      zone: "Zone C - Outfall",
      priority: "High",
      status: "Pending",
      dueDate: "2024-11-09",
      assignedTo: "Sarah Johnson",
      estimatedTime: 1.5,
    },
    {
      id: "4",
      title: "Valve maintenance Zone A",
      description: "Lubricate and test isolation valves",
      zone: "Zone A - Main Line",
      priority: "Low",
      status: "Completed",
      dueDate: "2024-11-05",
      assignedTo: "Mike Davis",
    },
  ])

  const [isOpen, setIsOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<Partial<MaintenanceTask>>({
    title: "",
    description: "",
    zone: "Zone A - Main Line",
    priority: "Medium",
    status: "Pending",
    dueDate: "",
  })

  const handleSaveTask = () => {
    if (!formData.title || !formData.dueDate) return

    if (editingId) {
      setTasks(tasks.map((t) => (t.id === editingId ? { ...t, ...formData } : t)))
      setEditingId(null)
    } else {
      const newTask: MaintenanceTask = {
        id: Date.now().toString(),
        title: formData.title || "",
        description: formData.description || "",
        zone: formData.zone || "Zone A - Main Line",
        priority: formData.priority as "Low" | "Medium" | "High",
        status: formData.status as "Pending" | "In Progress" | "Completed",
        dueDate: formData.dueDate || "",
        assignedTo: formData.assignedTo,
        estimatedTime: formData.estimatedTime,
      }
      setTasks([...tasks, newTask])
    }

    setFormData({
      title: "",
      description: "",
      zone: "Zone A - Main Line",
      priority: "Medium",
      status: "Pending",
      dueDate: "",
    })
    setIsOpen(false)
  }

  const handleEdit = (task: MaintenanceTask) => {
    setFormData(task)
    setEditingId(task.id)
    setIsOpen(true)
  }

  const handleDelete = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  const stats = {
    pending: tasks.filter((t) => t.status === "Pending").length,
    inProgress: tasks.filter((t) => t.status === "In Progress").length,
    completed: tasks.filter((t) => t.status === "Completed").length,
    highPriority: tasks.filter((t) => t.priority === "High").length,
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-red-500/20 text-red-300 border-red-500/30"
      case "Medium":
        return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30"
      case "Low":
        return "bg-green-500/20 text-green-300 border-green-500/30"
      default:
        return "bg-gray-500/20 text-gray-300"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Completed":
        return <CheckCircle className="w-4 h-4 text-green-400" />
      case "In Progress":
        return <Clock className="w-4 h-4 text-blue-400" />
      case "Pending":
        return <AlertCircle className="w-4 h-4 text-yellow-400" />
      default:
        return null
    }
  }

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Maintenance Tasks</h1>
          <p className="text-muted-foreground">Schedule and track maintenance activities</p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={() => {
                setEditingId(null)
                setFormData({
                  title: "",
                  description: "",
                  zone: "Zone A - Main Line",
                  priority: "Medium",
                  status: "Pending",
                  dueDate: "",
                })
              }}
              className="flex items-center gap-2"
            >
              <Plus size={20} />
              New Task
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>{editingId ? "Edit Task" : "Create New Task"}</DialogTitle>
              <DialogDescription>
                {editingId ? "Update task details" : "Add a new maintenance task to the schedule"}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground">Task Title</label>
                <Input
                  placeholder="e.g., Inspect outfall pipes"
                  value={formData.title || ""}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Description</label>
                <Textarea
                  placeholder="Detailed description of the maintenance task"
                  value={formData.description || ""}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="mt-1"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground">Zone</label>
                  <Select
                    value={formData.zone || "Zone A - Main Line"}
                    onValueChange={(v) => setFormData({ ...formData, zone: v })}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Zone A - Main Line">Zone A - Main</SelectItem>
                      <SelectItem value="Zone B - Secondary">Zone B - Secondary</SelectItem>
                      <SelectItem value="Zone C - Outfall">Zone C - Outfall</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground">Priority</label>
                  <Select
                    value={formData.priority || "Medium"}
                    onValueChange={(v) => setFormData({ ...formData, priority: v as any })}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Low">Low</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground">Due Date</label>
                  <Input
                    type="date"
                    value={formData.dueDate || ""}
                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                    className="mt-1"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground">Status</label>
                  <Select
                    value={formData.status || "Pending"}
                    onValueChange={(v) => setFormData({ ...formData, status: v as any })}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="In Progress">In Progress</SelectItem>
                      <SelectItem value="Completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground">Assigned To</label>
                  <Input
                    placeholder="Team member name"
                    value={formData.assignedTo || ""}
                    onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                    className="mt-1"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground">Est. Hours</label>
                  <Input
                    type="number"
                    placeholder="2.5"
                    value={formData.estimatedTime || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, estimatedTime: Number.parseFloat(e.target.value) || undefined })
                    }
                    className="mt-1"
                    step="0.5"
                  />
                </div>
              </div>
              <Button onClick={handleSaveTask} className="w-full">
                {editingId ? "Update Task" : "Create Task"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard label="Pending Tasks" value={stats.pending} color="yellow" />
        <StatCard label="In Progress" value={stats.inProgress} color="blue" />
        <StatCard label="Completed" value={stats.completed} color="green" />
        <StatCard label="High Priority" value={stats.highPriority} color="red" />
      </div>

      {/* Tasks List */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">All Tasks</h2>
        <div className="grid grid-cols-1 gap-3 max-h-[600px] overflow-y-auto">
          {tasks.map((task) => (
            <Card key={task.id} className="border border-border/50">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {getStatusIcon(task.status)}
                      <h3 className="font-semibold text-foreground">{task.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{task.description}</p>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs px-2 py-1 rounded bg-background/50">{task.zone}</span>
                      <span className={`text-xs px-2 py-1 rounded border ${getPriorityColor(task.priority)}`}>
                        {task.priority} Priority
                      </span>
                      <span className="text-xs px-2 py-1 rounded bg-background/50 text-muted-foreground">
                        Due: {task.dueDate}
                      </span>
                      {task.assignedTo && (
                        <span className="text-xs px-2 py-1 rounded bg-blue-500/10 text-blue-300">
                          👤 {task.assignedTo}
                        </span>
                      )}
                      {task.estimatedTime && (
                        <span className="text-xs px-2 py-1 rounded bg-purple-500/10 text-purple-300">
                          ⏱ {task.estimatedTime}h
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(task)}
                      className="flex items-center gap-1"
                    >
                      <Edit2 size={16} />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(task.id)}
                      className="flex items-center gap-1 text-red-400 hover:text-red-300"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

function StatCard({ label, value, color }: { label: string; value: number; color: string }) {
  const bgColor = {
    yellow: "bg-yellow-500/10 border-yellow-500/30",
    blue: "bg-blue-500/10 border-blue-500/30",
    green: "bg-green-500/10 border-green-500/30",
    red: "bg-red-500/10 border-red-500/30",
  }[color]

  const textColor = {
    yellow: "text-yellow-400",
    blue: "text-blue-400",
    green: "text-green-400",
    red: "text-red-400",
  }[color]

  return (
    <Card className={`${bgColor} border`}>
      <CardContent className="p-4">
        <p className="text-sm text-muted-foreground mb-2">{label}</p>
        <p className={`text-3xl font-bold ${textColor}`}>{value}</p>
      </CardContent>
    </Card>
  )
}
