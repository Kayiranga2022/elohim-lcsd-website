<?php
// controllers/DonationController.php

// This file assumes the Donation model has corresponding methods for
// getAll(), getById($id), create(), update(), and delete($id).

class DonationController {
    private $db;
    private $donation;

    /**
     * Constructor to initialize the database connection and Donation model.
     * @param PDO $database The database connection object.
     */
    public function __construct($database) {
        $this->db = $database;
        $this->donation = new Donation($this->db);
    }

    /**
     * Creates a new donation record.
     * Handles a POST request by decoding the JSON body, validating required
     * fields, and then calling the create method on the Donation model.
     */
    public function create() {
        // Read the raw JSON input from the request body.
        $data = json_decode(file_get_contents("php://input"));

        // Check for required data fields. If they are missing, return a 400 error.
        // This is a common source of '400 Bad Request' errors.
        if (empty($data->stripe_payment_id) || empty($data->amount)) {
            http_response_code(400); // Bad Request
            echo json_encode(array("message" => "Unable to record donation. Missing required data: 'stripe_payment_id' or 'amount'."));
            return; // Stop execution
        }

        // Set donation properties from the input data. Use null coalescing
        // to provide default values for optional fields if they are not provided.
        $this->donation->stripe_payment_id = $data->stripe_payment_id;
        $this->donation->amount = $data->amount;
        $this->donation->currency = $data->currency ?? 'USD';
        $this->donation->donor_name = $data->donor_name ?? '';
        $this->donation->donor_email = $data->donor_email ?? '';
        $this->donation->donor_phone = $data->donor_phone ?? '';
        $this->donation->donation_type = $data->donation_type ?? 'one-time';
        $this->donation->project_id = $data->project_id ?? null;
        $this->donation->status = $data->status ?? 'pending';

        // Attempt to create the record in the database.
        if ($this->donation->create()) {
            http_response_code(201); // Created
            echo json_encode(array("message" => "Donation recorded successfully."));
        } else {
            http_response_code(503); // Service Unavailable
            echo json_encode(array("message" => "Unable to record donation. A database error occurred."));
        }
    }

    /**
     * Retrieves a single donation by its ID.
     * Handles a GET request with an ID parameter.
     * @param int $id The ID of the donation to retrieve.
     */
    public function getById($id) {
        $donation = $this->donation->getById($id);

        if ($donation) {
            http_response_code(200); // OK
            echo json_encode($donation);
        } else {
            http_response_code(404); // Not Found
            echo json_encode(array("message" => "Donation not found."));
        }
    }

    /**
     * Retrieves all donation records.
     * Handles a GET request and returns a JSON array of all donations.
     */
    public function getAll() {
        $stmt = $this->donation->getAll();
        $donations = [];

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $donations[] = $row;
        }

        http_response_code(200); // OK
        echo json_encode($donations);
    }
    
    /**
     * Retrieves the most recent donation records.
     * You can call this with a query parameter for a dynamic limit, e.g., /donations/recent?limit=10.
     * If no limit is provided, it defaults to 5.
     */
    public function getRecent($limit = 5) {
        $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : $limit;
        
        $stmt = $this->donation->getRecentDonations($limit);
        $recentDonations = [];
        
        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $recentDonations[] = $row;
        }
        
        http_response_code(200);
        echo json_encode($recentDonations);
    }

    /**
     * Updates an existing donation record.
     * Handles a PUT request, decodes the JSON body, and calls the update method.
     * @param int $id The ID of the donation to update.
     */
    public function update($id) {
        // Decode JSON input from the request body.
        $data = json_decode(file_get_contents("php://input"));
        
        // Before updating, fetch the existing donation to preserve existing values.
        $existingDonation = $this->donation->getById($id);
        if (!$existingDonation) {
            http_response_code(404);
            echo json_encode(array("message" => "Donation to update not found."));
            return;
        }

        // Set ID and properties to be updated. Use null coalescing to only
        // update fields that are present in the request body.
        $this->donation->id = $id;
        $this->donation->stripe_payment_id = $data->stripe_payment_id ?? $existingDonation['stripe_payment_id'];
        $this->donation->amount = $data->amount ?? $existingDonation['amount'];
        $this->donation->currency = $data->currency ?? $existingDonation['currency'];
        $this->donation->donor_name = $data->donor_name ?? $existingDonation['donor_name'];
        $this->donation->donor_email = $data->donor_email ?? $existingDonation['donor_email'];
        $this->donation->donor_phone = $data->donor_phone ?? $existingDonation['donor_phone'];
        $this->donation->donation_type = $data->donation_type ?? $existingDonation['donation_type'];
        $this->donation->project_id = $data->project_id ?? $existingDonation['project_id'];
        $this->donation->status = $data->status ?? $existingDonation['status'];

        // Attempt to update the record in the database.
        if ($this->donation->update()) {
            http_response_code(200); // OK
            echo json_encode(array("message" => "Donation updated successfully."));
        } else {
            http_response_code(503); // Service Unavailable
            echo json_encode(array("message" => "Unable to update donation. A database error occurred."));
        }
    }

    /**
     * Deletes a donation record by its ID.
     * Handles a DELETE request with an ID parameter.
     * @param int $id The ID of the donation to delete.
     */
    public function delete($id) {
        // Set ID to delete.
        $this->donation->id = $id;

        // Attempt to delete the record.
        if ($this->donation->delete()) {
            http_response_code(200); // OK
            echo json_encode(array("message" => "Donation deleted successfully."));
        } else {
            http_response_code(503); // Service Unavailable
            echo json_encode(array("message" => "Unable to delete donation. A database error occurred."));
        }
    }
    
    /**
     * Retrieves various statistics about donations.
     */
    public function getStats() {
        $totalDonations = $this->donation->getTotalDonations();
        $stmt = $this->donation->getAll();
        $totalCount = $stmt->rowCount();
        
        $recentStmt = $this->donation->getRecentDonations(5);
        $recentDonations = [];
        while ($row = $recentStmt->fetch(PDO::FETCH_ASSOC)) {
            $recentDonations[] = $row;
        }

        $projectStmt = $this->donation->getDonationsByProject();
        $projectDonations = [];
        while ($row = $projectStmt->fetch(PDO::FETCH_ASSOC)) {
            $projectDonations[] = $row;
        }

        $stats = [
            "total_amount" => $totalDonations,
            "total_count" => $totalCount,
            "recent_donations" => $recentDonations,
            "project_donations" => $projectDonations
        ];

        http_response_code(200);
        echo json_encode($stats);
    }
}
