<?php
class Gallery {
    private $conn;
    private $table_name = "gallery";

    public $id;
    public $title;
    public $description;
    public $type; // 'image' or 'video'
    public $file_path;
    public $album_id;
    public $project_id;
    public $event_id;
    public $created_at;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function getAll() {
        $query = "SELECT g.*, a.name as album_name, p.title as project_title, e.title as event_title 
                  FROM " . $this->table_name . " g
                  LEFT JOIN albums a ON g.album_id = a.id
                  LEFT JOIN projects p ON g.project_id = p.id
                  LEFT JOIN events e ON g.event_id = e.id
                  ORDER BY g.created_at DESC";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }

    public function getByAlbum($album_id) {
        $query = "SELECT * FROM " . $this->table_name . " WHERE album_id = ? ORDER BY created_at DESC";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $album_id);
        $stmt->execute();
        return $stmt;
    }

    public function create() {
        $query = "INSERT INTO " . $this->table_name . " 
                  SET title=:title, description=:description, type=:type, 
                      file_path=:file_path, album_id=:album_id, 
                      project_id=:project_id, event_id=:event_id";
        
        $stmt = $this->conn->prepare($query);

        $stmt->bindParam(":title", $this->title);
        $stmt->bindParam(":description", $this->description);
        $stmt->bindParam(":type", $this->type);
        $stmt->bindParam(":file_path", $this->file_path);
        $stmt->bindParam(":album_id", $this->album_id);
        $stmt->bindParam(":project_id", $this->project_id);
        $stmt->bindParam(":event_id", $this->event_id);

        if ($stmt->execute()) {
            return true;
        }
        return false;
    }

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
?>
