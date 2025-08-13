<?php

class VolunteerController {
    private $db;
    private $volunteer;

    public function __construct($database) {
        $this->db = $database;
        $this->volunteer = new Volunteer($this->db);
    }

    // Handles POST requests to create a new volunteer application
    public function create() {
        // Read JSON data from the request body
        $data = json_decode(file_get_contents("php://input"));

        // Check if required data is present
        if (!empty($data->name) && !empty($data->email)) {
            // Set the volunteer object properties from the input data
            $this->volunteer->name = $data->name;
            $this->volunteer->email = $data->email;
            $this->volunteer->phone = $data->phone ?? '';
            $this->volunteer->skills = $data->skills ?? '';
            $this->volunteer->availability = $data->availability ?? '';
            $this->volunteer->experience = $data->experience ?? '';
            $this->volunteer->motivation = $data->motivation ?? '';

            // Attempt to create the new record
            if ($this->volunteer->create()) {
                http_response_code(201); // Created
                echo json_encode(array("message" => "Volunteer application submitted successfully."));
            } else {
                http_response_code(503); // Service Unavailable
                echo json_encode(array("message" => "Unable to submit application."));
            }
        } else {
            http_response_code(400); // Bad Request
            echo json_encode(array("message" => "Unable to submit application. Data is incomplete."));
        }
    }

    // Handles GET requests for all volunteers
    public function read() {
        $stmt = $this->volunteer->read();
        $num = $stmt->rowCount();
        
        $volunteers_arr = array();
        $volunteers_arr["records"] = array();
        
        // Fetch all rows and build the array
        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            extract($row);
            $volunteer_item = array(
                "id" => $id,
                "name" => $name,
                "email" => $email,
                "phone" => $phone,
                "skills" => $skills,
                "availability" => $availability,
                "experience" => $experience,
                "motivation" => $motivation,
                "status" => $status,
                "created_at" => $created_at
            );
            array_push($volunteers_arr["records"], $volunteer_item);
        }

        http_response_code(200); // OK
        echo json_encode($volunteers_arr);
    }

    // Handles GET requests for a single volunteer by ID
    public function readById($id) {
        $this->volunteer->id = $id;

        if ($this->volunteer->readOne()) {
            $volunteer_item = array(
                "id" => $this->volunteer->id,
                "name" => $this->volunteer->name,
                "email" => $this->volunteer->email,
                "phone" => $this->volunteer->phone,
                "skills" => $this->volunteer->skills,
                "availability" => $this->volunteer->availability,
                "experience" => $this->volunteer->experience,
                "motivation" => $this->volunteer->motivation,
                "status" => $this->volunteer->status,
                "created_at" => $this->volunteer->created_at
            );

            http_response_code(200); // OK
            echo json_encode($volunteer_item);
        } else {
            http_response_code(404); // Not Found
            echo json_encode(array("message" => "Volunteer not found."));
        }
    }

    // Handles PUT requests to update a volunteer's status
    public function updateStatus($id) {
        $data = json_decode(file_get_contents("php://input"));

        // Ensure the ID from the URL matches the ID in the request body
        $this->volunteer->id = $id;
        $this->volunteer->status = $data->status;

        if ($this->volunteer->updateStatus()) {
            http_response_code(200); // OK
            echo json_encode(array("message" => "Volunteer status updated."));
        } else {
            http_response_code(503); // Service Unavailable
            echo json_encode(array("message" => "Unable to update volunteer status."));
        }
    }

    // Handles DELETE requests to remove a volunteer record
    public function delete($id) {
        $this->volunteer->id = $id;

        if ($this->volunteer->delete()) {
            http_response_code(200); // OK
            echo json_encode(array("message" => "Volunteer record deleted."));
        } else {
            http_response_code(503); // Service Unavailable
            echo json_encode(array("message" => "Unable to delete volunteer record."));
        }
    }
}
?>
