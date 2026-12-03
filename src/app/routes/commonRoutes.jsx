import Chat from "../../features/chats/ui/pages/Chat";
import Home from "../../features/dashboard/ui/pages/Home";
import Setting from "../../features/settings/ui/pages/Setting";

export let CommonRoutes = [
    {
        path: '',
        element: <Home />,
    },
    {
        path: '/home/chat',
        element: <Chat />,
    }, {
        path: '/home/setting',
        element: <Setting />,
    },
    //  {
    //     path: '',
    //     element: <Home />,
    // }
]