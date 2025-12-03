import { HttpResponseDto } from "@/common";
import { Exception } from "@tsed/exceptions";
import { io } from "socket.io-client";

export class NotificationsController {
    constructor() {}

    async testSocket() {
        const socket = io("http://localhost:3000", {
            transports: ['websocket'],
            withCredentials: true,
            timeout: 20000,
            forceNew: true,
        });

        socket.on("connect", () => {
            console.log(`~ notifications.controller.ts:8 ~ NotificationsController ~ testSocket ~ socket connected:`, socket);
        });

        socket.on("message", (data) => {
            console.log(`~ notifications.controller.ts:9 ~ NotificationsController ~ testSocket ~ data:`, data);
        });
        
        const result = {
            status: true,
            message: "Socket test initiated",
        };

        if (result instanceof Exception) {
            return new HttpResponseDto().exception(result);
        }

        return new HttpResponseDto().success<any>({
            success: true,
            data: result,
        });
    }
}