<?php
class EventRSVP {
    private $conn;
    private $table = 'event_rsvps';

    public $id;
    public $event_id;
    public $name;
    public $email;
    public $phone;
    public $guests;
    public $status;
    public $created_at;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function create() {
        $query = "INSERT INTO " . $this->table . " 
                 SET event_id=:event_id, name=:name, email=:email, phone=:phone, guests=:guests, status='confirmed'";

        $stmt = $this->conn->prepare($query);

        $this->name = htmlspecialchars(strip_tags($this->name));
        $this->email = htmlspecialchars(strip_tags($this->email));
        $this->phone = htmlspecialchars(strip_tags($this->phone));

        $stmt->bindParam(':event_id', $this->event_id);
        $stmt->bindParam(':name', $this->name);
        $stmt->bindParam(':email', $this->email);
        $stmt->bindParam(':phone', $this->phone);
        $stmt->bindParam(':guests', $this->guests);

        return $stmt->execute();
    }

    public function readByEvent() {
        $query = "SELECT r.*, e.title as event_title 
                 FROM " . $this->table . " r 
                 LEFT JOIN events e ON r.event_id = e.id 
                 WHERE r.event_id = :event_id 
                 ORDER BY r.created_at DESC";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':event_id', $this->event_id);
        $stmt->execute();
        return $stmt;
    }

    public function exportCSV($event_id) {
        $query = "SELECT r.name, r.email, r.phone, r.guests, r.status, r.created_at, e.title as event_title
                 FROM " . $this->table . " r 
                 LEFT JOIN events e ON r.event_id = e.id 
                 WHERE r.event_id = :event_id 
                 ORDER BY r.created_at DESC";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':event_id', $event_id);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}
?>
