import { io } from 'socket.io-client';
import MainApi from 'src/constants/addresses/apis/main.api';

// Опции для подключения сокета
const options = {
    "force new connection": true,
    reconnectionAttempts: "Infinity",
    timeout: 10000,
    transports: ["websocket"]
};

const socket = io(MainApi.messenger_server, options);

export const SocketConnection = () => {
    if(socket.disconnected){
        socket.connect();
    }
}

export default socket;