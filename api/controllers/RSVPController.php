<?php
//require_once '../models/EventRSVP.php';

class RSVPController {
    private $db;
    private $rsvp;

    public function __construct($database) {
        $this->db = $database;
        $this->rsvp = new EventRSVP($this->db);
    }

    public function create() {
        $data = json_decode(file_get_contents("php://input"));

        if (!empty($data->event_id) && !empty($data->name) && !empty($data->email)) {
            $this->rsvp->event_id = $data->event_id;
            $this->rsvp->name = $data->name;
            $this->rsvp->email = $data->email;
            $this->rsvp->phone = $data->phone ?? '';
            $this->rsvp->guests = $data->guests ?? 0;

            if ($this->rsvp->create()) {
                http_response_code(201);
                echo json_encode(array("message" => "RSVP submitted successfully."));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Unable to submit RSVP."));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Unable to submit RSVP. Data is incomplete."));
        }
    }

    public function readByEvent($event_id) {
        $this->rsvp->event_id = $event_id;
        $stmt = $this->rsvp->readByEvent();
        $num = $stmt->rowCount();

        if ($num > 0) {
            $rsvps_arr = array();
            $rsvps_arr["records"] = array();

            while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                extract($row);
                $rsvp_item = array(
                    "id" => $id,
                    "event_id" => $event_id,
                    "name" => $name,
                    "email" => $email,
                    "phone" => $phone,
                    "guests" => $guests,
                    "status" => $status,
                    "created_at" => $created_at,
                    "event_title" => $event_title
                );
                array_push($rsvps_arr["records"], $rsvp_item);
            }

            http_response_code(200);
            echo json_encode($rsvps_arr);
        } else {
            http_response_code(404);
            echo json_encode(array("message" => "No RSVPs found."));
        }
    }

    public function exportCSV($event_id) {
        $data = $this->rsvp->exportCSV($event_id);
        
        if (!empty($data)) {
            header('Content-Type: text/csv');
            header('Content-Disposition: attachment; filename="event_rsvps.csv"');
            
            $output = fopen('php://output', 'w');
            fputcsv($output, array('Name', 'Email', 'Phone', 'Guests', 'Status', 'RSVP Date', 'Event'));
            
            foreach ($data as $row) {
                fputcsv($output, $row);
            }
            
            fclose($output);
        } else {
            http_response_code(404);
            echo json_encode(array("message" => "No RSVPs found."));
        }
    }
}
?>
