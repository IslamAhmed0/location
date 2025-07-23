import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway()
export class LocationGateway {
  @WebSocketServer()
  server: Server;

  broadcastNewLocation(location: any) {
    this.server.emit('newLocation', location);
  }
}
