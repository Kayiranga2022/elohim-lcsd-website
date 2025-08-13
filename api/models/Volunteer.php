<?php
class Volunteer {
    private $conn;
    private $table = 'volunteers';

    public $id;
    public $name;
    public $email;
    public $phone;
    public $skills;
    public $availability;
    public $experience;
    public $motivation;
    public $status;
    public $created_at;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function create() {
        $query = "INSERT INTO " . $this->table . " 
                 SET name=:name, email=:email, phone=:phone, skills=:skills, 
                     availability=:availability, experience=:experience, motivation=:motivation, status='pending'";

        $stmt = $this->conn->prepare($query);

        $this->name = htmlspecialchars(strip_tags($this->name));
        $this->email = htmlspecialchars(strip_tags($this->email));
        $this->phone = htmlspecialchars(strip_tags($this->phone));
        $this->skills = htmlspecialchars(strip_tags($this->skills));
        $this->availability = htmlspecialchars(strip_tags($this->availability));
        $this->experience = htmlspecialchars(strip_tags($this->experience));
        $this->motivation = htmlspecialchars(strip_tags($this->motivation));

        $stmt->bindParam(':name', $this->name);
        $stmt->bindParam(':email', $this->email);
        $stmt->bindParam(':phone', $this->phone);
        $stmt->bindParam(':skills', $this->skills);
        $stmt->bindParam(':availability', $this->availability);
        $stmt->bindParam(':experience', $this->experience);
        $stmt->bindParam(':motivation', $this->motivation);

        return $stmt->execute();
    }

    public function read() {
        $query = "SELECT * FROM " . $this->table . " ORDER BY created_at DESC";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }

    public function updateStatus() {
        $query = "UPDATE " . $this->table . " SET status=:status WHERE id=:id";
        $stmt = $this->conn->prepare($query);
        
        $stmt->bindParam(':status', $this->status);
        $stmt->bindParam(':id', $this->id);
        
        return $stmt->execute();
    }

    public function getStats() {
        $query = "SELECT 
                    COUNT(*) as total,
                    SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending,
                    SUM(CASE WHEN status = 'approved' THEN 1 ELSE 0 END) as approved
                  FROM " . $this->table;
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
}
?>
