<?php
//require_once '../models/ContactMessage.php';

class ContactController {
    private $db;
    private $contactMessage;

    public function __construct($database) {
        $this->db = $database;
        $this->contactMessage = new ContactMessage($this->db);
    }

    public function create() {
        $data = json_decode(file_get_contents("php://input"));

        if (!empty($data->name) && !empty($data->email) && !empty($data->message)) {
            $this->contactMessage->name = $data->name;
            $this->contactMessage->email = $data->email;
            $this->contactMessage->phone = $data->phone ?? '';
            $this->contactMessage->subject = $data->subject ?? '';
            $this->contactMessage->message = $data->message;

            if ($this->contactMessage->create()) {
                http_response_code(201);
                echo json_encode(array("message" => "Contact message sent successfully."));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Unable to send message."));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Unable to send message. Data is incomplete."));
        }
    }

    public function read() {
        $stmt = $this->contactMessage->read();
        $num = $stmt->rowCount();

        if ($num > 0) {
            $messages_arr = array();
            $messages_arr["records"] = array();

            while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                extract($row);
                $message_item = array(
                    "id" => $id,
                    "name" => $name,
                    "email" => $email,
                    "phone" => $phone,
                    "subject" => $subject,
                    "message" => $message,
                    "status" => $status,
                    "created_at" => $created_at
                );
                array_push($messages_arr["records"], $message_item);
            }

            http_response_code(200);
            echo json_encode($messages_arr);
        } else {
            http_response_code(404);
            echo json_encode(array("message" => "No messages found."));
        }
    }

    public function updateStatus() {
        $data = json_decode(file_get_contents("php://input"));

        $this->contactMessage->id = $data->id;
        $this->contactMessage->status = $data->status;

        if ($this->contactMessage->updateStatus()) {
            http_response_code(200);
            echo json_encode(array("message" => "Message status updated."));
        } else {
            http_response_code(503);
            echo json_encode(array("message" => "Unable to update message status."));
        }
    }
}
?>
