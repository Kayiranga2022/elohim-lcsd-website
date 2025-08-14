<?php
class NewsController {
    private $db;
    private $news;

    public function __construct($db) {
        $this->db = $db;
        $this->news = new News($db);
    }

    /**
     * Read - Fetches all news articles.
     */
    public function getAll() {
        $stmt = $this->news->getAll();
        $articles = [];

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $articles[] = $row;
        }

        http_response_code(200);
        echo json_encode($articles);
    }

    /**
     * Read - Fetches a single news article by its ID.
     * @param int $id The ID of the news article to fetch.
     */
    public function getOne($id) {
        $this->news->id = $id;
        $this->news->getOne();

        if ($this->news->title != null) {
            // Create an array to hold the article data
            $article_arr = [
                "id" => $this->news->id,
                "title" => $this->news->title,
                "content" => $this->news->content,
                "excerpt" => $this->news->excerpt,
                "image" => $this->news->image,
                "author" => $this->news->author,
                "published_at" => $this->news->published_at,
                "created_at" => $this->news->created_at
            ];

            http_response_code(200);
            echo json_encode($article_arr);
        } else {
            http_response_code(404);
            echo json_encode(["message" => "Article not found"]);
        }
    }

    /**
     * Create - Creates a new news article from POST data.
     */
    public function create() {
        $data = json_decode(file_get_contents("php://input"));

        // Validate required fields
        if (
            !empty($data->title) &&
            !empty($data->content) &&
            !empty($data->author) &&
            !empty($data->published_at)
        ) {
            $this->news->title = $data->title;
            $this->news->content = $data->content;
            $this->news->excerpt = $data->excerpt ?? ''; // Allow excerpt to be optional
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
        } else {
            http_response_code(400);
            echo json_encode(["message" => "Unable to create article. Data is incomplete."]);
        }
    }

    /**
     * Update - Updates an existing news article by its ID.
     * @param int $id The ID of the news article to update.
     */
    public function update($id) {
        $data = json_decode(file_get_contents("php://input"));

        // Set the ID to be updated
        $this->news->id = $id;

        // Set the new properties
        $this->news->title = $data->title;
        $this->news->content = $data->content;
        $this->news->excerpt = $data->excerpt;
        $this->news->image = $data->image;
        $this->news->author = $data->author;
        $this->news->published_at = $data->published_at;

        if ($this->news->update()) {
            http_response_code(200);
            echo json_encode(["message" => "Article updated successfully"]);
        } else {
            http_response_code(503);
            echo json_encode(["message" => "Unable to update article"]);
        }
    }

    /**
     * Delete - Deletes a news article by its ID.
     * @param int $id The ID of the news article to delete.
     */
    public function delete($id) {
        $this->news->id = $id;

        if ($this->news->delete()) {
            http_response_code(200);
            echo json_encode(["message" => "Article deleted successfully"]);
        } else {
            http_response_code(503);
            echo json_encode(["message" => "Unable to delete article"]);
        }
    }
}
?>
