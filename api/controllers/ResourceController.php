<?php
class ResourceController {
    private $db;
    private $resource;

    public function __construct($db) {
        $this->db = $db;
        $this->resource = new Resource($db);
    }

    public function getAll() {
        $stmt = $this->resource->getAll();
        $resources = [];

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $resources[] = $row;
        }

        http_response_code(200);
        echo json_encode($resources);
    }

    public function getByCategory($category) {
        $stmt = $this->resource->getByCategory($category);
        $resources = [];

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $resources[] = $row;
        }

        http_response_code(200);
        echo json_encode($resources);
    }

    public function create() {
        $data = json_decode(file_get_contents("php://input"));

        $this->resource->title = $data->title;
        $this->resource->description = $data->description ?? '';
        $this->resource->category = $data->category;
        $this->resource->file_path = $data->file_path;
        $this->resource->file_type = $data->file_type;
        $this->resource->file_size = $data->file_size ?? 0;

        if ($this->resource->create()) {
            http_response_code(201);
            echo json_encode(["message" => "Resource uploaded successfully"]);
        } else {
            http_response_code(503);
            echo json_encode(["message" => "Unable to upload resource"]);
        }
    }

    public function delete($id) {
        if ($this->resource->delete($id)) {
            http_response_code(200);
            echo json_encode(["message" => "Resource deleted successfully"]);
        } else {
            http_response_code(503);
            echo json_encode(["message" => "Unable to delete resource"]);
        }
    }
}
?>
