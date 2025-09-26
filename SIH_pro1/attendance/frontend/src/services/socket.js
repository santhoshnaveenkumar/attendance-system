import { useSocket } from '../context/SocketContext';

export const useAttendanceUpdates = (callback) => {
  const socket = useSocket();
  
  useEffect(() => {
    if (socket) {
      socket.on('attendance-updated', callback);
      return () => socket.off('attendance-updated');
    }
  }, [socket, callback]);
};

export const useTaskUpdates = (callback) => {
  const socket = useSocket();
  
  useEffect(() => {
    if (socket) {
      socket.on('new-task', callback);
      return () => socket.off('new-task');
    }
  }, [socket, callback]);
};