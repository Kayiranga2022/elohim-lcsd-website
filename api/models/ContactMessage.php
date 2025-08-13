<?php
class ContactMessage {
    private $conn;
    private $table = 'contact_messages';

    public $id;
    public $name;
    public $email;
    public $phone;
    public $subject;
    public $message;
    public $status;
    public $created_at;

    public function __construct($db) {
        $this->conn = $db;
    }

    // Create a new message
    public function create() {
        try {
            $query = "INSERT INTO {$this->table} 
                      (name, email, phone, subject, message, status, created_at)
                      VALUES (:name, :email, :phone, :subject, :message, 'unread', NOW())";

            $stmt = $this->conn->prepare($query);

            // Clean data
            $this->name = htmlspecialchars(strip_tags($this->name));
            $this->email = htmlspecialchars(strip_tags($this->email));
            $this->phone = htmlspecialchars(strip_tags($this->phone));
            $this->subject = htmlspecialchars(strip_tags($this->subject));
            $this->message = htmlspecialchars(strip_tags($this->message));

            // Bind values
            $stmt->bindParam(':name', $this->name);
            $stmt->bindParam(':email', $this->email);
            $stmt->bindParam(':phone', $this->phone);
            $stmt->bindParam(':subject', $this->subject);
            $stmt->bindParam(':message', $this->message);

            return $stmt->execute();
        } catch (PDOException $e) {
            error_log("Create Message Error: " . $e->getMessage());
            return false;
        }
    }

    // Read all messages
    public function read() {
        $query = "SELECT * FROM {$this->table} ORDER BY created_at DESC";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }

    // Read a single message by ID
    public function readSingle() {
        $query = "SELECT * FROM {$this->table} WHERE id = :id LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $this->id, PDO::PARAM_INT);
        $stmt->execute();
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // Update message status
    public function updateStatus() {
        $query = "UPDATE {$this->table} SET status = :status WHERE id = :id";
        $stmt = $this->conn->prepare($query);
        
        $stmt->bindParam(':status', $this->status);
        $stmt->bindParam(':id', $this->id, PDO::PARAM_INT);
        
        return $stmt->execute();
    }

    // Delete a message
    public function delete() {
        $query = "DELETE FROM {$this->table} WHERE id = :id";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $this->id, PDO::PARAM_INT);
        return $stmt->execute();
    }

    // Search messages by keyword
    public function search($keyword) {
        $query = "SELECT * FROM {$this->table} 
                  WHERE name LIKE :keyword OR email LIKE :keyword OR subject LIKE :keyword OR message LIKE :keyword
                  ORDER BY created_at DESC";
        $stmt = $this->conn->prepare($query);
        $keyword = "%{$keyword}%";
        $stmt->bindParam(':keyword', $keyword);
        $stmt->execute();
        return $stmt;
    }

    // Get message statistics
    public function getStats() {
        $query = "SELECT 
                    COUNT(*) as total,
                    SUM(CASE WHEN status = 'unread' THEN 1 ELSE 0 END) as unread
                  FROM {$this->table}";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
}
?>
