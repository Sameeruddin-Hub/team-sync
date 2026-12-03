import { Building, CircleUserRound, File, Files, FileUser, LayoutDashboard, LayoutDashboardIcon, ListTodo, MessageCircle, Settings, User2Icon } from "lucide-react";

export let employeeNavigation = [
    {
        path: '/home',
        title: 'Dashboard',
        icon: <LayoutDashboardIcon />
    },
    {
        path: '/home/myTask',
        title: 'My Task',
        icon: <ListTodo />
    }, {
        path: '/home/chat',
        title: 'Chat',
        icon: <MessageCircle />
    }, {
        path: '/home/attendance',
        title: 'Attendance',
        icon: <FileUser />
    },
    {
        path: '/home/profile',
        title: 'Profile',
        icon: <CircleUserRound />
    }, {
        path: '/home/settings',
        title: 'Settings',
        icon: <Settings />
    },
]

export let adminNavigation = [
    {
        path: '/home',
        title: 'Dashboard',
        icon: <LayoutDashboard />
    },
    {
        path: '/home/task',
        title: 'Task',
        icon: <ListTodo />
    }, {
        path: '/home/chat',
        title: 'Chat',
        icon: <MessageCircle />
    }, {
        path: '/home/deparment',
        title: 'Deparments',
        icon: <Building />
    }, {
        path: '/home/employee',
        title: 'Employee',
        icon: <User2Icon />
    },
    {
        path: '/home/document',
        title: 'Documents',
        icon: <Files />
    }, {
        path: '/home/setting',
        title: 'Settings',
        icon: <Settings />
    },
]