<?php
class ProjectController {
    private $db;
    private $project;

    public function __construct($db) {
        $this->db = $db;
        $this->project = new Project($db);
    }

    public function getAll() {
        $stmt = $this->project->getAll();
        $projects = [];

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $projects[] = $row;
        }

        http_response_code(200);
        echo json_encode($projects);
    }

    public function getById($id) {
        $stmt = $this->project->getById($id);
        
        if ($stmt->rowCount() > 0) {
            $project = $stmt->fetch(PDO::FETCH_ASSOC);
            http_response_code(200);
            echo json_encode($project);
        } else {
            http_response_code(404);
            echo json_encode(["message" => "Project not found"]);
        }
    }

    public function create() {
        $data = json_decode(file_get_contents("php://input"));

        $this->project->title = $data->title;
        $this->project->description = $data->description;
        $this->project->category = $data->category;
        $this->project->location = $data->location;
        $this->project->donor = $data->donor;
        $this->project->start_date = $data->start_date;
        $this->project->end_date = $data->end_date;
        $this->project->status = $data->status;
        $this->project->images = json_encode($data->images ?? []);

        if ($this->project->create()) {
            http_response_code(201);
            echo json_encode(["message" => "Project created successfully"]);
        } else {
            http_response_code(503);
            echo json_encode(["message" => "Unable to create project"]);
        }
    }

    public function update($id) {
        $data = json_decode(file_get_contents("php://input"));

        $this->project->title = $data->title;
        $this->project->description = $data->description;
        $this->project->category = $data->category;
        $this->project->location = $data->location;
        $this->project->donor = $data->donor;
        $this->project->start_date = $data->start_date;
        $this->project->end_date = $data->end_date;
        $this->project->status = $data->status;
        $this->project->images = json_encode($data->images ?? []);

        if ($this->project->update($id)) {
            http_response_code(200);
            echo json_encode(["message" => "Project updated successfully"]);
        } else {
            http_response_code(503);
            echo json_encode(["message" => "Unable to update project"]);
        }
    }

    public function delete($id) {
        if ($this->project->delete($id)) {
            http_response_code(200);
            echo json_encode(["message" => "Project deleted successfully"]);
        } else {
            http_response_code(503);
            echo json_encode(["message" => "Unable to delete project"]);
        }
    }
}
?>
