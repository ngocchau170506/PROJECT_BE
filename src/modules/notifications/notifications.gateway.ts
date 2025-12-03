import { Server, Socket } from "socket.io";
import { Server as HTTPServer } from 'http';

export class NotificationGateway {

    // UserID -> SocketID // User -> nhiều SocketID mở nhiều tab
    // socketID <- -> UserID
    // set chưa 1 mảng -> gias không trùng
    constructor(
        private server: Server | null = null,
        private readonly connectedUsers = new Map<string, Set<string>>(),
        private readonly socketToUser = new Map<string, string>(),
    ) { }

    initialize(httpServer: HTTPServer) {
        this.server = new Server(httpServer, { /* options */ });

        this.server.use((Socket, next) => {
            Socket.data.userId = "1234566798"
            next();
        });

        this.server.on("connection", (socket) => this.handleConnection(socket));
    }

    async handleConnection(client: Socket) {
        const userId = client.data.userId as string;
        this.connectedUsers.set(
            userId,
            this.connectedUsers.get(userId)
                ? this.connectedUsers.get(userId)!.add(client.id)
                : new Set([client.id])
        );

        this.socketToUser.set(client.id, userId);

        client.on("disconnect", () => this.handleDisconnect(client));
    }

    async handleDisconnect(client: Socket) {
    }

    async sendMessageToUser({ userId, message }: { userId: string; message: string; }) {
        const socketIds = this.connectedUsers.get(userId);

        if (socketIds) {
            for (const socketId of socketIds) {
                this.server?.to(socketId).emit("notification", message);
            }
        }
    }
}

export default new NotificationGateway();