<?php
class NewsController {
    private $db;
    private $news;

    public function __construct($db) {
        $this->db = $db;
        $this->news = new News($db);
    }

    public function getAll() {
        $stmt = $this->news->getAll();
        $articles = [];

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $articles[] = $row;
        }

        http_response_code(200);
        echo json_encode($articles);
    }

    public function create() {
        $data = json_decode(file_get_contents("php://input"));

        $this->news->title = $data->title;
        $this->news->content = $data->content;
        $this->news->excerpt = $data->excerpt;
        $this->news->image = $data->image ?? '';
        $this->news->author = $data->author;
        $this->news->published_at = $data->published_at;

        if ($this->news->create()) {
            http_response_code(201);
            echo json_encode(["message" => "Article created successfully"]);
        } else {
            http_response_code(503);
            echo json_encode(["message" => "Unable to create article"]);
        }
    }
}
?>
