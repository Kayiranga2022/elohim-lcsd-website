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
    public function update($id) {
    $data = json_decode(file_get_contents("php://input"));

    $this->event->id = $id;
    $this->event->title = $data->title;
    $this->event->description = $data->description;
    $this->event->event_date = $data->event_date;
    $this->event->location = $data->location;
    $this->event->image = $data->image ?? '';

    $query = "UPDATE events SET title=:title, description=:description, event_date=:event_date, location=:location, image=:image WHERE id=:id";
    $stmt = $this->db->prepare($query);
    $stmt->bindParam(":title", $this->event->title);
    $stmt->bindParam(":description", $this->event->description);
    $stmt->bindParam(":event_date", $this->event->event_date);
    $stmt->bindParam(":location", $this->event->location);
    $stmt->bindParam(":image", $this->event->image);
    $stmt->bindParam(":id", $id);

    if($stmt->execute()) {
        http_response_code(200);
        echo json_encode(["message" => "Event updated successfully"]);
    } else {
        http_response_code(503);
        echo json_encode(["message" => "Unable to update event"]);
    }
}

public function delete($id) {
    $query = "DELETE FROM events WHERE id=:id";
    $stmt = $this->db->prepare($query);
    $stmt->bindParam(":id", $id);

    if($stmt->execute()) {
        http_response_code(200);
        echo json_encode(["message" => "Event deleted successfully"]);
    } else {
        http_response_code(503);
        echo json_encode(["message" => "Unable to delete event"]);
    }
}

}
?>
