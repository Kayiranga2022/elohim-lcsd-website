<?php
class News {
    private $conn;
    private $table_name = "news";

    public $id;
    public $title;
    public $content;
    public $excerpt;
    public $image;
    public $author;
    public $published_at;
    public $created_at;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function getAll() {
        $query = "SELECT * FROM " . $this->table_name . " ORDER BY published_at DESC";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }

    public function create() {
        $query = "INSERT INTO " . $this->table_name . " 
                  SET title=:title, content=:content, excerpt=:excerpt, 
                      image=:image, author=:author, published_at=:published_at";
        
        $stmt = $this->conn->prepare($query);

        $stmt->bindParam(":title", $this->title);
        $stmt->bindParam(":content", $this->content);
        $stmt->bindParam(":excerpt", $this->excerpt);
        $stmt->bindParam(":image", $this->image);
        $stmt->bindParam(":author", $this->author);
        $stmt->bindParam(":published_at", $this->published_at);

        if ($stmt->execute()) {
            return true;
        }
        return false;
    }
}
?>
