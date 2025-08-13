<?php
//require_once '../models/Donation.php';

class DonationController {
    private $db;
    private $donation;

    public function __construct($database) {
        $this->db = $database;
        $this->donation = new Donation($this->db);
    }

    public function create() {
        $data = json_decode(file_get_contents("php://input"));

        if (!empty($data->stripe_payment_id) && !empty($data->amount)) {
            $this->donation->stripe_payment_id = $data->stripe_payment_id;
            $this->donation->amount = $data->amount;
            $this->donation->currency = $data->currency ?? 'USD';
            $this->donation->donor_name = $data->donor_name ?? '';
            $this->donation->donor_email = $data->donor_email ?? '';
            $this->donation->donor_phone = $data->donor_phone ?? '';
            $this->donation->donation_type = $data->donation_type ?? 'one-time';
            $this->donation->project_id = $data->project_id ?? null;
            $this->donation->status = $data->status ?? 'pending';

            if ($this->donation->create()) {
                http_response_code(201);
                echo json_encode(array("message" => "Donation recorded successfully."));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Unable to record donation."));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Unable to record donation. Data is incomplete."));
        }
    }

    public function getAll() {
        $stmt = $this->donation->getAll();
        $donations = array();

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $donations[] = $row;
        }

        http_response_code(200);
        echo json_encode($donations);
    }

    public function getStats() {
        $totalDonations = $this->donation->getTotalDonations();
        
        $stmt = $this->donation->getAll();
        $totalCount = $stmt->rowCount();
        
        $recentStmt = $this->donation->getRecentDonations(5);
        $recentDonations = array();
        while ($row = $recentStmt->fetch(PDO::FETCH_ASSOC)) {
            $recentDonations[] = $row;
        }

        $projectStmt = $this->donation->getDonationsByProject();
        $projectDonations = array();
        while ($row = $projectStmt->fetch(PDO::FETCH_ASSOC)) {
            $projectDonations[] = $row;
        }

        $stats = array(
            "total_amount" => $totalDonations,
            "total_count" => $totalCount,
            "recent_donations" => $recentDonations,
            "project_donations" => $projectDonations
        );

        http_response_code(200);
        echo json_encode($stats);
    }
}
?>
