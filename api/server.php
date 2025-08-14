<?php
// CRITICAL: Ensure there is NO whitespace, newlines, or characters
// before this opening PHP tag. This can cause the "Unexpected token '<'" error.

// Start output buffering to capture ALL output.
ob_start();

// Enable detailed error reporting for debugging
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Set headers for CORS and JSON content type
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// ===========================================
// Custom Shutdown Function
// This is the most reliable way to catch fatal errors that halt script execution.
// It will run at the end of the script, regardless of how the script ends.
// ===========================================
register_shutdown_function(function() {
    $error = error_get_last();
    // Check if the last error was a fatal error.
    if ($error && in_array($error['type'], [E_ERROR, E_PARSE, E_CORE_ERROR, E_COMPILE_ERROR, E_RECOVERABLE_ERROR])) {
        // If a fatal error occurred, clear ALL buffered output to remove any stray HTML.
        ob_clean();
        http_response_code(500);
        echo json_encode([
            "message" => "A fatal server error occurred.",
            "error" => $error['message'],
            "file" => $error['file'],
            "line" => $error['line']
        ]);
        // Stop execution to prevent any further code from running.
        exit();
    }
    // Flush the output buffer if no fatal error occurred.
    ob_end_flush();
});

// Handle preflight requests for CORS
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit(0);
}

// ===========================================
// Main application logic
// ===========================================
try {
    // Including the database config and all models/controllers
    require_once 'config/database.php';
    require_once 'models/Project.php';
    require_once 'models/Event.php';
    require_once 'models/News.php';
    require_once 'models/Gallery.php';
    require_once 'models/Album.php';
    // The Resource class is already included in ResourceController.php,
    // so we will not include it here to avoid a duplicate class error.
    require_once 'models/ContactMessage.php';
    require_once 'models/Volunteer.php';
    require_once 'models/EventRSVP.php';
    require_once 'models/Donation.php';
    require_once 'controllers/ProjectController.php';
    require_once 'controllers/EventController.php';
    require_once 'controllers/NewsController.php';
    require_once 'controllers/GalleryController.php';
    require_once 'controllers/ResourceController.php';
    require_once 'controllers/ContactController.php';
    require_once 'controllers/VolunteerController.php';
    require_once 'controllers/RSVPController.php';
    require_once 'controllers/DashboardController.php';
    require_once 'controllers/DonationController.php';

    // Initialize a database connection
    $database = new Database();
    $db = $database->getConnection();

    // Get the full URI and parse the path
    $requestUri = $_SERVER['REQUEST_URI'];
    $path = parse_url($requestUri, PHP_URL_PATH);

    // Define the base API path. This helps in cases where the project is not in the root directory.
    $baseApiPath = '/elohim-lcsd-website/api';

    // Check if the path starts with our base API path and remove it
    if (strpos($path, $baseApiPath) === 0) {
        $path = substr($path, strlen($baseApiPath));
    }

    // Trim leading/trailing slashes and split the path into parts
    $path_parts = explode('/', trim($path, '/'));

    // Get the endpoint, id, and action from the path parts
    $endpoint = $path_parts[0] ?? '';
    $id = $path_parts[1] ?? null;
    $action = $path_parts[2] ?? null;

    // Get the request method
    $request_method = $_SERVER['REQUEST_METHOD'];

    switch ($endpoint) {
        case 'projects':
            $controller = new ProjectController($db);
            switch ($request_method) {
                case 'GET':
                    if ($id) {
                        $controller->getById($id);
                    } else {
                        $controller->getAll();
                    }
                    break;
                case 'POST':
                    $controller->create();
                    break;
                case 'PUT':
                    if ($id) {
                        $controller->update($id);
                    }
                    break;
                case 'DELETE':
                    if ($id) {
                        $controller->delete($id);
                    }
                    break;
            }
            break;

        case 'events':
            $controller = new EventController($db);
            switch ($request_method) {
                case 'GET':
                    if ($id) $controller->getById($id);
                    else $controller->getAll();
                    break;
                case 'POST':
                    $controller->create();
                    break;
                case 'PUT':
                    if ($id) $controller->update($id);
                    break;
                case 'DELETE':
                    if ($id) $controller->delete($id);
                    break;
            }
            break;

        case 'news':
            $controller = new NewsController($db);
            switch ($request_method) {
                case 'GET':
                    if ($id) {
                        $controller->getOne($id);
                    } else {
                        $controller->getAll();
                    }
                    break;
                case 'POST':
                    $controller->create();
                    break;
                case 'PUT':
                    if ($id) {
                        $controller->update($id);
                    }
                    break;
                case 'DELETE':
                    if ($id) {
                        $controller->delete($id);
                    }
                    break;
            }
            break;

        case 'gallery':
            $controller = new GalleryController($db);
            switch ($request_method) {
                case 'GET':
                    if ($id && $action === 'media') {
                        // e.g. /gallery/1/media
                        $controller->getAlbumMedia($id);
                    } else {
                        // e.g. /gallery or /gallery/media
                        $controller->getAllMedia();
                    }
                    break;
                case 'POST':
                    // e.g. /gallery
                    $controller->uploadMedia();
                    break;
                case 'PUT':
                    // e.g. /gallery/1
                    if ($id) {
                        $controller->updateMedia($id);
                    }
                    break;
                case 'DELETE':
                    // e.g. /gallery/1
                    if ($id) {
                        $controller->deleteMedia($id);
                    }
                    break;
            }
            break;

        case 'albums':
            $controller = new GalleryController($db);
            switch ($request_method) {
                case 'GET':
                    // e.g. /albums
                    $controller->getAllAlbums();
                    break;
                case 'POST':
                    // e.g. /albums
                    $controller->createAlbum();
                    break;
                case 'PUT':
                    // e.g. /albums/1
                    if ($id) {
                        $controller->updateAlbum($id);
                    }
                    break;
                case 'DELETE':
                    // e.g. /albums/1
                    if ($id) {
                        $controller->deleteAlbum($id);
                    }
                    break;
            }
            break;

        case 'resources':
            $controller = new ResourceController($db);
            switch ($request_method) {
                case 'GET':
                    if ($action) {
                        $controller->getByCategory($action);
                    } else {
                        $controller->getAll();
                    }
                    break;
                case 'POST':
                    $controller->create();
                    break;
                case 'DELETE':
                    if ($id) {
                        $controller->delete($id);
                    }
                    break;
            }
            break;

        case 'contact':
            $controller = new ContactController($db);
            switch ($request_method) {
                case 'GET':
                    if ($id) {
                        // Added handling for getting a specific contact message
                        $controller->readById($id);
                    } else {
                        $controller->read();
                    }
                    break;
                case 'POST':
                    $controller->create();
                    break;
                case 'PUT':
                    $controller->updateStatus();
                    break;
                case 'DELETE':
                    if ($id) {
                        // Added handling for deleting a specific contact message
                        $controller->delete($id);
                    }
                    break;
            }
            break;

        case 'volunteers':
            $controller = new VolunteerController($db);
            switch ($request_method) {
                case 'GET':
                    if ($id) {
                        // Route to get a single volunteer by ID
                        $controller->readById($id);
                    } else {
                        // Route to get all volunteers
                        $controller->read();
                    }
                    break;
                case 'POST':
                    $controller->create();
                    break;
                case 'PUT':
                    // Assumes updateStatus can also update a specific volunteer by ID
                    $controller->updateStatus($id);
                    break;
                case 'DELETE':
                    // Route to delete a specific volunteer by ID
                    if ($id) {
                        $controller->delete($id);
                    }
                    break;
            }
            break;

        case 'rsvp':
            $controller = new RSVPController($db);
            switch ($request_method) {
                case 'POST':
                    $controller->create();
                    break;
                case 'GET':
                    if ($id) {
                        $controller->getEventRSVPs($id);
                    } else {
                        $controller->getAllRSVPs(); // Added a new method to get all RSVPs
                    }
                    break;
                case 'DELETE':
                    if ($id) {
                        $controller->deleteRSVP($id); // Added method to delete an RSVP
                    }
                    break;
            }
            break;

        case 'donations':
            $controller = new DonationController($db);
            switch ($request_method) {
                case 'GET':
                    if ($action === 'stats') {
                        $controller->getStats();
                    } else if ($id) {
                        $controller->getById($id);
                    } else {
                        $controller->getAll();
                    }
                    break;
                case 'POST':
                    $controller->create();
                    break;
                case 'PUT':
                    // Added route for updating a donation
                    if ($id) {
                        $controller->update($id);
                    }
                    break;
                case 'DELETE':
                    // Added route for deleting a donation
                    if ($id) {
                        $controller->delete($id);
                    }
                    break;
            }
            break;

        case 'dashboard':
            $controller = new DashboardController($db);
            switch ($action) {
                case 'stats':
                    if ($request_method === 'GET') {
                        $controller->getStats();
                    }
                    break;
                case 'activity':
                    if ($request_method === 'GET') {
                        $controller->getRecentActivity();
                    }
                    break;
                default:
                    http_response_code(404);
                    echo json_encode(array("message" => "Dashboard endpoint not found"));
            }
            break;

        default:
            http_response_code(404);
            echo json_encode(array("message" => "Endpoint not found"));
            break;
    }
} catch (Exception $e) {
    ob_clean(); // Clear any existing output before sending the JSON response.
    http_response_code(500);
    echo json_encode(array(
        "message" => "A server-side exception occurred.",
        "error" => $e->getMessage(),
        "file" => $e->getFile(),
        "line" => $e->getLine()
    ));
}
// This line is crucial for flushing the buffer and sending the final output.
ob_end_flush();
?>
