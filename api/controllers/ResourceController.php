<?php

// ===========================================
// Resource Class (Model)
// Handles all database interactions for resources
// ===========================================
class Resource {
    // Database connection and table name
    private $conn;
    private $table_name = "resources";

    // Object properties
    public $id;
    public $title;
    public $description;
    public $category;
    public $file_path;
    public $file_type;
    public $file_size;
    public $created_at;

    // Constructor to set up the database connection
    public function __construct($db) {
        $this->conn = $db;
    }

    // Read all resources from the database
    public function getAll() {
        $query = "SELECT * FROM " . $this->table_name . " ORDER BY created_at DESC";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }

    // Read resources by category
    public function getByCategory($category) {
        $query = "SELECT * FROM " . $this->table_name . " WHERE category = ? ORDER BY created_at DESC";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $category);
        $stmt->execute();
        return $stmt;
    }

    // Create a new resource record
    public function create() {
        $query = "INSERT INTO " . $this->table_name . "
                  SET title=:title, description=:description, category=:category,
                  file_path=:file_path, file_type=:file_type, file_size=:file_size";

        $stmt = $this->conn->prepare($query);

        // Bind parameters
        $stmt->bindParam(":title", $this->title);
        $stmt->bindParam(":description", $this->description);
        $stmt->bindParam(":category", $this->category);
        $stmt->bindParam(":file_path", $this->file_path);
        $stmt->bindParam(":file_type", $this->file_type);
        $stmt->bindParam(":file_size", $this->file_size);

        // Execute the query
        if ($stmt->execute()) {
            return true;
        }
        return false;
    }

    // Update an existing resource record
    public function update() {
        $query = "UPDATE " . $this->table_name . "
                  SET title=:title, description=:description, category=:category,
                  file_path=:file_path, file_type=:file_type, file_size=:file_size
                  WHERE id=:id";

        $stmt = $this->conn->prepare($query);

        // Bind parameters
        $stmt->bindParam(":title", $this->title);
        $stmt->bindParam(":description", $this->description);
        $stmt->bindParam(":category", $this->category);
        $stmt->bindParam(":file_path", $this->file_path);
        $stmt->bindParam(":file_type", $this->file_type);
        $stmt->bindParam(":file_size", $this->file_size);
        $stmt->bindParam(":id", $this->id);

        // Execute the query
        if ($stmt->execute()) {
            return true;
        }
        return false;
    }

    // Delete a resource record by id
    public function delete($id) {
        $query = "DELETE FROM " . $this->table_name . " WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $id);

        if ($stmt->execute()) {
            return true;
        }
        return false;
    }
}


// ===========================================
// ResourceController Class
// Handles the application logic and API responses
// ===========================================
class ResourceController {
    private $db;
    private $resource;

    public function __construct($db) {
        $this->db = $db;
        $this->resource = new Resource($db);
    }

    // Get all resources
    public function getAll() {
        $stmt = $this->resource->getAll();
        $resources = [];

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $resources[] = $row;
        }

        http_response_code(200);
        echo json_encode($resources);
    }

    // Get resources by category
    public function getByCategory($category) {
        $stmt = $this->resource->getByCategory($category);
        $resources = [];

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $resources[] = $row;
        }

        http_response_code(200);
        echo json_encode($resources);
    }

    // Create a new resource
    public function create() {
        // Read JSON input from the request body
        $data = json_decode(file_get_contents("php://input"));

        // Set resource object properties from the input data
        $this->resource->title = $data->title ?? '';
        $this->resource->description = $data->description ?? '';
        $this->resource->category = $data->category ?? '';
        $this->resource->file_path = $data->file_path ?? '';
        $this->resource->file_type = $data->file_type ?? '';
        $this->resource->file_size = $data->file_size ?? 0;

        if ($this->resource->create()) {
            http_response_code(201);
            echo json_encode(["message" => "Resource uploaded successfully"]);
        } else {
            http_response_code(503);
            echo json_encode(["message" => "Unable to upload resource"]);
        }
    }

    // Update an existing resource
    public function update($id) {
        // Read JSON input from the request body
        $data = json_decode(file_get_contents("php://input"));

        // Set resource object properties from the input data
        $this->resource->id = $id;
        $this->resource->title = $data->title ?? '';
        $this->resource->description = $data->description ?? '';
        $this->resource->category = $data->category ?? '';
        $this->resource->file_path = $data->file_path ?? '';
        $this->resource->file_type = $data->file_type ?? '';
        $this->resource->file_size = $data->file_size ?? 0;

        if ($this->resource->update()) {
            http_response_code(200);
            echo json_encode(["message" => "Resource updated successfully"]);
        } else {
            http_response_code(503);
            echo json_encode(["message" => "Unable to update resource"]);
        }
    }

    // Delete a resource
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
