<?php
class GalleryController {
    private $db;
    private $gallery;
    private $album;

    public function __construct($db) {
        $this->db = $db;
        $this->gallery = new Gallery($db);
        $this->album = new Album($db);
    }

    public function getAllMedia() {
        $stmt = $this->gallery->getAll();
        $media = [];

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $media[] = $row;
        }

        http_response_code(200);
        echo json_encode($media);
    }

    public function getAllAlbums() {
        $stmt = $this->album->getAll();
        $albums = [];

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $albums[] = $row;
        }

        http_response_code(200);
        echo json_encode($albums);
    }

    public function getAlbumMedia($album_id) {
        $stmt = $this->gallery->getByAlbum($album_id);
        $media = [];

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $media[] = $row;
        }

        http_response_code(200);
        echo json_encode($media);
    }

    public function createAlbum() {
        $data = json_decode(file_get_contents("php://input"));

        $this->album->name = $data->name;
        $this->album->description = $data->description ?? '';
        $this->album->cover_image = $data->cover_image ?? '';

        if ($this->album->create()) {
            http_response_code(201);
            echo json_encode(["message" => "Album created successfully"]);
        } else {
            http_response_code(503);
            echo json_encode(["message" => "Unable to create album"]);
        }
    }

    public function uploadMedia() {
        $data = json_decode(file_get_contents("php://input"));

        $this->gallery->title = $data->title;
        $this->gallery->description = $data->description ?? '';
        $this->gallery->type = $data->type;
        $this->gallery->file_path = $data->file_path;
        $this->gallery->album_id = $data->album_id ?? null;
        $this->gallery->project_id = $data->project_id ?? null;
        $this->gallery->event_id = $data->event_id ?? null;

        if ($this->gallery->create()) {
            http_response_code(201);
            echo json_encode(["message" => "Media uploaded successfully"]);
        } else {
            http_response_code(503);
            echo json_encode(["message" => "Unable to upload media"]);
        }
    }

    public function deleteMedia($id) {
        if ($this->gallery->delete($id)) {
            http_response_code(200);
            echo json_encode(["message" => "Media deleted successfully"]);
        } else {
            http_response_code(503);
            echo json_encode(["message" => "Unable to delete media"]);
        }
    }

    public function deleteAlbum($id) {
        if ($this->album->delete($id)) {
            http_response_code(200);
            echo json_encode(["message" => "Album deleted successfully"]);
        } else {
            http_response_code(503);
            echo json_encode(["message" => "Unable to delete album"]);
        }
    }
}
?>
