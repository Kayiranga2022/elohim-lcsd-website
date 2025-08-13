<?php
class Donation {
    private $conn;
    private $table_name = "donations";

    public $id;
    public $stripe_payment_id;
    public $amount;
    public $currency;
    public $donor_name;
    public $donor_email;
    public $donor_phone;
    public $donation_type;
    public $project_id;
    public $status;
    public $created_at;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function create() {
        $query = "INSERT INTO " . $this->table_name . " 
                  SET stripe_payment_id=:stripe_payment_id, amount=:amount, currency=:currency,
                      donor_name=:donor_name, donor_email=:donor_email, donor_phone=:donor_phone,
                      donation_type=:donation_type, project_id=:project_id, status=:status";
        
        $stmt = $this->conn->prepare($query);

        $stmt->bindParam(":stripe_payment_id", $this->stripe_payment_id);
        $stmt->bindParam(":amount", $this->amount);
        $stmt->bindParam(":currency", $this->currency);
        $stmt->bindParam(":donor_name", $this->donor_name);
        $stmt->bindParam(":donor_email", $this->donor_email);
        $stmt->bindParam(":donor_phone", $this->donor_phone);
        $stmt->bindParam(":donation_type", $this->donation_type);
        $stmt->bindParam(":project_id", $this->project_id);
        $stmt->bindParam(":status", $this->status);

        if ($stmt->execute()) {
            return true;
        }
        return false;
    }

    public function getAll() {
        $query = "SELECT d.*, p.title as project_title 
                  FROM " . $this->table_name . " d
                  LEFT JOIN projects p ON d.project_id = p.id
                  ORDER BY d.created_at DESC";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }

    public function getTotalDonations() {
        $query = "SELECT SUM(amount) as total FROM " . $this->table_name . " WHERE status = 'completed'";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        return $row['total'] ?? 0;
    }

    public function getDonationsByProject() {
        $query = "SELECT p.title, SUM(d.amount) as total_amount, COUNT(d.id) as donation_count
                  FROM " . $this->table_name . " d
                  JOIN projects p ON d.project_id = p.id
                  WHERE d.status = 'completed'
                  GROUP BY p.id, p.title
                  ORDER BY total_amount DESC";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }

    public function getRecentDonations($limit = 10) {
        $query = "SELECT d.*, p.title as project_title 
                  FROM " . $this->table_name . " d
                  LEFT JOIN projects p ON d.project_id = p.id
                  WHERE d.status = 'completed'
                  ORDER BY d.created_at DESC
                  LIMIT " . $limit;
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }
}
?>
