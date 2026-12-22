"use client";

import MeetingWorkspace from "./MeetingWorkspace";
import { analyzeMeeting } from "../modules/analysis/analysisClient";

// Подключение рабочего пространства к серверному API.
export default function LiveMeetingWorkspace() {
    return <MeetingWorkspace analyzeMeeting={analyzeMeeting} />;
}
