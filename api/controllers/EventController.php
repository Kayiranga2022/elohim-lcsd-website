<?php
class EventController {
    private $db;
    private $event;

    public function __construct($db) {
        $this->db = $db;
        $this->event = new Event($db);
    }

    public function getAll() {
        $stmt = $this->event->getAll();
        $events = [];

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $events[] = $row;
        }

        http_response_code(200);
        echo json_encode($events);
    }

    public function create() {
        $data = json_decode(file_get_contents("php://input"));

        $this->event->title = $data->title;
        $this->event->description = $data->description;
        $this->event->event_date = $data->event_date;
        $this->event->location = $data->location;
        $this->event->image = $data->image ?? '';

        if ($this->event->create()) {
            http_response_code(201);
            echo json_encode(["message" => "Event created successfully"]);
        } else {
            http_response_code(503);
            echo json_encode(["message" => "Unable to create event"]);
        }
    }
}
?>
