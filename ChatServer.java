import java.io.*;
import java.net.*;
import java.util.*;
import java.util.concurrent.*;

public class ChatServer {
    private static final int PORT = 12345;
    private final Set<ClientHandler> clientHandlers = ConcurrentHashMap.newKeySet();
    private final ExecutorService threadPool = Executors.newCachedThreadPool();
    
    public static void main(String[] args) {
        new ChatServer().start();
    }
    
    public void start() {
        System.out.println("Chat server starting on port " + PORT + "...");
        
        try (ServerSocket serverSocket = new ServerSocket(PORT)) {
            System.out.println("Server started successfully. Waiting for clients...");
            
            while (true) {
                Socket clientSocket = serverSocket.accept();
                System.out.println("New client connected: " + clientSocket.getInetAddress());
                
                ClientHandler handler = new ClientHandler(clientSocket, this);
                clientHandlers.add(handler);
                threadPool.execute(handler);
            }
        } catch (IOException e) {
            System.err.println("Server error: " + e.getMessage());
            e.printStackTrace();
        } finally {
            threadPool.shutdown();
        }
    }
    
    public void broadcastMessage(String message, ClientHandler sender) {
        for (ClientHandler client : clientHandlers) {
            if (client != sender) {
                client.sendMessage(message);
            }
        }
    }
    
    public void broadcastUserList() {
        StringBuilder userList = new StringBuilder("USERS:");
        for (ClientHandler client : clientHandlers) {
            userList.append(" ").append(client.getUsername());
        }
        broadcastToAll(userList.toString());
    }
    
    public void broadcastToAll(String message) {
        for (ClientHandler client : clientHandlers) {
            client.sendMessage(message);
        }
    }
    
    public void removeClient(ClientHandler client) {
        clientHandlers.remove(client);
        System.out.println("Client disconnected: " + client.getUsername());
        broadcastMessage("Server: " + client.getUsername() + " has left the chat", null);
        broadcastUserList();
    }
    
    public int getConnectedClientCount() {
        return clientHandlers.size();
    }
    
    private static class ClientHandler implements Runnable {
        private final Socket socket;
        private final ChatServer server;
        private PrintWriter out;
        private BufferedReader in;
        private String username;
        
        public ClientHandler(Socket socket, ChatServer server) {
            this.socket = socket;
            this.server = server;
        }
        
        @Override
        public void run() {
            try {
                in = new BufferedReader(new InputStreamReader(socket.getInputStream()));
                out = new PrintWriter(socket.getOutputStream(), true);
                
                // Get username from client
                out.println("Enter your username:");
                username = in.readLine();
                
                if (username == null || username.trim().isEmpty()) {
                    username = "Anonymous" + System.currentTimeMillis();
                }
                
                System.out.println("User registered: " + username);
                server.broadcastMessage("Server: " + username + " has joined the chat", this);
                server.broadcastUserList();
                
                String message;
                while ((message = in.readLine()) != null) {
                    if (message.equalsIgnoreCase("/quit")) {
                        break;
                    } else if (message.equalsIgnoreCase("/users")) {
                        out.println("Connected users: " + server.getConnectedClientCount());
                    } else if (message.startsWith("/pm ")) {
                        handlePrivateMessage(message);
                    } else {
                        server.broadcastMessage(username + ": " + message, this);
                    }
                }
            } catch (IOException e) {
                System.err.println("Error handling client: " + e.getMessage());
            } finally {
                try {
                    socket.close();
                } catch (IOException e) {
                    System.err.println("Error closing socket: " + e.getMessage());
                }
                server.removeClient(this);
            }
        }
        
        private void handlePrivateMessage(String message) {
            String[] parts = message.split(" ", 3);
            if (parts.length < 3) {
                out.println("Usage: /pm username message");
                return;
            }
            
            String targetUser = parts[1];
            String privateMessage = parts[2];
            
            for (ClientHandler client : server.clientHandlers) {
                if (client.getUsername().equalsIgnoreCase(targetUser)) {
                    client.sendMessage("[PM from " + username + "]: " + privateMessage);
                    out.println("[PM to " + targetUser + "]: " + privateMessage);
                    return;
                }
            }
            
            out.println("User " + targetUser + " not found");
        }
        
        public void sendMessage(String message) {
            out.println(message);
        }
        
        public String getUsername() {
            return username;
        }
    }
}
