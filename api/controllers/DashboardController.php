<?php
/* require_once '../models/Project.php';
require_once '../models/Event.php';
require_once '../models/News.php';
require_once '../models/Gallery.php';
require_once '../models/Resource.php';
require_once '../models/ContactMessage.php';
require_once '../models/Volunteer.php';
*/
class DashboardController {
    private $db;

    public function __construct($database) {
        $this->db = $database;
    }

    public function getStats() {
        $project = new Project($this->db);
        $event = new Event($this->db);
        $news = new News($this->db);
        $gallery = new Gallery($this->db);
        $resource = new Resource($this->db);
        $contact = new ContactMessage($this->db);
        $volunteer = new Volunteer($this->db);

        $stats = array(
            "projects" => $project->getStats(),
            "events" => $event->getStats(),
            "news" => $news->getStats(),
            "gallery" => $gallery->getStats(),
            "resources" => $resource->getStats(),
            "contacts" => $contact->getStats(),
            "volunteers" => $volunteer->getStats()
        );

        http_response_code(200);
        echo json_encode($stats);
    }

    public function getRecentActivity() {
        $query = "
            (SELECT 'project' as type, title as name, created_at FROM projects ORDER BY created_at DESC LIMIT 5)
            UNION ALL
            (SELECT 'event' as type, title as name, created_at FROM events ORDER BY created_at DESC LIMIT 5)
            UNION ALL
            (SELECT 'news' as type, title as name, created_at FROM news ORDER BY created_at DESC LIMIT 5)
            UNION ALL
            (SELECT 'contact' as type, CONCAT(name, ' - ', subject) as name, created_at FROM contact_messages ORDER BY created_at DESC LIMIT 5)
            ORDER BY created_at DESC LIMIT 10
        ";
        
        $stmt = $this->db->prepare($query);
        $stmt->execute();
        
        $activities = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        http_response_code(200);
        echo json_encode(array("activities" => $activities));
    }
}
?>
