import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./components/Home";
import { EventDetails } from "./components/EventDetails";
import { CreateEvent } from "./components/CreateEvent";
import { MyEvents } from "./components/MyEvents";
import { NotFound } from "./components/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "event/:id", Component: EventDetails },
      { path: "create-event", Component: CreateEvent },
      { path: "my-events", Component: MyEvents },
      { path: "*", Component: NotFound },
    ],
  },
]);
