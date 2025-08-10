import java.io.*;
import java.net.*;
import java.util.Scanner;

public class ChatClient {
    private static final String DEFAULT_SERVER_HOST = "localhost";
    private static final int DEFAULT_SERVER_PORT = 12345;
    
    private Socket socket;
    private PrintWriter out;
    private BufferedReader in;
    private Scanner scanner;
    private String username;
    
    public static void main(String[] args) {
        String host = DEFAULT_SERVER_HOST;
        int port = DEFAULT_SERVER_PORT;
        
        if (args.length > 0) {
            host = args[0];
        }
        if (args.length > 1) {
            try {
                port = Integer.parseInt(args[1]);
            } catch (NumberFormatException e) {
                System.err.println("Invalid port number. Using default port " + DEFAULT_SERVER_PORT);
            }
        }
        
        new ChatClient().start(host, port);
    }
    
    public void start(String host, int port) {
        scanner = new Scanner(System.in);
        
        try {
            System.out.println("Connecting to chat server at " + host + ":" + port + "...");
            socket = new Socket(host, port);
            out = new PrintWriter(socket.getOutputStream(), true);
            in = new BufferedReader(new InputStreamReader(socket.getInputStream()));
            
            System.out.println("Connected successfully!");
            
            // Start message receiver thread
            Thread receiverThread = new Thread(new MessageReceiver());
            receiverThread.setDaemon(true);
            receiverThread.start();
            
            // Main input loop
            handleUserInput();
            
        } catch (IOException e) {
            System.err.println("Connection error: " + e.getMessage());
            System.err.println("Make sure the server is running at " + host + ":" + port);
        } finally {
            closeResources();
        }
    }
    
    private void handleUserInput() {
        System.out.println("Type your messages below. Type /quit to exit, /users to see connected users, /pm username message for private messages");
        
        String input;
        while (true) {
            input = scanner.nextLine();
            
            if (input.equalsIgnoreCase("/quit")) {
                out.println("/quit");
                break;
            } else if (input.equalsIgnoreCase("/help")) {
                showHelp();
            } else {
                out.println(input);
            }
        }
    }
    
    private void showHelp() {
        System.out.println("=== Chat Commands ===");
        System.out.println("/quit - Exit the chat");
        System.out.println("/users - Show connected users count");
        System.out.println("/pm username message - Send private message");
        System.out.println("/help - Show this help");
    }
    
    private void closeResources() {
        try {
            if (socket != null) socket.close();
            if (out != null) out.close();
            if (in != null) in.close();
            if (scanner != null) scanner.close();
        } catch (IOException e) {
            System.err.println("Error closing resources: " + e.getMessage());
        }
    }
    
    private class MessageReceiver implements Runnable {
        @Override
        public void run() {
            try {
                String serverMessage;
                while ((serverMessage = in.readLine()) != null) {
                    System.out.println(serverMessage);
                }
            } catch (IOException e) {
                if (!socket.isClosed()) {
                    System.err.println("Connection lost: " + e.getMessage());
                }
            }
        }
    }
}
